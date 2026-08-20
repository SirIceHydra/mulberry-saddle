"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  /** How far the image drifts across the viewport, in percent of its height. */
  strength?: number;
  priority?: boolean;
  sizes?: string;
};

export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  strength = 12,
  priority = false,
  sizes = "100vw",
}: ParallaxImageProps) {
  const wrap = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const target = el.querySelector("img");
      if (!target) return;
      gsap.fromTo(
        target,
        { yPercent: -strength / 2 },
        {
          yPercent: strength / 2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover scale-[1.14]", imageClassName)}
      />
    </div>
  );
}
