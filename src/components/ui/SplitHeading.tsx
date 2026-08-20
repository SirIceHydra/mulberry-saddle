"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type SplitHeadingProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** Play immediately (hero) rather than waiting for the section to scroll in. */
  immediate?: boolean;
  delay?: number;
};

/**
 * Word-by-word masked reveal. The split happens in markup (not at runtime), so
 * the full sentence is always present for screen readers and crawlers.
 */
export function SplitHeading({
  text,
  className,
  as: Tag = "h2",
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (immediate) {
      const id = window.setTimeout(() => setReady(true), 80);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn(ready && "split-ready", className)}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="split-mask">
            <span
              className="split-word"
              style={{ transitionDelay: `${delay + i * 0.055}s` }}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
