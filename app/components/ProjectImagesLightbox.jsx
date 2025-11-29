"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

/**
 * Fullscreen lightbox / carousel for project images.
 * Usage: pass cover + gallery as returned by your query.
 */
export default function ProjectImagesLightbox({ title, cover, gallery }) {
  // Build a flat image array: cover first, then gallery
  const images = [];

  if (cover?.asset?.url) {
    images.push({
      url: cover.asset.url,
      blur: cover.asset.metadata?.lqip,
      dimensions: cover.asset.metadata?.dimensions,
      alt: title,
    });
  }

  if (Array.isArray(gallery)) {
    gallery.forEach((img, idx) => {
      if (!img?.asset?.url) return;
      images.push({
        url: img.asset.url,
        blur: img.asset.metadata?.lqip,
        dimensions: img.asset.metadata?.dimensions,
        alt: `${title} ${idx + 1}`,
      });
    });
  }

  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openAt = useCallback(
    (i) => {
      if (!images.length) return;
      setIndex(i);
      setIsOpen(true);
    },
    [images.length]
  );

  const close = useCallback(() => setIsOpen(false), []);

  const showNext = useCallback(() => {
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const showPrev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close, showNext, showPrev]);

  if (!images.length) return null;

  // Helper for thumb URLs
  const thumbUrl = (url, w = 1400) => `${url}?w=${w}&auto=format`;

  const current = images[index];

  return (
    <>
      {/* COVER IMAGE (clickable) */}
      {images[0] && (
        <button
          type="button"
          onClick={() => openAt(0)}
          className="relative w-full border border-white/10 rounded-2xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
        >
          <Image
            src={thumbUrl(images[0].url)}
            alt={images[0].alt}
            width={images[0].dimensions?.width || 1600}
            height={images[0].dimensions?.height || 900}
            placeholder={images[0].blur ? "blur" : "empty"}
            blurDataURL={images[0].blur || undefined}
            className="w-full h-auto object-cover"
            sizes="(min-width: 1024px) 960px, 100vw"
          />
        </button>
      )}

      {/* GALLERY GRID (clickable thumbnails) */}
      {images.length > 1 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {images.slice(1).map((img, i) => {
            const idx = i + 1; // because 0 is cover
            return (
              <button
                key={idx}
                type="button"
                onClick={() => openAt(idx)}
                className="relative overflow-hidden border border-white/10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
              >
                <Image
                  src={thumbUrl(img.url, 1000)}
                  alt={img.alt}
                  width={img.dimensions?.width || 1000}
                  height={img.dimensions?.height || 750}
                  placeholder={img.blur ? "blur" : "empty"}
                  blurDataURL={img.blur || undefined}
                  className="w-full h-auto object-cover transition-transform duration-300 hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 600px, 50vw"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 flex flex-col items-center justify-center px-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 text-white/80 hover:text-white text-2xl px-3 py-1 rounded-full bg-white/10"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-2xl px-3 py-2 rounded-full bg-white/10"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-2xl px-3 py-2 rounded-full bg-white/10"
          >
            ›
          </button>

          <div
            className="relative w-full max-w-5xl h-[70vh] sm:h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={`${current.url}?auto=format`}
              alt={current.alt}
              fill
              placeholder={current.blur ? "blur" : "empty"}
              blurDataURL={current.blur || undefined}
              className="object-contain"
              sizes="100vw"
            />
          </div>

          <div className="mt-4 text-xs text-white/70">
            {index + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
