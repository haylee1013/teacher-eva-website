"use client";

import Link from "next/link";
import Image from "next/image";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { products as storeProducts } from "../data/products";
import { defaultHomepageReview, type HomepageReviewConfig } from "../data/homepageReview";
import { type AdminProductOption } from "../data/adminProducts";

type Section = "dashboard" | "products" | "homepage" | "media" | "reviews" | "orders" | "settings";
type StockStatus = "in-stock" | "sold-out";
type ReviewStatus = "Pending" | "Approved" | "Hidden";

type AdminProduct = {
  id: string;
  code: string;
  slug?: string;
  name: string;
  category: string;
  price: number;
  stockStatus: StockStatus;
  suitableAge: string;
  language: string;
  shortDescription: string;
  description: string;
  options: AdminProductOption[];
  includedItems: string[];
  included: string;
  media: string[];
  thumbnail?: string;
  video: string;
  featuredPosition?: number | null;
};

type Review = {
  id: string;
  name: string;
  product: string;
  option: string;
  rating: number;
  text: string;
  date: string;
  status: ReviewStatus;
};

type Order = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  payment: string;
  items: string;
  total: number;
  status: "New" | "Confirmed" | "Completed";
};

type CloudinarySignature = {
  enabled: boolean;
  apiKey?: string;
  folder?: string;
  missing?: string[];
  signature?: string;
  timestamp?: string;
  uploadUrl?: string;
};

const initialProducts: AdminProduct[] = storeProducts.slice(0, 2).map((product) => ({
  id: product.id,
  code: product.code,
  name: product.name,
  category: product.category,
  price: product.price,
  stockStatus: product.stockStatus,
  suitableAge: product.suitableAge ?? "Suitable for children aged 3-6",
  language: product.language ?? "English",
  shortDescription: product.shortDescription,
  featuredPosition: product.featuredPosition,
  description: product.description?.join("\n\n") ?? "",
  options: product.variants?.map((variant) => ({ ...variant, description: variant.description ?? "" })) ?? [],
  includedItems: product.included?.flatMap((group) => group.items) ?? ["Learning materials"],
  included: product.included?.flatMap((group) => group.items).join("\n") ?? "Learning materials",
  media: product.media?.filter((item) => item.type === "image" && item.src).map((item) => item.src as string) ?? [],
  thumbnail: product.image ?? product.media?.find((item) => item.type === "image" && item.src)?.src ?? "",
  video: product.media?.find((item) => item.type === "video")?.src ?? "",
}));

const initialReviews: Review[] = storeProducts.flatMap((product) =>
  (product.reviews ?? []).map((review, index) => ({
    id: `${product.id}-${index}`,
    name: review.name,
    product: product.name,
    option: review.option ?? "Standard",
    rating: review.rating,
    text: review.quote,
    date: review.createdAt,
    status: index === 0 ? "Pending" : "Approved",
  })),
).slice(0, 2) as Review[];

const initialOrders: Order[] = [
  { id: "#ENQ-1048", customer: "Aina Rahman", phone: "012-345 6789", address: "Shah Alam, Selangor", payment: "Online transfer", items: "Chinese Literacy Sticker Cards x 1", total: 58, status: "New" },
  { id: "#ENQ-1047", customer: "Mei Ling Tan", phone: "016-882 1040", address: "Petaling Jaya, Selangor", payment: "Cash on delivery", items: "Counting Fun Cards x 2", total: 64, status: "Confirmed" },
];

const navItems: { id: Section; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "products", label: "Products", icon: "box" },
  { id: "homepage", label: "Homepage", icon: "star" },
  { id: "media", label: "Media", icon: "image" },
  { id: "reviews", label: "Reviews", icon: "star" },
  { id: "orders", label: "Orders", icon: "receipt" },
  { id: "settings", label: "Settings", icon: "settings" },
];

function makeCloudinaryDeliveryUrl(url: string, resourceType?: string) {
  if (resourceType === "image" && url.includes("/image/upload/")) {
    return url.replace("/image/upload/", "/image/upload/f_auto,q_auto/");
  }

  return url;
}

async function uploadMediaFile(file: File, kind: "image" | "video") {
  const isLocalAdmin =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";
  const signatureResponse = await fetch("/api/cloudinary-signature", {
    method: "POST",
  });

  if (!signatureResponse.ok) {
    throw new Error("Could not check Cloudinary settings. Please redeploy and try again.");
  }

  const signature = await signatureResponse.json().catch(() => ({ enabled: false })) as CloudinarySignature;

  if (signature.enabled && signature.uploadUrl && signature.apiKey && signature.signature && signature.timestamp) {
    const cloudinaryBody = new FormData();
    cloudinaryBody.append("file", file);
    cloudinaryBody.append("api_key", signature.apiKey);
    cloudinaryBody.append("timestamp", signature.timestamp);
    cloudinaryBody.append("signature", signature.signature);
    if (signature.folder) cloudinaryBody.append("folder", signature.folder);

    const uploadResponse = await fetch(signature.uploadUrl, {
      method: "POST",
      body: cloudinaryBody,
    });
    const uploadResult = await uploadResponse.json().catch(() => ({ error: { message: "Upload failed." } }));

    if (!uploadResponse.ok) {
      const message = typeof uploadResult.error?.message === "string" ? uploadResult.error.message : "Upload failed.";
      throw new Error(message);
    }

    return makeCloudinaryDeliveryUrl(String(uploadResult.secure_url), String(uploadResult.resource_type));
  }

  if (!isLocalAdmin) {
    const missingKeys = signature.missing?.length ? ` Missing: ${signature.missing.join(", ")}.` : "";
    throw new Error(`Cloudinary is not configured on Vercel.${missingKeys} Add the Cloudinary environment variables, then redeploy.`);
  }

  const localBody = new FormData();
  localBody.append("file", file);
  localBody.append("kind", kind);
  const response = await fetch("/api/upload", { method: "POST", body: localBody });
  const result = await response.json().catch(() => ({ error: "Upload failed." }));
  if (!response.ok) throw new Error(result.error ?? "Upload failed.");
  return String(result.url);
}

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    box: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="M4 7v10l8 4 8-4V7M12 11v10" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m3 17 5-5 3 3 3-3 7 7" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    receipt: <><path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Z" /><path d="M8 8h8M8 12h8M8 16h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.5V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.5h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5h2.5v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.5h-.2a1.7 1.7 0 0 0-1.6 1Z" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    upload: <><path d="M12 16V4M7 9l5-5 5 5" /><path d="M5 20h14" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function formatPrice(value: number) { return `RM ${value.toFixed(2)}`; }

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState<Section>("dashboard");
  const [products, setProducts] = useState<AdminProduct[]>(initialProducts);
  const [reviews, setReviews] = useState(initialReviews);
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [stockFilter, setStockFilter] = useState("All stock");
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [notice, setNotice] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [homepageReview, setHomepageReview] = useState<HomepageReviewConfig>(defaultHomepageReview);

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch("/api/products");
        if (response.ok) setProducts(await response.json() as AdminProduct[]);
      } catch {
        showNotice("Products could not be loaded from the database.");
      }
    });
  }, []);

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const response = await fetch("/api/homepage-reviews");
        if (response.ok) setHomepageReview(await response.json() as HomepageReviewConfig);
      } catch {
        showNotice("Homepage reviews could not be loaded from the database.");
      }
    });
  }, []);

  const inStock = products.filter((product) => product.stockStatus === "in-stock").length;
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.code}`.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All categories" || product.category === category) &&
    (stockFilter === "All stock" || (stockFilter === "In Stock" ? product.stockStatus === "in-stock" : product.stockStatus === "sold-out")),
  );
  const categories = Array.from(new Set([...products.map((product) => product.category), ...customCategories].filter(Boolean))).sort((a, b) => a.localeCompare(b));

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function selectSection(section: Section) {
    setActiveSection(section);
    setMobileNavOpen(false);
    if (section !== "products") setEditingProduct(null);
  }

  function addCategory(value: string) {
    const nextCategory = value.trim();
    if (!nextCategory) return;

    setCustomCategories((current) => current.some((item) => item.toLowerCase() === nextCategory.toLowerCase()) ? current : [...current, nextCategory]);
  }

  function removeCategory(value: string) {
    setCustomCategories((current) => current.filter((item) => item.toLowerCase() !== value.toLowerCase()));
  }

  async function deleteProduct(id: string) {
    const response = await fetch(`/api/products/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!response.ok) {
      showNotice("Product could not be deleted.");
      return;
    }
    setProducts((current) => current.filter((product) => product.id !== id));
    showNotice("Product removed from the database.");
  }

  async function saveProduct(product: AdminProduct) {
    const isExisting = products.some((item) => item.id === product.id);
    const response = await fetch(isExisting ? `/api/products/${encodeURIComponent(product.id)}` : "/api/products", {
      method: isExisting ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({ error: "Product could not be saved." }));
      showNotice(body.error ?? "Product could not be saved.");
      return;
    }

    const savedProduct = await response.json() as AdminProduct;
    const nextProducts = isExisting ? products.map((item) => item.id === savedProduct.id ? savedProduct : item) : [savedProduct, ...products];
    setProducts(nextProducts);
    showNotice("Product saved to the database.");
    setEditingProduct(null);
    setActiveSection("products");
  }

  async function saveFeaturedProducts(productIds: string[]) {
    if (productIds.length > 3) {
      showNotice("Choose up to 3 homepage products.");
      return;
    }

    const response = await fetch("/api/featured-products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productIds }),
    });

    if (!response.ok) {
      showNotice("Homepage products could not be saved.");
      return;
    }

    setProducts(await response.json() as AdminProduct[]);
    showNotice("Homepage products saved.");
  }

  async function saveHomepageReview(config: HomepageReviewConfig) {
    try {
      const response = await fetch("/api/homepage-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      if (!response.ok) throw new Error();
      setHomepageReview(await response.json() as HomepageReviewConfig);
      showNotice("Homepage review section saved to the database.");
    } catch {
      showNotice("Homepage review section could not be saved.");
    }
  }

  function updateReview(id: string, action: ReviewStatus | "Delete") {
    setReviews((current) => action === "Delete" ? current.filter((review) => review.id !== id) : current.map((review) => review.id === id ? { ...review, status: action } : review));
    showNotice(action === "Delete" ? "Review deleted." : `Review ${action.toLowerCase()}.`);
  }

  function updateOrder(id: string, status: Order["status"]) {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
    showNotice(`Order marked ${status.toLowerCase()}.`);
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-[#26352f]">
      {notice && <div className="fixed right-5 top-5 z-50 rounded-lg bg-[#26352f] px-5 py-3 text-sm font-bold text-white shadow-xl" role="status">{notice}</div>}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-[#dfe6dd] bg-white px-5 py-6 transition-transform lg:translate-x-0 ${mobileNavOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-3" aria-label="Back to Teacher Eva store">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5c84c] text-lg font-black text-[#26352f]">E</span>
            <span><strong className="block font-[family-name:var(--font-brand)] text-lg leading-none">Teacher Eva</strong><small className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">Store admin</small></span>
          </Link>
          <button className="text-[#718078] lg:hidden" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation"><Icon name="plus" /></button>
        </div>
        <nav className="mt-12 space-y-1" aria-label="Admin navigation">
          <p className="mb-3 px-3 text-[10px] font-black uppercase tracking-[0.15em] text-[#a0aaa2]">Workspace</p>
          {navItems.map((item) => <button key={item.id} onClick={() => selectSection(item.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-bold transition-colors ${activeSection === item.id ? "bg-[#e9f1e5] text-[#416148]" : "text-[#718078] hover:bg-[#f4f6f2] hover:text-[#26352f]"}`}><Icon name={item.icon} size={17} />{item.label}{item.id === "reviews" && reviews.some((review) => review.status === "Pending") && <span className="ml-auto h-2 w-2 rounded-full bg-[#ec8069]" />}</button>)}
        </nav>
        <div className="absolute bottom-6 left-5 right-5 border-t border-[#edf0eb] pt-5"><Link href="/" className="flex items-center justify-between px-3 text-sm font-bold text-[#718078] hover:text-[#26352f]">View store <Icon name="arrow" size={16} /></Link></div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-[73px] items-center justify-between border-b border-[#dfe6dd] bg-[#f7f8f5]/95 px-5 backdrop-blur sm:px-8">
          <button className="text-[#26352f] lg:hidden" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Icon name="menu" /></button>
          <div className="flex items-center gap-3"><span className="hidden text-sm font-bold text-[#718078] sm:block">Teacher Eva</span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9e6cf] text-sm font-black text-[#416148]">TE</span></div>
        </header>
        <div className="mx-auto max-w-[1440px] p-5 sm:p-8">
            {editingProduct ? <ProductForm product={editingProduct} categories={categories} onAddCategory={addCategory} onRemoveCategory={removeCategory} onCancel={() => setEditingProduct(null)} onSave={saveProduct} onMedia={() => selectSection("media")} /> : activeSection === "dashboard" ? <Dashboard products={products} inStock={inStock} orders={orders} reviews={reviews} onSection={selectSection} /> : activeSection === "products" ? <ProductManagement products={filteredProducts} categories={categories} search={search} category={category} stockFilter={stockFilter} setSearch={setSearch} setCategory={setCategory} setStockFilter={setStockFilter} onAdd={() => setEditingProduct({ id: `prod-${Date.now()}`, code: "", name: "", category: categories[0] ?? "Learning Materials", price: 0, stockStatus: "in-stock", suitableAge: "", language: "English", shortDescription: "", description: "", options: [], includedItems: [], included: "", media: [], video: "" })} onEdit={setEditingProduct} onDelete={deleteProduct} /> : activeSection === "homepage" ? <HomepageProductsManagement products={products} onSave={saveFeaturedProducts} /> : activeSection === "media" ? <MediaManagement products={products} onEdit={setEditingProduct} /> : activeSection === "reviews" ? <ReviewsManagement reviews={reviews} onUpdate={updateReview} homepageReview={homepageReview} onSaveHomepageReview={saveHomepageReview} /> : activeSection === "orders" ? <OrdersManagement orders={orders} onUpdate={updateOrder} /> : <SettingsManagement />}
        </div>
      </div>
    </main>
  );
}

function StatCard({ label, value, icon, tone }: { label: string; value: number; icon: string; tone: string }) {
  return <div className="rounded-xl border border-[#e1e8df] bg-white p-5"><div className={`mb-5 flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}><Icon name={icon} size={17} /></div><p className="text-sm font-bold text-[#718078]">{label}</p><p className="mt-1 text-3xl font-black tracking-tight text-[#26352f]">{value}</p></div>;
}

function Dashboard({ products, inStock, orders, reviews, onSection }: { products: AdminProduct[]; inStock: number; orders: Order[]; reviews: Review[]; onSection: (section: Section) => void }) {
  const recent = products.slice(0, 4);
  return <div><div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold text-[#78917d]">A quick look at your store</p><h2 className="mt-1 text-3xl font-black tracking-tight">Good morning, Teacher Eva.</h2></div><button onClick={() => onSection("products")} className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#416148] px-4 py-2.5 text-sm font-black text-white hover:bg-[#34543b]"><Icon name="plus" size={16} /> Add product</button></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Total products" value={products.length} icon="box" tone="bg-[#e9f1e5] text-[#416148]" /><StatCard label="In stock" value={inStock} icon="check" tone="bg-[#e7f3ef] text-[#378067]" /><StatCard label="Sold out" value={products.length - inStock} icon="box" tone="bg-[#f9e8df] text-[#bc725f]" /><StatCard label="Cart / order enquiries" value={orders.length} icon="receipt" tone="bg-[#fff1cc] text-[#bd8620]" /></div><div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]"><section className="rounded-xl border border-[#e1e8df] bg-white"><div className="flex items-center justify-between border-b border-[#edf0eb] p-5"><div><h3 className="font-black">Products overview</h3><p className="mt-1 text-xs font-bold text-[#829087]">Your latest catalogue items</p></div><button onClick={() => onSection("products")} className="text-xs font-black text-[#416148] hover:underline">View all</button></div><div className="divide-y divide-[#edf0eb]">{recent.map((product) => <div key={product.id} className="flex items-center gap-4 px-5 py-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f5c84c] text-sm font-black text-[#63501b]">{product.name.slice(0, 1)}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-black">{product.name}</p><p className="mt-1 text-xs font-bold text-[#829087]">{product.code} &middot; {formatPrice(product.price)}</p></div><StatusPill status={product.stockStatus === "in-stock" ? "In Stock" : "Sold Out"} /></div>)}</div></section><section className="rounded-xl border border-[#e1e8df] bg-white p-5"><div className="flex items-start justify-between"><div><h3 className="font-black">Needs attention</h3><p className="mt-1 text-xs font-bold text-[#829087]">Small tasks to keep things moving</p></div><Icon name="star" size={18} /></div><div className="mt-6 space-y-3"><button onClick={() => onSection("reviews")} className="flex w-full items-center justify-between rounded-lg bg-[#fff7e3] p-4 text-left hover:bg-[#fff1cc]"><span><strong className="block text-sm font-black">Pending reviews</strong><small className="mt-1 block font-bold text-[#829087]">{reviews.filter((review) => review.status === "Pending").length} waiting for approval</small></span><Icon name="arrow" size={16} /></button><button onClick={() => onSection("orders")} className="flex w-full items-center justify-between rounded-lg bg-[#eaf2e7] p-4 text-left hover:bg-[#dcebd8]"><span><strong className="block text-sm font-black">New enquiries</strong><small className="mt-1 block font-bold text-[#829087]">{orders.filter((order) => order.status === "New").length} ready to review</small></span><Icon name="arrow" size={16} /></button></div></section></div></div>;
}

function StatusPill({ status }: { status: string }) { const positive = status === "In Stock" || status === "Approved" || status === "Completed"; return <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-black ${positive ? "bg-[#e5f2e5] text-[#4e8055]" : status === "Pending" || status === "New" ? "bg-[#fff1cc] text-[#a47316]" : "bg-[#f9e8df] text-[#b66a59]"}`}>{status}</span>; }

function ProductManagement({ products, categories, search, category, stockFilter, setSearch, setCategory, setStockFilter, onAdd, onEdit, onDelete }: { products: AdminProduct[]; categories: string[]; search: string; category: string; stockFilter: string; setSearch: (value: string) => void; setCategory: (value: string) => void; setStockFilter: (value: string) => void; onAdd: () => void; onEdit: (product: AdminProduct) => void; onDelete: (id: string) => void }) {
  return <div><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold text-[#78917d]">Catalogue and inventory</p><h2 className="mt-1 text-3xl font-black tracking-tight">Products</h2></div><button onClick={onAdd} className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#416148] px-4 py-2.5 text-sm font-black text-white hover:bg-[#34543b]"><Icon name="plus" size={16} /> Add product</button></div><div className="mb-4 flex flex-col gap-3 md:flex-row"><label className="relative flex-1"><span className="sr-only">Search products</span><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by product name or code" className="h-11 w-full rounded-lg border border-[#dfe6dd] bg-white pl-10 pr-4 text-sm font-semibold outline-none focus:border-[#78917d]" /></label><select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 rounded-lg border border-[#dfe6dd] bg-white px-3 text-sm font-bold outline-none"><option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select value={stockFilter} onChange={(event) => setStockFilter(event.target.value)} className="h-11 rounded-lg border border-[#dfe6dd] bg-white px-3 text-sm font-bold outline-none"><option>All stock</option><option>In Stock</option><option>Sold Out</option></select></div><div className="overflow-hidden rounded-xl border border-[#e1e8df] bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[860px] text-left"><thead className="bg-[#fafbf9] text-[11px] font-black uppercase tracking-[0.12em] text-[#829087]"><tr><th className="px-5 py-3">Product</th><th className="px-4 py-3">Code</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Stock</th><th className="px-4 py-3">Age</th><th className="px-4 py-3">Language</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody className="divide-y divide-[#edf0eb]">{products.map((product) => <tr key={product.id} className="hover:bg-[#fcfdfb]"><td className="px-5 py-4"><div className="flex max-w-[290px] items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f5c84c] text-lg font-black text-[#63501b]">{product.name.slice(0, 1)}</div><div className="min-w-0"><p className="truncate text-sm font-black">{product.name}</p><p className="mt-1 truncate text-xs font-semibold text-[#829087]">{product.category}</p></div></div></td><td className="px-4 py-4 font-mono text-xs font-bold text-[#718078]">{product.code}</td><td className="px-4 py-4 text-sm font-black">{formatPrice(product.price)}</td><td className="px-4 py-4"><StatusPill status={product.stockStatus === "in-stock" ? "In Stock" : "Sold Out"} /></td><td className="px-4 py-4 text-xs font-bold text-[#718078]">{product.suitableAge.replace("Suitable for children aged ", "")}</td><td className="px-4 py-4 text-xs font-bold text-[#718078]">{product.language}</td><td className="px-5 py-4 text-right"><button onClick={() => onEdit(product)} className="mr-3 text-xs font-black text-[#416148] hover:underline">Edit</button><button onClick={() => onDelete(product.id)} className="text-xs font-black text-[#b66a59] hover:underline">Delete</button></td></tr>)}</tbody></table></div>{products.length === 0 && <p className="p-10 text-center text-sm font-bold text-[#829087]">No products match those filters.</p>}</div></div>;
}

function ProductForm({ product, categories, onAddCategory, onRemoveCategory, onCancel, onSave, onMedia }: { product: AdminProduct; categories: string[]; onAddCategory: (category: string) => void; onRemoveCategory: (category: string) => void; onCancel: () => void; onSave: (product: AdminProduct) => void | Promise<void>; onMedia: () => void }) {
  const [form, setForm] = useState(product);
  const [files, setFiles] = useState<string[]>(product.media);
  const [thumbnail, setThumbnail] = useState(product.thumbnail);
  const [video, setVideo] = useState(product.video);
  const [newCategory, setNewCategory] = useState("");
  const categoryOptions = Array.from(new Set([...categories, form.category].filter(Boolean)));
  const update = (field: keyof AdminProduct, value: string | number) => setForm((current) => ({ ...current, [field]: value }));

  function handleFiles(event: ChangeEvent<HTMLInputElement>) { void Promise.all(Array.from(event.target.files ?? []).map((file) => uploadMediaFile(file, "image"))).then((selected) => { setFiles((current) => [...current, ...selected]); if (!thumbnail && selected[0]) setThumbnail(selected[0]); }).catch((error) => window.alert(error instanceof Error ? error.message : "Upload failed.")); }
  function handleVideo(event: ChangeEvent<HTMLInputElement>) { const file = event.target.files?.[0]; if (file) void uploadMediaFile(file, "video").then(setVideo).catch((error) => window.alert(error instanceof Error ? error.message : "Upload failed.")); }
  function addNewCategory() { const nextCategory = newCategory.trim(); if (!nextCategory) return; onAddCategory(nextCategory); update("category", nextCategory); setNewCategory(""); }
  function removeSelectedCategory() { const remainingCategories = categoryOptions.filter((item) => item !== form.category); if (remainingCategories.length === 0) return; onRemoveCategory(form.category); update("category", remainingCategories[0]); }
  function submit(event: FormEvent) { event.preventDefault(); const formElement = event.currentTarget as HTMLFormElement; const options = Array.from(formElement.querySelectorAll<HTMLElement>("[data-product-option]")) .map((row) => ({ id: row.querySelector<HTMLInputElement>("[data-option-id]")?.value || `option-${Date.now()}`, name: row.querySelector<HTMLInputElement>("[data-option-name]")?.value.trim() ?? "", price: Number(row.querySelector<HTMLInputElement>("[data-option-price]")?.value ?? 0), description: row.querySelector<HTMLInputElement>("[data-option-description]")?.value.trim() ?? "" })).filter((option) => option.name); void onSave({ ...form, options, includedItems: form.included.split("\n").map((item) => item.trim()).filter(Boolean), media: files, thumbnail, video }); }

  return (
    <form onSubmit={submit} className="mx-auto max-w-5xl">
      <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-[#78917d]">Catalogue content</p><h2 className="mt-1 text-3xl font-black tracking-tight">{product.name ? "Edit product" : "Add product"}</h2></div><button type="button" onClick={onCancel} className="text-sm font-black text-[#718078] hover:text-[#26352f]">Cancel</button></div>
      <div className="space-y-5">
        <section className="rounded-xl border border-[#e1e8df] bg-white p-5 sm:p-7">
          <h3 className="font-black">Basic details</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Product code" value={form.code} onChange={(value) => update("code", value)} placeholder="EVA-XXX-001" />
            <Field label="Product name" value={form.name} onChange={(value) => update("name", value)} placeholder="Product name" />
            <label className="grid gap-2 text-sm font-black">
              Category
              <div className="flex gap-2">
                <select value={form.category} onChange={(event) => update("category", event.target.value)} className="h-11 min-w-0 flex-1 rounded-lg border border-[#dfe6dd] px-3 font-semibold outline-none focus:border-[#78917d]">
                  {categoryOptions.map((item) => <option key={item}>{item}</option>)}
                </select>
                <button type="button" onClick={removeSelectedCategory} disabled={categoryOptions.length <= 1} className="h-11 shrink-0 rounded-lg border border-[#e6c6bb] px-4 text-sm font-black text-[#b66a59] hover:bg-[#fff4ef] disabled:cursor-not-allowed disabled:opacity-45">Remove</button>
              </div>
            </label>
            <Field label="Price (RM)" type="number" value={String(form.price)} onChange={(value) => update("price", Number(value))} placeholder="0.00" />
            <div className="grid gap-2 text-sm font-black">
              Add category
              <div className="flex gap-2">
                <input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="New category name" className="h-11 min-w-0 flex-1 rounded-lg border border-[#dfe6dd] px-3 font-semibold outline-none focus:border-[#78917d]" />
                <button type="button" onClick={addNewCategory} className="h-11 shrink-0 rounded-lg bg-[#416148] px-4 text-sm font-black text-white hover:bg-[#34543b]">Add</button>
              </div>
            </div>
            <Field label="Suitable age" value={form.suitableAge} onChange={(value) => update("suitableAge", value)} placeholder="Suitable for children aged 3-6" />
            <Field label="Language" value={form.language} onChange={(value) => update("language", value)} placeholder="English" />
          </div>
          <TextArea label="Full product description" value={form.description} onChange={(value) => update("description", value)} />
        </section>
        <section className="rounded-xl border border-[#e1e8df] bg-white p-5 sm:p-7"><h3 className="font-black">Stock and options</h3><div className="mt-5"><p className="mb-2 text-sm font-black">Stock status</p><div className="flex gap-5"><label className="flex items-center gap-2 text-sm font-bold"><input type="radio" checked={form.stockStatus === "in-stock"} onChange={() => setForm((current) => ({ ...current, stockStatus: "in-stock" }))} /> In Stock</label><label className="flex items-center gap-2 text-sm font-bold"><input type="radio" checked={form.stockStatus === "sold-out"} onChange={() => setForm((current) => ({ ...current, stockStatus: "sold-out" }))} /> Sold Out</label></div></div><OptionTextArea options={form.options} /><TextArea label="What is included" value={form.included} onChange={(value) => update("included", value)} /></section>
        <section className="rounded-xl border border-[#e1e8df] bg-white p-5 sm:p-7"><div className="flex items-center justify-between gap-3"><div><h3 className="font-black">Product media</h3><p className="mt-1 text-xs font-bold text-[#829087]">Main image, gallery images and video previews</p></div><button type="button" onClick={onMedia} className="text-xs font-black text-[#416148] hover:underline">Manage all media</button></div><label className="mt-5 flex cursor-pointer items-center gap-2 text-sm font-black text-[#416148]"><Icon name="upload" size={16} /> {thumbnail ? "Replace thumbnail" : "Upload thumbnail"}<input type="file" accept="image/*,.heic,.heif" onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadMediaFile(file, "image").then(setThumbnail).catch((error) => window.alert(error instanceof Error ? error.message : "Upload failed.")); }} className="sr-only" /></label>{thumbnail && <div className="relative mt-3 h-32 max-w-xs overflow-hidden rounded-lg border border-[#dfe6dd] bg-[#f5c84c]"><Image src={thumbnail} alt="Thumbnail preview" fill unoptimized className="object-contain" /><button type="button" onClick={() => setThumbnail("")} className="absolute right-2 top-2 rounded-full bg-white px-2 py-1 text-xs text-[#b66a59] shadow">Remove</button></div>}<div className="mt-5 grid gap-3 sm:grid-cols-3"><label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#bfcdbd] bg-[#fafcf9] text-center text-xs font-black text-[#718078] hover:bg-[#f2f7ef]"><Icon name="upload" /><span>Upload images</span><input type="file" accept="image/*,.heic,.heif" multiple onChange={handleFiles} className="sr-only" /></label>{files.map((file, index) => <div key={`${file}-${index}`} className="relative flex min-h-28 items-center justify-center overflow-hidden rounded-lg bg-[#f5c84c] text-sm font-black">{file.startsWith("data:") || file.startsWith("blob:") || file.startsWith("http") ? <Image src={file} alt="Preview" fill unoptimized className="object-cover" /> : file}<button type="button" onClick={() => setThumbnail(file)} className="absolute bottom-2 left-2 rounded-full bg-white px-2 py-1 text-xs text-[#416148] shadow">Use as thumbnail</button><button type="button" onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="absolute right-2 top-2 rounded-full bg-white px-2 py-1 text-xs text-[#b66a59] shadow">Remove</button></div>)}</div><label className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-black text-[#416148]"><Icon name="upload" size={16} /> {video ? "Replace product video" : "Upload product video"}<input type="file" onChange={handleVideo} className="sr-only" /></label>{video && <div className="mt-4 max-w-xs overflow-hidden rounded-lg border border-[#dfe6dd]"><video src={video} controls className="h-48 w-full object-cover" /></div>}</section>
      </div>
      <div className="mt-6 flex justify-end"><button type="submit" className="rounded-lg bg-[#416148] px-6 py-3 text-sm font-black text-white hover:bg-[#34543b]">Save product</button></div>
    </form>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; type?: string }) { return <label className="grid gap-2 text-sm font-black">{label}<input type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="h-11 rounded-lg border border-[#dfe6dd] px-3 font-semibold outline-none focus:border-[#78917d]" /></label>; }
function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) { return <label className="mt-5 grid gap-2 text-sm font-black">{label}<textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} className="rounded-lg border border-[#dfe6dd] p-3 font-semibold outline-none focus:border-[#78917d]" /></label>; }

function OptionTextArea({ options = [] }: { options?: AdminProductOption[] }) {
  const [rows, setRows] = useState(() => options.length > 0 ? options.map((option) => ({ ...option, price: String(option.price) })) : [{ id: "option-1", name: "", price: "", description: "" }]);
  const addRow = () => setRows((current) => [...current, { id: `option-${Date.now()}`, name: "", price: "", description: "" }]);
  return <div className="mt-5"><div className="mb-3 flex items-center justify-between gap-3"><p className="text-sm font-black">Product options</p><button type="button" onClick={addRow} className="text-xs font-black text-[#416148] hover:underline">+ Add option</button></div><div className="space-y-3">{rows.map((row, index) => <div key={row.id} data-product-option className="grid gap-2 rounded-lg border border-[#dfe6dd] p-3 sm:grid-cols-[1fr_1fr_1.4fr_auto]"><input data-option-id type="hidden" defaultValue={row.id} /><input data-option-name defaultValue={row.name} placeholder="Option type" className="h-10 rounded-lg border border-[#dfe6dd] px-3 text-sm font-semibold" /><input data-option-price type="number" defaultValue={row.price} placeholder="Price (RM)" className="h-10 rounded-lg border border-[#dfe6dd] px-3 text-sm font-semibold" /><input data-option-description defaultValue={row.description} placeholder="Option details" className="h-10 rounded-lg border border-[#dfe6dd] px-3 text-sm font-semibold" />{rows.length > 1 && <button type="button" onClick={() => setRows((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="text-xs font-black text-[#b66a59]">Remove</button>}</div>)}</div></div>;
}


function HomepageProductsManagement({ products, onSave }: { products: AdminProduct[]; onSave: (productIds: string[]) => void | Promise<void> }) {
  const [selectedIds, setSelectedIds] = useState(() => products.filter((product) => typeof product.featuredPosition === "number").sort((first, second) => (first.featuredPosition ?? 0) - (second.featuredPosition ?? 0)).map((product) => product.id).slice(0, 3));

  useEffect(() => {
    queueMicrotask(() => {
      setSelectedIds(products.filter((product) => typeof product.featuredPosition === "number").sort((first, second) => (first.featuredPosition ?? 0) - (second.featuredPosition ?? 0)).map((product) => product.id).slice(0, 3));
    });
  }, [products]);

  function toggleProduct(productId: string) {
    setSelectedIds((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId);
      if (current.length >= 3) return current;
      return [...current, productId];
    });
  }

  return <div><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold text-[#78917d]">Homepage display</p><h2 className="mt-1 text-3xl font-black tracking-tight">Featured products</h2><p className="mt-2 text-sm font-bold text-[#718078]">Choose up to 3 products to show on the homepage.</p></div><button type="button" onClick={() => onSave(selectedIds)} className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#416148] px-4 py-2.5 text-sm font-black text-white hover:bg-[#34543b]">Save homepage products</button></div><section className="rounded-xl border border-[#e1e8df] bg-white"><div className="border-b border-[#edf0eb] p-5"><p className="text-sm font-black text-[#26352f]">{selectedIds.length}/3 selected</p></div><div className="divide-y divide-[#edf0eb]">{products.map((product) => { const isSelected = selectedIds.includes(product.id); const isDisabled = !isSelected && selectedIds.length >= 3; return <label key={product.id} className={`flex cursor-pointer items-center gap-4 p-5 ${isDisabled ? "opacity-50" : "hover:bg-[#fcfdfb]"}`}><input type="checkbox" checked={isSelected} disabled={isDisabled} onChange={() => toggleProduct(product.id)} className="h-5 w-5 accent-[#416148]" /><div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f5c84c] text-sm font-black text-[#63501b]">{product.thumbnail ? <Image src={product.thumbnail} alt="" width={56} height={56} unoptimized className="h-full w-full object-cover" /> : product.name.slice(0, 1)}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-black">{product.name}</p><p className="mt-1 text-xs font-bold text-[#829087]">{product.code} · {product.category}</p></div>{isSelected && <span className="rounded-full bg-[#e5f2e5] px-3 py-1 text-xs font-black text-[#4e8055]">Homepage #{selectedIds.indexOf(product.id) + 1}</span>}</label>; })}</div></section></div>;
}


function MediaManagement({ products, onEdit }: { products: AdminProduct[]; onEdit: (product: AdminProduct) => void }) { return <div><div className="mb-7"><p className="text-sm font-bold text-[#78917d]">Product images and video</p><h2 className="mt-1 text-3xl font-black tracking-tight">Media library</h2></div><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{products.map((product) => <article key={product.id} className="rounded-xl border border-[#e1e8df] bg-white p-4"><div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-[#f5c84c] text-5xl font-black text-[#63501b]">{product.name.slice(0, 1)}</div><div className="mt-4 flex items-start justify-between gap-3"><div><h3 className="text-sm font-black">{product.name}</h3><p className="mt-1 text-xs font-bold text-[#829087]">{product.media.length} gallery {product.media.length === 1 ? "image" : "images"}</p></div><button onClick={() => onEdit(product)} className="text-xs font-black text-[#416148] hover:underline">Edit media</button></div></article>)}</div></div>; }

function ReviewsManagement({ reviews, onUpdate, homepageReview, onSaveHomepageReview }: { reviews: Review[]; onUpdate: (id: string, action: ReviewStatus | "Delete") => void; homepageReview: HomepageReviewConfig; onSaveHomepageReview: (config: HomepageReviewConfig) => void }) {
  const [homepageForm, setHomepageForm] = useState(homepageReview);

  useEffect(() => {
    queueMicrotask(() => setHomepageForm(homepageReview));
  }, [homepageReview]);

  function updateHomepageReview(id: string, field: "name" | "quote" | "rating" | "visible", value: string | number | boolean) {
    setHomepageForm((current) => ({
      ...current,
      reviews: current.reviews.map((review) => review.id === id ? { ...review, [field]: value } : review),
    }));
  }

  function readUpload(event: ChangeEvent<HTMLInputElement>, field: "imageSrc" | "videoSrc") {
    const file = event.target.files?.[0];
    if (!file) return;
    void uploadMediaFile(file, field === "videoSrc" ? "video" : "image")
      .then((url) => setHomepageForm((current) => ({ ...current, [field]: url })))
      .catch((error) => window.alert(error instanceof Error ? error.message : "Upload failed."));
  }

  return <div>
    <div className="mb-7"><p className="text-sm font-bold text-[#78917d]">Customer feedback</p><h2 className="mt-1 text-3xl font-black tracking-tight">Reviews</h2></div>
    <section className="mb-8 rounded-xl border border-[#e1e8df] bg-white p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-sm font-bold text-[#78917d]">Homepage content</p><h3 className="mt-1 text-xl font-black">Homepage review section</h3><p className="mt-1 text-xs font-bold text-[#829087]">Choose which reviews appear and add the picture and video shown beside them.</p></div><button type="button" onClick={() => onSaveHomepageReview(homepageForm)} className="rounded-lg bg-[#416148] px-4 py-2.5 text-sm font-black text-white hover:bg-[#34543b]">Save homepage section</button></div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">{homepageForm.reviews.map((review) => <article key={review.id} className={`rounded-lg border p-4 ${review.visible ? "border-[#bfcdbd] bg-[#fafcf9]" : "border-[#e1e8df] bg-[#fafafa] opacity-70"}`}><label className="flex items-center gap-2 text-sm font-black"><input type="checkbox" checked={review.visible} onChange={(event) => updateHomepageReview(review.id, "visible", event.target.checked)} /> Show on homepage</label><div className="mt-4 grid gap-3"><Field label="Reviewer name" value={review.name} onChange={(value) => updateHomepageReview(review.id, "name", value)} placeholder="Reviewer name" /><label className="grid gap-2 text-sm font-black">Rating<select value={review.rating} onChange={(event) => updateHomepageReview(review.id, "rating", Number(event.target.value))} className="h-11 rounded-lg border border-[#dfe6dd] bg-white px-3 font-semibold outline-none focus:border-[#78917d]"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select></label><TextArea label="Review text" value={review.quote} onChange={(value) => updateHomepageReview(review.id, "quote", value)} /></div></article>)}</div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2"><Field label="Product name for button" value={homepageForm.productName} onChange={(value) => setHomepageForm((current) => ({ ...current, productName: value }))} placeholder="Product name" /><Field label="Product link" value={homepageForm.productHref} onChange={(value) => setHomepageForm((current) => ({ ...current, productHref: value }))} placeholder="/products/product-slug" /></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#bfcdbd] bg-[#fafcf9] text-center text-xs font-black text-[#718078] hover:bg-[#f2f7ef]"><Icon name="upload" /><span>{homepageForm.imageSrc ? "Replace homepage picture" : "Upload homepage picture"}</span><input type="file" accept="image/*,.heic,.heif" onChange={(event) => readUpload(event, "imageSrc")} className="sr-only" /></label><label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#bfcdbd] bg-[#fafcf9] text-center text-xs font-black text-[#718078] hover:bg-[#f2f7ef]"><Icon name="upload" /><span>{homepageForm.videoSrc ? "Replace homepage video" : "Upload homepage video"}</span><input type="file" onChange={(event) => readUpload(event, "videoSrc")} className="sr-only" /></label></div>
      {(homepageForm.imageSrc || homepageForm.videoSrc) && <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => setHomepageForm((current) => ({ ...current, imageSrc: "" }))} className="text-xs font-black text-[#b66a59] hover:underline">Remove picture</button><button type="button" onClick={() => setHomepageForm((current) => ({ ...current, videoSrc: "" }))} className="text-xs font-black text-[#b66a59] hover:underline">Remove video</button></div>}
    </section>
    <div className="space-y-4">{reviews.map((review) => <article key={review.id} className="rounded-xl border border-[#e1e8df] bg-white p-5"><div className="flex flex-col justify-between gap-4 sm:flex-row"><div><div className="flex items-center gap-3"><h3 className="font-black">{review.name}</h3><StatusPill status={review.status} /></div><p className="mt-1 text-xs font-bold text-[#829087]">{review.product} &middot; {review.option} &middot; {review.date}</p><p className="mt-3 text-sm font-semibold leading-6 text-[#53645b]">{review.text}</p><p className="mt-3 text-sm font-black text-[#d59c27]">{"★".repeat(review.rating)}<span className="text-[#dfe6dd]">{"★".repeat(5 - review.rating)}</span></p></div><div className="flex shrink-0 items-start gap-3 sm:flex-col sm:items-end">{review.status !== "Approved" && <button onClick={() => onUpdate(review.id, "Approved")} className="text-xs font-black text-[#416148] hover:underline">Approve</button>}{review.status !== "Hidden" && <button onClick={() => onUpdate(review.id, "Hidden")} className="text-xs font-black text-[#a47316] hover:underline">Hide</button>}<button onClick={() => onUpdate(review.id, "Delete")} className="text-xs font-black text-[#b66a59] hover:underline">Delete</button></div></div></article>)}</div>
  </div>;
}

function OrdersManagement({ orders, onUpdate }: { orders: Order[]; onUpdate: (id: string, status: Order["status"]) => void }) { return <div><div className="mb-7"><p className="text-sm font-bold text-[#78917d]">Cart and WhatsApp enquiries</p><h2 className="mt-1 text-3xl font-black tracking-tight">Orders</h2></div><div className="overflow-hidden rounded-xl border border-[#e1e8df] bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left"><thead className="bg-[#fafbf9] text-[11px] font-black uppercase tracking-[0.12em] text-[#829087]"><tr><th className="px-5 py-3">Enquiry</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Items</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Total</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-[#edf0eb]">{orders.map((order) => <tr key={order.id}><td className="px-5 py-4"><p className="text-sm font-black">{order.id}</p><p className="mt-1 text-xs font-bold text-[#829087]">{order.address}</p></td><td className="px-4 py-4"><p className="text-sm font-black">{order.customer}</p><p className="mt-1 text-xs font-bold text-[#829087]">{order.phone}</p></td><td className="max-w-[220px] px-4 py-4 text-xs font-bold text-[#718078]">{order.items}</td><td className="px-4 py-4 text-xs font-bold text-[#718078]">{order.payment}</td><td className="px-4 py-4 text-sm font-black">{formatPrice(order.total)}</td><td className="px-5 py-4"><select value={order.status} onChange={(event) => onUpdate(order.id, event.target.value as Order["status"])} className="rounded-full border-0 bg-[#e5f2e5] px-2.5 py-1 text-[11px] font-black text-[#4e8055] outline-none"><option>New</option><option>Confirmed</option><option>Completed</option></select></td></tr>)}</tbody></table></div></div></div>; }

function SettingsManagement() { return <div><div className="mb-7"><p className="text-sm font-bold text-[#78917d]">Store preferences</p><h2 className="mt-1 text-3xl font-black tracking-tight">Settings</h2></div><section className="max-w-2xl rounded-xl border border-[#e1e8df] bg-white p-5 sm:p-7"><h3 className="font-black">Store contact</h3><div className="mt-5 grid gap-5"><Field label="Store name" value="Teacher Eva Official Store" onChange={() => undefined} placeholder="Store name" /><Field label="WhatsApp number" value="+60 18-764 4117" onChange={() => undefined} placeholder="WhatsApp number" /><Field label="Contact email" value="homiesecret1188@gmail.com" onChange={() => undefined} placeholder="Contact email" /></div><button onClick={() => window.alert("Settings are ready to connect to your database.")} className="mt-6 rounded-lg bg-[#416148] px-5 py-3 text-sm font-black text-white hover:bg-[#34543b]">Save settings</button></section></div>; }

