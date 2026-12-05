"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryCategory, GalleryImage } from "@/config/site";

const ALL = "Tout";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const categories = [ALL, ...Array.from(new Set(images.map((i) => i.category)))] as (typeof ALL | GalleryCategory)[];
  const [filter, setFilter] = useState<(typeof categories)[number]>(ALL);
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = filter === ALL ? images : images.filter((i) => i.category === filter);

  const open = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setCurrent(index);
    dialogRef.current?.showModal();
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const step = useCallback(
    (delta: number) => setCurrent((c) => (c === null ? c : (c + delta + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setCurrent(null);
      triggerRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const active = current !== null ? visible[current] : null;

  return (
    <>
      <div role="group" aria-label="Filtrer la galerie" className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className="border border-ink/15 px-5 py-2.5 text-[0.68rem] tracking-[0.2em] text-taupe uppercase transition-colors duration-300 hover:border-ink hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory"
          >
            {c}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} photographies affichées
      </p>

      <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {visible.map((img, index) => (
          <li key={img.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => open(index, e.currentTarget)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-beige"
              aria-label={`Agrandir : ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[1.4s] ease-elegant group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-ink/70 to-transparent p-5 text-left text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-[0.65rem] tracking-[0.25em] uppercase">{img.category}</span>
                <span aria-hidden="true" className="text-xl">+</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Visionneuse de photographies"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-ivory backdrop:bg-ink/80"
      >
        {active && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="text-xs tracking-[0.2em] text-ivory/60 uppercase">
                {current! + 1} / {visible.length} · {active.category}
              </p>
              <button type="button" onClick={close} className="flex size-11 items-center justify-center text-2xl hover:text-gold" aria-label="Fermer la visionneuse">
                ✕
              </button>
            </div>
            <figure className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="100vw"
                className="max-h-full w-auto object-contain"
              />
              <figcaption className="sr-only">{active.alt}</figcaption>
            </figure>
            <div className="flex items-center justify-center gap-6 py-5">
              <button type="button" onClick={() => step(-1)} className="flex size-12 items-center justify-center border border-ivory/30 hover:border-gold hover:text-gold" aria-label="Photo précédente">
                ←
              </button>
              <p className="hidden max-w-md text-center text-sm text-ivory/70 sm:block">{active.alt}</p>
              <button type="button" onClick={() => step(1)} className="flex size-12 items-center justify-center border border-ivory/30 hover:border-gold hover:text-gold" aria-label="Photo suivante">
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
