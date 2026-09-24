"use client";

import Image from "next/image";
import styles from "./CustomerReviews.module.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { defaultHomepageReview, maxHomepageReviews, type HomepageReviewConfig } from "../data/homepageReview";

export function CustomerReviews() {
  const [config, setConfig] = useState<HomepageReviewConfig>(defaultHomepageReview);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [interactionVersion, setInteractionVersion] = useState(0);
  const pointerInteraction = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reviews = config.reviews.filter((review) => review.name.trim() && review.imageSrc).slice(0, maxHomepageReviews);
  const count = reviews.length;
  const active = Math.min(activeIndex, Math.max(0, count - 1));
  const autoplayStopped = paused;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/homepage-reviews", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => { if (response.ok) setConfig(await response.json()); })
      .catch(() => { /* Leave the section hidden if reviews are unavailable. */ });
    return () => controller.abort();
  }, []);

  const advance = useCallback((direction: number) => {
    if (count > 1) setActiveIndex((current) => (current + direction + count) % count);
  }, [count]);

  useEffect(() => {
    if (count < 2 || autoplayStopped || hovered || focused || touching) return;
    const timer = window.setInterval(() => advance(1), 3000);
    return () => window.clearInterval(timer);
  }, [count, autoplayStopped, hovered, focused, touching, advance, activeIndex, interactionVersion]);

  if (!count) return null;

  return (
    <section id="customer-reviews" aria-labelledby="customer-reviews-heading" className={styles.section}>
      <div className={styles.container}>
        <h2 id="customer-reviews-heading" className="text-center font-[family-name:var(--font-fredoka)] text-2xl font-black tracking-tight sm:text-[2.35rem]">Customer Reviews</h2>
        <div role="region" aria-roledescription="carousel" aria-label="Customer review pictures"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => { setHovered(false); setTouching(false); pointerInteraction.current = false; }}
          onPointerDownCapture={() => { pointerInteraction.current = true; setFocused(false); setTouching(true); }}
          onPointerUpCapture={() => { pointerInteraction.current = false; setTouching(false); }}
          onPointerCancelCapture={() => { pointerInteraction.current = false; setTouching(false); }}
          onClickCapture={() => setInteractionVersion((current) => current + 1)}
          onFocusCapture={() => { if (!pointerInteraction.current) setFocused(true); }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
          onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); advance(event.key === "ArrowLeft" ? -1 : 1); } }}
          className={styles.carousel}>
          <div className={`${styles.frame} touch-pan-y`} onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; setTouching(true); }} onTouchCancel={() => { touchStart.current = null; setTouching(false); }} onTouchEnd={(event) => {
            if (touchStart.current !== null) {
              const distance = touchStart.current.x - event.changedTouches[0].clientX;
              const verticalDistance = touchStart.current.y - event.changedTouches[0].clientY;
              if (Math.abs(distance) > 45 && Math.abs(distance) > Math.abs(verticalDistance)) advance(distance > 0 ? 1 : -1);
            }
            touchStart.current = null;
            setTouching(false);
          }}>
            <div className={styles.track} style={{ transform: `translateX(-${active * 100}%)` }}>
              {reviews.map((review, index) => <figure key={review.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`} aria-hidden={index !== active} className={styles.slide}>
                <div className={styles.picture}>
                  <Image src={review.imageSrc} alt={`Customer review shared by ${review.name}`} fill sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1148px) calc(100vw - 48px), 1100px" unoptimized className="z-[1] object-contain" onLoad={(event) => {
                    const image = event.currentTarget;
                    image.parentElement?.style.setProperty("--review-aspect", `${image.naturalWidth} / ${image.naturalHeight}`);
                  }} />
                </div>
                <figcaption title={review.name} className={styles.caption}>{review.name}</figcaption>
              </figure>)}
            </div>
            {count > 1 && <div className={styles.imageControls}>
              <button type="button" aria-label="Show previous review" onClick={() => advance(-1)} className={`${styles.arrow} ${styles.previous}`}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 5-7 7 7 7" /></svg></button>
              <button type="button" aria-label="Show next review" onClick={() => advance(1)} className={`${styles.arrow} ${styles.next}`}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m10 5 7 7-7 7" /></svg></button>
            </div>}
          </div>
          {count > 1 && <div className={styles.navigation}>
            <div className={styles.dots} aria-label="Choose a review">
              {reviews.map((review, index) => <button key={review.id} type="button" aria-label={`Show review ${index + 1} by ${review.name}`} aria-current={index === active ? "true" : undefined} onClick={() => setActiveIndex(index)} className={styles.dot}><span className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${index === active ? "w-4 bg-[#D88F78]" : "w-1.5 bg-[#D8C9AB]"}`} /></button>)}
            </div>
            <button type="button" onClick={() => setPaused((current) => !current)} className={styles.playback}>
              <span className="sr-only">{autoplayStopped ? "Play slideshow" : "Pause slideshow"}</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current">{autoplayStopped ? <path d="M6 3.5 16 10 6 16.5Z" /> : <><rect x="5" y="4" width="3" height="12" rx="1" /><rect x="12" y="4" width="3" height="12" rx="1" /></>}</svg>
            </button>
          </div>}

        </div>
      </div>
    </section>
  );
}
