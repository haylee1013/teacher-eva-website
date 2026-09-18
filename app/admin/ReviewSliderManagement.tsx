"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { maxHomepageReviews, type HomepageReviewConfig } from "../data/homepageReview";
import { normalizeHomepageReviewConfig } from "../lib/homepageReviews";

type Props = {
  config: HomepageReviewConfig;
  loading: boolean;
  loadError: string;
  onReload: () => Promise<void>;
  onSave: (config: HomepageReviewConfig) => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
};

export function ReviewSliderManagement({ config, loading, loadError, onReload, onSave, uploadImage }: Props) {
  const [form, setForm] = useState(config);
  const [uploading, setUploading] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const busyRef = useRef(false);
  const pendingUploads = useRef(new Set<string>());
  const busy = saving || uploading.length > 0;

  useEffect(() => { queueMicrotask(() => setForm(config)); }, [config]);

  function edit(id: string, field: "name" | "imageSrc", value: string) {
    setMessage("");
    setError("");
    setForm((current) => ({ reviews: current.reviews.map((review) => review.id === id ? { ...review, [field]: value } : review) }));
  }

  function move(index: number, direction: number) {
    setMessage("");
    setForm((current) => {
      const reviews = [...current.reviews];
      const target = index + direction;
      if (target < 0 || target >= reviews.length) return current;
      [reviews[index], reviews[target]] = [reviews[target], reviews[index]];
      return { reviews };
    });
  }

  async function upload(file: File, id: string) {
    if (pendingUploads.current.has(id)) return;
    if (!/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name)) {
      setError("Choose a JPG, PNG, WEBP, HEIC, or HEIF picture.");
      return;
    }
    pendingUploads.current.add(id);
    setUploading([...pendingUploads.current]);
    setError("");
    setMessage("");
    try {
      edit(id, "imageSrc", await uploadImage(file));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Picture upload failed. Please try again.");
    } finally {
      pendingUploads.current.delete(id);
      setUploading([...pendingUploads.current]);
    }
  }

  async function save() {
    if (busyRef.current || pendingUploads.current.size > 0) return;
    setError("");
    setMessage("");
    try {
      const rows = normalizeHomepageReviewConfig(form);
      busyRef.current = true;
      setSaving(true);
      await onSave({ reviews: rows.map(({ id, name, image }) => ({ id, name, imageSrc: image })) });
      setMessage("Reviews saved. The homepage now uses this order.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Reviews could not be saved. Please try again.");
    } finally {
      busyRef.current = false;
      setSaving(false);
    }
  }

  const button = "min-h-10 rounded-lg border border-[#bfcdbd] px-3 py-2 text-sm font-bold hover:bg-[#e9f1e5] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40";

  return <section aria-labelledby="review-slider-heading">
    <div className="mb-7"><p className="text-sm font-bold text-[#78917d]">Homepage content</p><h2 id="review-slider-heading" className="mt-1 text-3xl font-black tracking-tight">Review picture slider</h2><p className="mt-2 text-sm text-[#718078]">Add 5 to 10 real customer pictures and names. Each name appears underneath its picture. Wide pictures (about 2.3:1) fit the banner best. You can save fewer while preparing your slides. Save reviews to publish changes, including deletions and order.</p></div>
    {loading ? <p role="status">Loading reviews...</p> : loadError ? <div role="alert" className="rounded-xl border border-red-200 bg-white p-5"><p>{loadError}</p><button type="button" className={`${button} mt-3`} onClick={() => void onReload()}>Retry loading reviews</button></div> : <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><p className="font-bold">{form.reviews.length} / {maxHomepageReviews} slides</p><button type="button" disabled={busy} onClick={() => void save()} className="min-h-11 rounded-lg bg-[#416148] px-5 py-3 text-sm font-black text-white hover:bg-[#34543b] disabled:opacity-50">{saving ? "Saving..." : "Save reviews"}</button></div>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-4 text-sm font-bold text-red-800">{error}</p>}
      {message && <p role="status" className="mb-4 rounded-lg bg-[#e9f1e5] p-4 text-sm font-bold text-[#416148]">{message}</p>}
      {form.reviews.length === 0 && <p className="rounded-xl border border-dashed border-[#bfcdbd] bg-white p-8 text-center text-[#718078]">No review slides yet. Add your first picture and name below.</p>}
      <fieldset disabled={saving} className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <legend className="sr-only">Review slides in homepage order</legend>
        {form.reviews.map((review, index) => <article key={review.id} aria-label={`Review slide ${index + 1}`} className="min-w-0 rounded-xl border border-[#dfe6dd] bg-white p-4">
          <div className="mb-4 flex items-center justify-between gap-2"><h3 className="font-black">Slide {index + 1}</h3><button type="button" disabled={uploading.includes(review.id)} onClick={() => { setMessage(""); setForm((current) => ({ reviews: current.reviews.filter((item) => item.id !== review.id) })); }} className="min-h-10 px-2 text-sm font-bold text-[#a44736]">Delete<span className="sr-only"> slide {index + 1}</span></button></div>
          <div className="relative mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-[#dfe6dd] bg-[#fafcf9]">
            {review.imageSrc ? <Image src={review.imageSrc} alt={`Picture for ${review.name || "new reviewer"}`} fill sizes="(max-width: 640px) 90vw, 360px" unoptimized className="object-contain" /> : <span className="text-sm text-[#718078]">No picture selected</span>}
          </div>
          <label className="mb-4 grid gap-2 text-sm font-bold">{uploading.includes(review.id) ? "Uploading picture..." : review.imageSrc ? "Replace picture" : "Upload picture"}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" disabled={uploading.includes(review.id)} onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) void upload(file, review.id); }} className="w-full min-w-0 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#e9f1e5] file:p-2 file:font-bold" />
          </label>
          <label className="grid gap-2 text-sm font-bold">Reviewer name<input value={review.name} maxLength={100} onChange={(event) => edit(review.id, "name", event.target.value)} placeholder="Reviewer name" className="h-11 w-full rounded-lg border border-[#dfe6dd] px-3 outline-none focus:border-[#416148] focus:ring-1 focus:ring-[#416148]" /></label>
          <div className="mt-4 flex flex-wrap gap-2"><button type="button" disabled={index === 0} onClick={() => move(index, -1)} className={button} aria-label={`Move slide ${index + 1} earlier`}>Move earlier</button><button type="button" disabled={index === form.reviews.length - 1} onClick={() => move(index, 1)} className={button} aria-label={`Move slide ${index + 1} later`}>Move later</button></div>
        </article>)}
      </fieldset>
      <button type="button" disabled={saving || form.reviews.length >= maxHomepageReviews} onClick={() => { setMessage(""); setForm((current) => current.reviews.length >= maxHomepageReviews ? current : ({ reviews: [...current.reviews, { id: crypto.randomUUID(), name: "", imageSrc: "" }] })); }} className={`${button} mt-5`}>Add review slide</button>
    </>}
  </section>;
}
