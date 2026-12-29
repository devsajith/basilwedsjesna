"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryPhoto } from "@/config/invitation";
import { BotanicalDivider } from "./BotanicalDecor";
import { Reveal } from "./Reveal";

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const isOpen = activeIndex !== null;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  // Keyboard navigation + body scroll lock while lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current =
      (event.touches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
  };

  const handleTouchEnd = () => {
    const threshold = 48;
    if (touchDeltaX.current > threshold) {
      showPrev();
    } else if (touchDeltaX.current < -threshold) {
      showNext();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  const getAspectClasses = (aspect: GalleryPhoto["aspect"]) => {
    switch (aspect) {
      case "portrait":
        return "aspect-[3/4]";
      case "landscape":
        return "aspect-[3/2]";
      case "square":
      default:
        return "aspect-square";
    }
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-ivory px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Subtle botanical wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-blush/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-24 h-72 w-72 rounded-full bg-sage/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[11px] tracking-[0.34em] text-ink-muted uppercase">
            Cherished Moments
          </p>
          <h2
            id="gallery-heading"
            className="mt-2 font-serif text-3xl font-normal text-warm-brown-deep sm:text-4xl md:text-5xl"
          >
            Our Gallery
          </h2>
          <div className="mt-3 flex justify-center">
            <BotanicalDivider className="max-w-[220px]" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            A curated collection of soft details and quiet memories — tap any
            photograph to view it closer.
          </p>
        </Reveal>

        {/* Creative Editorial Scrapbook Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10 lg:mt-16 lg:grid-cols-12 ${
            photos.length === 2 ? "lg:items-center" : "items-start"
          }`}
        >
          {photos.map((photo, index) => {
            // Balanced 7-photo editorial layout: (7 + 5), (4 + 4 + 4), (5 + 5 centered)
            const spanClasses =
              photos.length === 2
                ? [
                    "sm:col-span-2 lg:col-span-7",
                    "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none",
                  ]
                : [
                    "sm:col-span-2 lg:col-span-7 lg:mt-6",
                    "lg:col-span-5 lg:mt-0",
                    "lg:col-span-4 lg:mt-2",
                    "lg:col-span-4 lg:mt-10",
                    "lg:col-span-4 lg:mt-0",
                    "lg:col-span-5 lg:col-start-2 lg:mt-2",
                    "lg:col-span-5 lg:mt-8",
                  ];
            const spanClass = spanClasses[index % spanClasses.length];

            return (
              <Reveal key={photo.id} delay={Math.min(index * 0.06, 0.3)} className={spanClass}>
                <figure
                  className={`group relative mx-auto max-w-md rounded-2xl border border-dusty-rose/30 bg-ivory p-3 pb-5 shadow-[0_20px_50px_-24px_rgba(121,84,94,0.28)] transition-all duration-500 hover:z-10 hover:rotate-0 hover:shadow-[0_28px_60px_-22px_rgba(121,84,94,0.36)] sm:max-w-none sm:p-4 sm:pb-6 ${photo.tiltClass}`}
                >
                  {/* Delicate translucent washi-tape scrapbook accent */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-[2px] border border-ivory/60 shadow-xs backdrop-blur-xs ${
                      index % 3 === 0
                        ? "bg-blush/70 -rotate-2"
                        : index % 3 === 1
                        ? "bg-sage/75 rotate-2"
                        : "bg-lavender/75 -rotate-1"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Open photo ${index + 1} of ${photos.length}: ${photo.caption}`}
                    className={`relative block w-full cursor-pointer overflow-hidden rounded-xl bg-blush/25 ${getAspectClasses(photo.aspect)}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 45vw"
                      style={{ objectPosition: photo.objectPosition ?? "center" }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {/* Soft hover overlay */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-warm-brown-deep/0 transition-colors duration-300 group-hover:bg-warm-brown-deep/18"
                    >
                      <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full border border-ivory/80 bg-ivory/80 text-warm-brown-deep opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <Expand className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                    </span>
                  </button>

                  <figcaption className="mt-4 flex items-center justify-between gap-3 px-1">
                    <span className="font-serif text-base italic text-warm-brown sm:text-lg">
                      {photo.caption}
                    </span>
                    <span className="shrink-0 text-[10px] tracking-[0.22em] text-ink-muted uppercase tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Interactive Lightbox */}
      <AnimatePresence>
        {isOpen && activePhoto && activeIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery photo viewer: ${activePhoto.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-warm-brown-deep/88 px-4 py-6 backdrop-blur-md sm:px-8"
          >
            {/* Top bar */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="mb-4 flex w-full max-w-4xl items-center justify-between text-ivory/90"
            >
              <span className="text-[11px] tracking-[0.26em] uppercase tabular-nums">
                {activeIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 bg-ivory/10 text-ivory transition-colors hover:bg-ivory/25"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Active photo with touch swipe */}
            <div
              onClick={(event) => event.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="relative flex w-full max-w-4xl flex-1 items-center justify-center"
            >
              {/* Previous button */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-0 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 bg-warm-brown-deep/45 text-ivory backdrop-blur-xs transition-all hover:bg-ivory/20 sm:-left-3 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-[66svh] w-full max-w-3xl items-center justify-center px-12 sm:h-[72svh] sm:px-16"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-2xl border border-ivory/25 bg-warm-brown-deep/40 shadow-2xl">
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      sizes="92vw"
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Next button */}
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-0 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ivory/30 bg-warm-brown-deep/45 text-ivory backdrop-blur-xs transition-all hover:bg-ivory/20 sm:-right-3 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Caption */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="mt-4 max-w-xl text-center"
            >
              <p className="font-serif text-lg italic text-ivory sm:text-xl">
                {activePhoto.caption}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.22em] text-ivory/65 uppercase sm:hidden">
                Swipe left or right to browse
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
