"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const stats = [
  { value: "12", label: "Stables & foaling boxes" },
  { value: "2", label: "Sand arenas, one floodlit" },
  { value: "8ha", label: "Grazing & turnout paddocks" },
  { value: "25min", label: "From Sandton & Pretoria" },
];

export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-hero-media]", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -8,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-plum-950 pb-10"
    >
      <div data-hero-media className="absolute inset-0 -z-10 scale-110">
        <Image
          src="/images/hero-stable-aisle.jpg"
          alt="Golden light spilling down the aisle of the Mulberry Saddle stable block"
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-plum-950 via-plum-950/60 to-plum-950/40"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-radial-[at_50%_120%] from-plum-800/40 to-transparent to-70%"
        />
      </div>

      <Container size="wide" data-hero-content className="relative pt-44 lg:pt-48">
        <p
          className="eyebrow animate-fade-up text-brass-400"
          style={{ animationDelay: "0.25s" }}
        >
          Knoppieslaagte · Centurion
        </p>

        <SplitHeading
          as="h1"
          immediate
          delay={0.35}
          text="Where equestrian passion meets countryside living."
          className="mt-8 max-w-5xl font-display text-[clamp(2.9rem,7.6vw,6.75rem)] leading-[0.95] font-light text-cream"
        />

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p
            className="max-w-xl animate-fade-up text-base leading-relaxed text-cream/75 sm:text-lg"
            style={{ animationDelay: "0.9s" }}
          >
            Stables, arenas and established paddocks set among mulberry and olive
            trees — with a six-bedroom country homestead at the heart of it all.
            A quiet, well-run yard twenty-five minutes from the city.
          </p>

          <div
            className="flex animate-fade-up flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ animationDelay: "1.05s" }}
          >
            <ButtonLink href="/livery" variant="primary" className="w-full sm:w-auto">
              Explore Livery
            </ButtonLink>
            <ButtonLink href="/contact" variant="light" className="w-full sm:w-auto">
              Book a Visit
            </ButtonLink>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px border-t border-cream/15 bg-cream/10 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-fade-up bg-plum-950/40 px-5 py-6 backdrop-blur-xs"
              style={{ animationDelay: `${1.15 + i * 0.1}s` }}
            >
              <dt className="font-display text-4xl font-light text-brass-200">{stat.value}</dt>
              <dd className="mt-1 text-[0.7rem] tracking-[0.18em] text-cream/60 uppercase">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
        <span className="flex items-center gap-3 text-[0.65rem] tracking-[0.3em] text-cream/50 uppercase">
          <ArrowDown className="size-3.5 animate-bounce" strokeWidth={1.5} />
          Scroll
        </span>
      </div>
    </section>
  );
}
