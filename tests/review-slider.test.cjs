/* eslint-disable @typescript-eslint/no-require-imports */
// Isolated tests: no .env is loaded and no real customer data is touched.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const ts = require('typescript');
const { PGlite } = require('@electric-sql/pglite');
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost:3000' });
global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.IS_REACT_ACT_ENVIRONMENT = true;
const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');
const originalFetch = global.fetch;

// Compile the real route/components with the project's existing TypeScript compiler.
// Only Prisma's transport and Next's image rendering are replaced for these tests.
function loadSource(filename, overrides = {}, cache = new Map()) {
  const fullPath = path.resolve(filename);
  if (cache.has(fullPath)) return cache.get(fullPath).exports;
  const compiledModule = { exports: {} };
  cache.set(fullPath, compiledModule);
  const source = fs.readFileSync(fullPath, 'utf8')
    .replaceAll('import.meta.url', JSON.stringify(pathToFileURL(fullPath).href))
    .replace('const require = createRequire(', 'const mediaRequire = createRequire(')
    .replace('require("heic-convert")', 'mediaRequire("heic-convert")');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  function localRequire(id) {
    if (id in overrides) return overrides[id];
    if (id.startsWith('.')) {
      const target = path.resolve(path.dirname(fullPath), id);
      for (const extension of ['.ts', '.tsx']) {
        if (fs.existsSync(target + extension)) return loadSource(target + extension, overrides, cache);
      }
    }
    return require(id);
  }
  new Function('require', 'module', 'exports', code)(localRequire, compiledModule, compiledModule.exports);
  return compiledModule.exports;
}

const migration = fs.readFileSync('prisma/migrations/20260917000000_review_picture_slider/migration.sql', 'utf8');
const initialMigration = fs.readFileSync('prisma/migrations/20260829150000_init/migration.sql', 'utf8');
const uploadedFiles = [];
let database;
let api;
const testDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'eva-review-tests-'));

function model(connection) {
  return {
    findMany: async () => (await connection.query('SELECT * FROM "HomepageReview" ORDER BY "position", "id"')).rows,
    deleteMany: () => connection.query('DELETE FROM "HomepageReview"'),
    create: ({ data }) => connection.query('INSERT INTO "HomepageReview" ("id", "name", "image", "position", "updatedAt") VALUES ($1, $2, $3, $4, now())', [data.id, data.name, data.image, data.position]),
  };
}

async function prepareDatabase() {
  database = new PGlite(path.join(testDirectory, 'database'));
  await database.exec(initialMigration);
  await database.exec(migration);
  const prisma = {
    homepageReview: { findMany: () => model(database).findMany() },
    $transaction: (callback) => database.transaction((tx) => callback({ homepageReview: model(tx) })),
  };
  api = loadSource('app/api/homepage-reviews/route.ts', { '../../lib/db': { prisma } });
}

function request(body) {
  return new Request('http://localhost:3000/api/homepage-reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}
const slides = (count) => ({ reviews: Array.from({ length: count }, (_, i) => ({ id: `test-${i}`, name: `Test reviewer ${i}`, imageSrc: `/uploads/test-${i}.png` })) });
async function getSaved() { return (await api.GET()).json(); }

test('local review storage persists edits/order/deletion and refuses damaged data', async () => {
  const { createLocalReviewStore, isLocalReviewStorageEnabled } = loadSource('app/lib/localReviewStore.ts');
  const { normalizeHomepageReviewConfig, dbReviewsToConfig } = loadSource('app/lib/homepageReviews.ts');
  const directory = path.join(testDirectory, 'local-reviews');
  let store = createLocalReviewStore(directory);
  assert.deepEqual(await store.read(), []);
  const config = slides(10);
  await store.write(normalizeHomepageReviewConfig(config));
  config.reviews.reverse();
  config.reviews.pop();
  config.reviews[0].name = 'Edited local reviewer';
  await store.write(normalizeHomepageReviewConfig(config));
  store = createLocalReviewStore(directory);
  assert.deepEqual(dbReviewsToConfig(await store.read()), config);
  await store.write([]);
  assert.deepEqual(await store.read(), []);
  assert.deepEqual(fs.readdirSync(directory), ['homepage-reviews.json']);
  fs.writeFileSync(path.join(directory, 'homepage-reviews.json'), '{invalid');
  await assert.rejects(store.read());
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  assert.equal(isLocalReviewStorageEnabled(), false);
  if (previous === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = previous;
});

test('migration preserves existing picture/name/order and removes obsolete fields', async () => {
  const db = new PGlite();
  try {
    await db.exec(initialMigration);
    await db.query('INSERT INTO "HomepageReview" ("id", "name", "rating", "quote", "image", "updatedAt") VALUES ($1, $2, 5, $3, $4, now())', ['old-review', 'Existing reviewer', 'Old quote', '/uploads/existing.png']);
    await db.exec(migration);
    const row = (await db.query('SELECT * FROM "HomepageReview"')).rows[0];
    assert.equal(row.name, 'Existing reviewer');
    assert.equal(row.image, '/uploads/existing.png');
    assert.equal(row.position, 0);
    for (const key of ['rating', 'quote', 'visible', 'video', 'productName', 'ctaLink']) assert.equal(key in row, false);
  } finally { await db.close(); }
});

test('API saves 10 slides, edits, reorders, deletes, rejects invalid input, and persists across database restart', async () => {
  await prepareDatabase();
  assert.equal((await api.POST(request(slides(10)))).status, 201);
  const edited = slides(10);
  edited.reviews.reverse();
  edited.reviews[0].name = 'Edited reviewer';
  edited.reviews[0].imageSrc = '/uploads/replaced.png';
  edited.reviews.splice(4, 1);
  assert.equal((await api.POST(request(edited))).status, 201);
  assert.deepEqual(await getSaved(), edited);
  for (const invalid of [null, {}, { reviews: null }, { reviews: [null] }, slides(11), { reviews: [slides(1).reviews[0], slides(1).reviews[0]] }, { reviews: [{ ...slides(1).reviews[0], name: ' ' }] }, { reviews: [{ ...slides(1).reviews[0], imageSrc: 'javascript:alert(1)' }] }]) {
    assert.equal((await api.POST(request(invalid))).status, 400);
    assert.deepEqual(await getSaved(), edited, 'Invalid requests must not erase saved reviews');
  }
  assert.equal((await api.POST(new Request('http://localhost/api/homepage-reviews', { method: 'POST', body: '{' }))).status, 400);
  await database.close();
  database = new PGlite(path.join(testDirectory, 'database'));
  assert.deepEqual(await getSaved(), edited, 'Order and content persist after reopening PostgreSQL');
  assert.equal((await api.GET()).headers.get('Cache-Control'), 'no-store');
  await api.POST(request({ reviews: [] }));
  assert.deepEqual(await getSaved(), { reviews: [] });
});

const imageMock = { __esModule: true, default: (props) => { const imageProps = { ...props }; delete imageProps.fill; delete imageProps.unoptimized; return React.createElement('img', imageProps); } };
const { ReviewSliderManagement } = loadSource('app/admin/ReviewSliderManagement.tsx', { 'next/image': imageMock });
const { CustomerReviews } = loadSource('app/components/CustomerReviews.tsx', { 'next/image': imageMock, './CustomerReviews.module.css': { arrow: 'review-arrow' } });
const uploadRoute = loadSource('app/api/upload/route.ts');
async function uploadImage(file) {
  const form = new FormData();
  form.append('file', file);
  form.append('kind', 'image');
  const response = await uploadRoute.POST(new Request('http://localhost/api/upload', { method: 'POST', body: form }));
  const body = await response.json();
  if (!response.ok) throw new Error(body.error);
  uploadedFiles.push(path.join(process.cwd(), 'public', body.url));
  return body.url;
}
async function mount(component) {
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  await act(async () => root.render(component));
  return { container, render: async (next) => act(async () => root.render(next)), unmount: async () => { await act(async () => root.unmount()); container.remove(); } };
}
function button(container, text) {
  const found = [...container.querySelectorAll('button')].find((element) => element.textContent.trim() === text || element.getAttribute('aria-label') === text);
  assert(found, `Missing button: ${text}`);
  return found;
}
async function click(element) { await act(async () => element.click()); }
async function type(element, value) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(element, value);
    element.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
}

test('admin uploads, previews, edits, reorders, deletes and saves real route data; refresh restores it', async () => {
  let saved = await getSaved();
  const props = { config: saved, loading: false, loadError: '', onReload: async () => {}, uploadImage,
    onSave: async (config) => { const response = await api.POST(request(config)); assert.equal(response.status, 201); saved = await response.json(); } };
  let view = await mount(React.createElement(ReviewSliderManagement, props));
  try {
    await click(button(view.container, 'Add review slide'));
    await click(button(view.container, 'Save reviews'));
    assert.match(view.container.querySelector('[role="alert"]').textContent, /needs a name/);
    for (let i = 0; i < 5; i++) {
      if (i) await click(button(view.container, 'Add review slide'));
      const card = view.container.querySelectorAll('article')[i];
      await type(card.querySelector('input:not([type="file"])'), `Test reviewer ${i}`);
      const input = card.querySelector('input[type="file"]');
      const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a3ioAAAAASUVORK5CYII=', 'base64');
      Object.defineProperty(input, 'files', { configurable: true, value: [new File([png], `test-${i}.png`, { type: 'image/png' })] });
      await act(async () => { input.dispatchEvent(new window.Event('change', { bubbles: true })); await new Promise((resolve) => setTimeout(resolve, 25)); });
      assert(card.querySelector('img')?.getAttribute('src').startsWith('/uploads/'));
      assert(fs.existsSync(uploadedFiles.at(-1)));
    }
    await click(button(view.container, 'Move slide 5 earlier'));
    await type(view.container.querySelector('input:not([type="file"])'), 'Edited name');
    await click(button(view.container.querySelectorAll('article')[1], 'Delete slide 2'));
    await click(button(view.container, 'Save reviews'));
    assert.equal(saved.reviews.length, 4);
    assert.deepEqual(saved.reviews.map((review) => review.name), ['Edited name', 'Test reviewer 2', 'Test reviewer 4', 'Test reviewer 3']);
    assert.match(view.container.querySelector('[role="status"]').textContent, /Reviews saved/);
    await view.unmount();
    view = await mount(React.createElement(ReviewSliderManagement, { ...props, config: await getSaved() }));
    assert.equal(view.container.querySelector('input:not([type="file"])').value, 'Edited name');
    assert.equal(view.container.querySelectorAll('article').length, 4);
    for (let i = 4; i < 10; i++) await click(button(view.container, 'Add review slide'));
    assert.equal(button(view.container, 'Add review slide').disabled, true);
    assert.equal(view.container.querySelectorAll('article').length, 10);
  } finally { await view.unmount(); }
});

test('admin exposes load/save/upload failures without discarding edits', async () => {
  const props = { config: slides(1), loading: false, loadError: 'Unable to load', onReload: async () => {}, onSave: async () => { throw new Error('Save failed'); }, uploadImage: async () => { throw new Error('Upload failed'); } };
  const view = await mount(React.createElement(ReviewSliderManagement, props));
  try {
    assert.equal([...view.container.querySelectorAll('button')].some((b) => b.textContent === 'Save reviews'), false);
    await view.render(React.createElement(ReviewSliderManagement, { ...props, loadError: '' }));
    await type(view.container.querySelector('input:not([type="file"])'), 'Unsaved name');
    await click(button(view.container, 'Save reviews'));
    assert.match(view.container.querySelector('[role="alert"]').textContent, /Save failed/);
    assert.equal(view.container.querySelector('input:not([type="file"])').value, 'Unsaved name');
    const input = view.container.querySelector('input[type="file"]');
    Object.defineProperty(input, 'files', { value: [new File(['x'], 'picture.png', { type: 'image/png' })] });
    await act(async () => input.dispatchEvent(new window.Event('change', { bubbles: true })));
    assert.match(view.container.querySelector('[role="alert"]').textContent, /Upload failed/);
    assert.equal(view.container.querySelector('img').getAttribute('src'), '/uploads/test-0.png');
  } finally { await view.unmount(); }
});

test('carousel handles autoplay, arrows, swipe direction, pause, empty/single lists, and reduced motion', async () => {
  const timers = new Map();
  const originalSetInterval = window.setInterval;
  const originalClearInterval = window.clearInterval;
  let timerId = 0;
  window.setInterval = (callback, delay) => { assert.equal(delay, 3000, 'Every fresh autoplay timer waits three seconds'); timers.set(++timerId, callback); return timerId; };
  window.clearInterval = (id) => timers.delete(id);
  let reducedMotion = false;
  window.matchMedia = () => ({ matches: reducedMotion, addEventListener() {}, removeEventListener() {} });
  global.fetch = async () => Response.json(slides(5));
  let view = await mount(React.createElement(CustomerReviews));
  const activeName = () => view.container.querySelector('figure[aria-hidden="false"] figcaption').textContent;
  async function swipe(dx, dy) {
    const target = view.container.querySelector('.touch-pan-y');
    await act(async () => {
      const start = new window.Event('touchstart', { bubbles: true });
      Object.defineProperty(start, 'touches', { value: [{ clientX: 200, clientY: 200 }] });
      target.dispatchEvent(start);
    });
    assert.equal(timers.size, 0, 'Autoplay pauses while touching');
    await act(async () => {
      const end = new window.Event('touchend', { bubbles: true });
      Object.defineProperty(end, 'changedTouches', { value: [{ clientX: 200 - dx, clientY: 200 - dy }] });
      target.dispatchEvent(end);
    });
  }
  try {
    assert.equal(activeName(), 'Test reviewer 0');
    const originalTimer = timerId;
    await click(button(view.container, 'Show review 1 by Test reviewer 0'));
    assert.ok(timerId > originalTimer, 'Even selecting the current dot restarts the timer');
    const nextControl = button(view.container, 'Show next review');
    await act(async () => {
      nextControl.dispatchEvent(new window.Event('pointerdown', { bubbles: true }));
      nextControl.focus();
    });
    assert.equal(timers.size, 0, 'Holding a control pauses autoplay');
    await act(async () => nextControl.dispatchEvent(new window.Event('pointerup', { bubbles: true })));
    assert.equal(timers.size, 1, 'Pointer focus does not keep autoplay paused after release');
    await act(async () => nextControl.blur());
    const region = view.container.querySelector('[aria-roledescription="carousel"]');
    await act(async () => {
      const enter = new window.Event('pointerover', { bubbles: true });
      Object.defineProperty(enter, 'pointerType', { value: 'mouse' });
      region.dispatchEvent(enter);
    });
    assert.equal(timers.size, 0, 'Hover pauses autoplay');
    await act(async () => region.dispatchEvent(new window.Event('pointerout', { bubbles: true })));
    assert.equal(timers.size, 1, 'Leaving resumes autoplay');
    await act(async () => button(view.container, 'Show next review').focus());
    assert.equal(timers.size, 0, 'Keyboard focus pauses autoplay');
    await act(async () => button(view.container, 'Show next review').blur());
    assert.equal(timers.size, 1);
    assert.doesNotMatch(view.container.textContent, /\d+ \/ \d+/, 'No separate slide counter');
    await act(async () => [...timers.values()][0]());
    assert.equal(activeName(), 'Test reviewer 1');
    assert.equal(view.container.querySelector('figure[aria-hidden="false"] img').getAttribute('src'), '/uploads/test-1.png', 'Autoplay keeps the picture and reviewer name on the same slide');
    assert.ok(button(view.container, 'Show previous review').querySelector('svg path'));
    assert.ok(button(view.container, 'Show next review').querySelector('svg path'));
    await click(button(view.container, 'Show next review'));
    assert.equal(activeName(), 'Test reviewer 2');
    await click(button(view.container, 'Show previous review'));
    assert.equal(activeName(), 'Test reviewer 1');
    await swipe(100, 5);
    assert.equal(activeName(), 'Test reviewer 2');
    await swipe(-100, 5);
    assert.equal(activeName(), 'Test reviewer 1');
    await swipe(60, 120);
    assert.equal(activeName(), 'Test reviewer 1', 'Vertical scrolling does not change slides');
    await click(button(view.container, 'Show review 5 by Test reviewer 4'));
    await click(button(view.container, 'Show next review'));
    assert.equal(activeName(), 'Test reviewer 0', 'Last slide wraps to first');
    await click(button(view.container, 'Pause slideshow'));
    assert.equal(timers.size, 0);
    await click(button(view.container, 'Play slideshow'));
    assert.equal(timers.size, 1);
    await view.unmount();
    global.fetch = async () => Response.json({ reviews: [] });
    view = await mount(React.createElement(CustomerReviews));
    assert.equal(view.container.querySelector('section'), null);
    assert.equal(timers.size, 0);
    await view.unmount();
    global.fetch = async () => Response.json(slides(1));
    view = await mount(React.createElement(CustomerReviews));
    assert.equal(timers.size, 0);
    assert.equal(view.container.querySelector('button'), null);
    await view.unmount();
    reducedMotion = true;
    global.fetch = async () => Response.json(slides(5));
    view = await mount(React.createElement(CustomerReviews));
    assert.equal(timers.size, 1, 'Autoplay starts even when device animations are disabled');
    await click(button(view.container, 'Show next review'));
    assert.equal(activeName(), 'Test reviewer 1');

    assert.ok(button(view.container, 'Pause slideshow'));
    assert.equal(timers.size, 1, 'No Play click is needed on page load');
    await act(async () => [...timers.values()][0]());
    assert.equal(activeName(), 'Test reviewer 2');
    await click(button(view.container, 'Pause slideshow'));
    assert.equal(timers.size, 0, 'Automatic playback can still be paused');

  } finally {
    await view.unmount();
    window.setInterval = originalSetInterval;
    window.clearInterval = originalClearInterval;
    global.fetch = originalFetch;
  }
});

after(async () => {
  if (database) await database.close();
  for (const file of uploadedFiles) fs.unlinkSync(file);
  // Only the exact temporary directory created by this test may be removed.
  if (path.dirname(testDirectory) === path.resolve(os.tmpdir()) && path.basename(testDirectory).startsWith('eva-review-tests-')) fs.rmSync(testDirectory, { recursive: true, force: true });
  dom.window.close();
});
