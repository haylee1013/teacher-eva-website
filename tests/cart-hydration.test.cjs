/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const { JSDOM } = require('jsdom');
const React = require('react');
const { renderToString } = require('react-dom/server');
const { hydrateRoot } = require('react-dom/client');

const compiled = ts.transpileModule(fs.readFileSync('app/components/CartProvider.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
}).outputText;
const exportsObject = {};
new Function('require', 'exports', compiled)(require, exportsObject);
const { CartProvider, useCart } = exportsObject;

function CartBadge() {
  const cart = useCart();
  return React.createElement('button', { onClick: cart.clearCart, 'aria-label': `Cart with ${cart.totalItems} items` }, cart.totalItems);
}

test('saved cart hydrates without mismatches or lost items, then persists changes', async () => {
  const tree = React.createElement(React.StrictMode, null, React.createElement(CartProvider, null, React.createElement(CartBadge)));
  const html = renderToString(tree);
  assert.match(html, /Cart with 0 items/);
  const dom = new JSDOM(`<div id="root">${html}</div>`, { url: 'http://localhost' });
  global.window = dom.window;
  global.document = dom.window.document;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const saved = [{ id: 'saved-product', name: 'Saved product', price: 12, quantity: 6 }];
  window.localStorage.setItem('teacher-eva-cart', JSON.stringify(saved));
  const errors = [];
  let root;
  try {
    await React.act(async () => {
      root = hydrateRoot(document.getElementById('root'), tree, { onRecoverableError: (error) => errors.push(error) });
    });
    assert.deepEqual(errors, []);
    assert.equal(document.querySelector('button').textContent, '6');
    const restored = JSON.parse(window.localStorage.getItem('teacher-eva-cart'));
    assert.equal(restored[0].quantity, 6);
    assert.equal(restored[0].cartId, 'saved-product');
    await React.act(async () => document.querySelector('button').click());
    assert.equal(document.querySelector('button').textContent, '0');
    assert.deepEqual(JSON.parse(window.localStorage.getItem('teacher-eva-cart')), []);
  } finally {
    if (root) await React.act(async () => root.unmount());
    dom.window.close();
    delete global.window;
    delete global.document;
  }
});
