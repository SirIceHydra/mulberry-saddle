"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
  /** Portrait images get a taller cell in the grid. */
  portrait?: boolean;
};

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );
  const [active, setActive] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (active === "All" ? items : items.filter((item) => item.category === active)),
    [items, active],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (direction: number) =>
      setOpenIndex((current) =>
        current === null ? current : (current + direction + visible.length) % visible.length,
      ),
    [visible.length],
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : visible[openIndex];

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-plum-900/15 pb-5">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActive(category);
              setOpenIndex(null);
            }}
            className={cn(
              "relative py-2 pb-2 text-[0.7rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300",
              active === category ? "text-plum-900" : "text-bark/50 hover:text-plum-700",
            )}
          >
            {category}
            <span
              className={cn(
                "absolute inset-x-0 -bottom-[1.35rem] h-px origin-left bg-plum-700 transition-transform duration-500 ease-luxe",
                active === category ? "scale-x-100" : "scale-x-0",
              )}
            />
          </button>
        ))}
      </div>

      <ul className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[13rem] sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((item, index) => (
          <li key={item.src} className={cn(item.portrait && "row-span-2")}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative block size-full overflow-hidden"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
                className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-plum-950/0 transition-colors duration-500 group-hover:bg-plum-950/25"
              />
              <span className="sr-only">View larger: {item.alt}</span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-100 flex flex-col bg-plum-950/97 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-6 py-5 sm:px-10">
            <span className="text-xs tracking-[0.22em] text-cream/50 uppercase">
              {(openIndex ?? 0) + 1} / {visible.length}
            </span>
            <button
              type="button"
              onClick={close}
              className="flex size-11 items-center justify-center text-cream/80 transition-colors hover:text-cream"
            >
              <span className="sr-only">Close</span>
              <X strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex-1">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="animate-fade-up object-contain p-4 sm:p-10"
            />
          </div>

          <div className="flex items-center justify-between gap-6 px-6 py-6 sm:px-10">
            <button
              type="button"
              onClick={() => step(-1)}
              className="flex size-12 items-center justify-center border border-cream/25 text-cream/80 transition-colors hover:border-cream hover:text-cream"
            >
              <span className="sr-only">Previous image</span>
              <ChevronLeft strokeWidth={1.25} />
            </button>
            <p className="max-w-md text-center text-sm text-cream/60">{current.alt}</p>
            <button
              type="button"
              onClick={() => step(1)}
              className="flex size-12 items-center justify-center border border-cream/25 text-cream/80 transition-colors hover:border-cream hover:text-cream"
            >
              <span className="sr-only">Next image</span>
              <ChevronRight strokeWidth={1.25} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
