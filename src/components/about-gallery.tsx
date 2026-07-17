"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const galleryImages = [
  { src: "/images/gallery/img-01.jpg", alt: "Gallery photo 1" },
  { src: "/images/gallery/img-02.jpg", alt: "Gallery photo 2" },
  { src: "/images/gallery/img-03.jpg", alt: "Gallery photo 3" },
  { src: "/images/gallery/img-04.jpg", alt: "Gallery photo 4" },
  { src: "/images/gallery/img-05.jpg", alt: "Gallery photo 5" },
  { src: "/images/gallery/img-06.jpg", alt: "Gallery photo 6" },
];

export function AboutGallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null ? 0 : (current + 1) % galleryImages.length
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? 0
            : (current - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <>
      <div className="mt-16 w-full">
        <p className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-brand">
          Moments
        </p>
        <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-card sm:aspect-square",
                "transition-all duration-300 ease-out",
                "hover:z-20 hover:scale-[1.08] hover:border-brand/50 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)]",
                "focus-visible:z-20 focus-visible:scale-[1.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              )}
              aria-label={`Expand ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 30vw, 220px"
              />
            </button>
          ))}
        </div>
      </div>

      {active !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded gallery image"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/12 bg-card/80 text-foreground transition-colors hover:border-brand hover:text-brand"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>

          <div
            className="relative h-[min(80vh,720px)] w-[min(92vw,720px)] overflow-hidden rounded-2xl border border-white/12 bg-card shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={galleryImages[active].src}
              alt={galleryImages[active].alt}
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 92vw, 720px"
              priority
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
