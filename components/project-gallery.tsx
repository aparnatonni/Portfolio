"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ProjectGalleryImage } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectGalleryProps = {
  title: string;
  images: ProjectGalleryImage[];
};

export function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [selected, setSelected] = useState<ProjectGalleryImage | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  if (images.length === 0) return null;

  return (
    <>
      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
          Screenshots
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {images.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelected(image)}
              aria-label={`Enlarge screenshot: ${image.alt}`}
              className={cn(
                "group relative aspect-video overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                images.length === 1 && "sm:col-span-2",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  images.length === 1
                    ? "(min-width: 1024px) 896px, 100vw"
                    : "(min-width: 640px) 50vw, 100vw"
                }
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      </section>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelected(null)}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close screenshot"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            className="relative h-[85vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="(min-width: 1280px) 1152px, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
