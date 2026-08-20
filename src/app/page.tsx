import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { site } from "@/lib/site";

const pillars = [
  {
    label: "Livery",
    title: "A yard that runs quietly",
    copy: "Full, part and DIY livery with deep-bedded boxes, individual feeding and daily turnout onto established grazing.",
    href: "/livery",
    image: "/images/stall-grey.jpg",
    alt: "A grey horse looking out over its stable door",
  },
  {
    label: "Riding",
    title: "Coaching without the noise",
    copy: "Private and semi-private lessons on the flat, over poles and out on the tracks — for first-timers and returning riders alike.",
    href: "/riding",
    image: "/images/arena-rider.jpg",
    alt: "A rider schooling a chestnut horse in the sand arena",
  },
  {
    label: "Stay",
    title: "The country homestead",
    copy: "Six bedrooms, two living areas, a dedicated office and a lapa beside the pool — country living with the yard on your doorstep.",
    href: "/homestead",
    image: "/images/farm-house.jpg",
    alt: "The Mulberry Saddle homestead behind a flowering coral tree",
  },
  {
    label: "Events",
    title: "Room to gather",
    copy: "Arena hire for schooling and shows, and the lawns, lapa and orchard for private celebrations under the trees.",
    href: "/events",
    image: "/images/arena-grey.jpg",
    alt: "A grey horse trotting across the arena beneath a wide sky",
  },
];

const dayAtTheYard = [
  {
    time: "05:45",
    title: "Morning feeds",
    copy: "Rugs off, hard feed measured horse by horse, hay nets filled and boxes skipped out before the sun clears the treeline.",
  },
  {
    time: "07:30",
    title: "Turnout",
    copy: "Horses go out in settled groups onto grazing paddocks, checked through the morning by the yard team.",
  },
  {
    time: "10:00",
    title: "Schooling & lessons",
    copy: "Both arenas open up for flatwork, pole work and coaching, with the smaller arena kept free for quiet young-horse work.",
  },
  {
    time: "16:30",
    title: "Evening rounds",
    copy: "In from the paddocks, legs checked, water topped, rugs on. The floodlights carry riding through until dark in winter.",
  },
];

const facilities = [
  "Twelve stables",
  "Two sand arenas",
  "Floodlit schooling",
  "Established paddocks",
  "Tack & feed rooms",
  "Wash bays",
  "Hacking tracks",
  "Secure access",
];

const galleryStrip = [
  { src: "/images/farm-arena.jpg", alt: "The main sand arena bordered by post-and-rail fencing" },
  { src: "/images/chestnut-portrait.jpg", alt: "Portrait of a chestnut horse at the stable door" },
  { src: "/images/farm-orchard.jpg", alt: "Fruit trees in the orchard on the estate" },
  { src: "/images/two-horses.jpg", alt: "Two horses looking out over a stable door" },
  { src: "/images/farm-lapa.jpg", alt: "The thatched lapa on the estate lawns" },
  { src: "/images/mane.jpg", alt: "Close study of a horse's mane in low sun" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── Welcome ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-parchment py-24 lg:py-36">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-24">
            <div>
              <SectionHeading
                eyebrow="Welcome to Mulberry Saddle"
                size="lg"
                title="A private equestrian estate on the Knoppieslaagte plateau."
                copy="Mulberry Saddle is a working yard first and a country retreat second. Twelve stables, two sand arenas and eight hectares of grazing sit inside a mature garden of mulberry, olive and coral trees — close enough to Centurion, Sandton and Pretoria for a weekday lesson, far enough out that the loudest thing you hear is a hoof on sand."
              />
              <Reveal delay={0.15} className="mt-10">
                <div className="flex flex-wrap items-center gap-6">
                  <ButtonLink href="/about" variant="outline">
                    Our Story
                  </ButtonLink>
                  <Link
                    href="/gallery"
                    className="link-underline inline-flex items-center gap-2 py-2 text-sm tracking-[0.16em] text-plum-700 uppercase"
                  >
                    See the estate
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal className="relative">
              <div className="relative aspect-4/5 w-full sm:aspect-3/2 lg:aspect-4/5">
                <ParallaxImage
                  src="/images/chestnut-detail.jpg"
                  alt="A chestnut horse waiting at the stable door"
                  className="absolute inset-0"
                  sizes="(min-width: 1024px) 46vw, 90vw"
                  strength={10}
                />
              </div>
              <div className="absolute -bottom-10 -left-6 hidden w-56 border-8 border-parchment sm:block lg:-left-14 lg:w-72">
                <div className="relative aspect-square">
                  <Image
                    src="/images/farm-orchard.jpg"
                    alt="Citrus and mulberry trees in the estate orchard"
                    fill
                    sizes="18rem"
                    className="object-cover"
                  />
                </div>
              </div>
              <span
                aria-hidden
                className="absolute -top-8 -right-2 hidden font-display text-[10rem] leading-none text-plum-700/8 lg:block"
              >
                M
              </span>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Marquee ─────────────────────────────────────────────────────── */}
      <div className="border-y border-plum-900/10 bg-cream text-plum-700">
        <Marquee items={facilities} />
      </div>

      {/* ── Pillars ─────────────────────────────────────────────────────── */}
      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="Four ways to spend time at Mulberry Saddle."
              className="lg:max-w-xl"
            />
            <Reveal>
              <p className="max-w-sm text-sm leading-relaxed text-bark/70">
                Whether you are moving a horse, learning to ride, looking for a
                country home to rent or planning a gathering under the trees — it
                starts with the same conversation.
              </p>
            </Reveal>
          </div>

          <Reveal stagger className="mt-16 grid gap-px bg-plum-900/10 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <Link
                key={pillar.href}
                href={pillar.href}
                className="group relative flex flex-col bg-parchment p-8 transition-colors duration-700 ease-luxe hover:bg-cream lg:p-10"
              >
                <div className="relative aspect-16/11 overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-plum-950/10 transition-opacity duration-700 group-hover:opacity-0"
                  />
                </div>

                <SectionLabel className="mt-8">{pillar.label}</SectionLabel>
                <h3 className="mt-4 font-display text-3xl font-light text-plum-900 lg:text-4xl">
                  {pillar.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-bark/75">
                  {pillar.copy}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-[0.7rem] tracking-[0.22em] text-plum-700 uppercase">
                  Discover
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ── Arena feature ───────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-plum-950 py-24 lg:py-32">
        <ParallaxImage
          src="/images/horse-field.jpg"
          alt=""
          className="absolute inset-0 -z-10 opacity-35"
          sizes="100vw"
          strength={16}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-plum-950/90 via-plum-950/70 to-plum-950" />

        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="relative aspect-16/11 w-full">
              <Image
                src="/images/farm-arena.jpg"
                alt="The main arena at Mulberry Saddle at first light"
                fill
                sizes="(min-width: 1024px) 46vw, 90vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute -inset-3 -z-10 border border-brass-400/30" />
            </div>

            <div>
              <SectionHeading
                tone="light"
                eyebrow="The Facilities"
                size="lg"
                title="Two arenas, eight hectares, and a routine you can set a watch by."
                copy="The main arena is a full-size sand surface levelled and watered on a schedule; the second is kept quieter for lunging, young horses and first lessons. Beyond the fence line, grazing paddocks roll out under mature trees, with hacking tracks running the boundary."
              />
              <Reveal stagger className="mt-12 grid gap-y-6 sm:grid-cols-2">
                {[
                  ["Surfaces", "Sand arenas, watered and levelled"],
                  ["Stabling", "Twelve airy boxes with individual feeding"],
                  ["Turnout", "Grazing paddocks with post-and-rail fencing"],
                  ["Support", "Tack rooms, feed store and wash bays"],
                ].map(([title, copy]) => (
                  <div key={title} className="border-t border-cream/15 pt-5 pr-6">
                    <h3 className="eyebrow text-brass-400">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/70">{copy}</p>
                  </div>
                ))}
              </Reveal>
              <Reveal delay={0.1} className="mt-12">
                <ButtonLink href="/livery" variant="light">
                  Livery & Stabling
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── A day at the yard ───────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="A day at the yard"
            title="Horses do best when nothing is a surprise."
            copy="Every horse on the property is worked into the same steady rhythm — and every owner gets told, plainly, how their horse is doing."
            align="center"
          />

          <Reveal stagger className="mt-16 grid gap-px bg-plum-900/10 lg:grid-cols-4">
            {dayAtTheYard.map((entry) => (
              <div key={entry.time} className="bg-cream p-8 lg:p-10">
                <span className="font-display text-5xl font-light text-plum-700/35">
                  {entry.time}
                </span>
                <h3 className="mt-6 font-display text-2xl font-light text-plum-900">
                  {entry.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bark/75">{entry.copy}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ── Homestead teaser ────────────────────────────────────────────── */}
      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
            <Reveal className="grid grid-cols-2 gap-4">
              <div className="relative aspect-3/4 sm:aspect-2/3">
                <Image
                  src="/images/farm-lounge-2.jpg"
                  alt="A light-filled living room in the homestead"
                  fill
                  sizes="(min-width: 1024px) 26vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-12 aspect-3/4 sm:aspect-2/3">
                <Image
                  src="/images/farm-pool.jpg"
                  alt="The swimming pool and thatched lapa on the lawn"
                  fill
                  sizes="(min-width: 1024px) 26vw, 45vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="The Homestead"
                size="lg"
                title="Six bedrooms, two living areas and a lapa by the pool."
                copy="The country-style family home on the estate is available to rent: generous bedrooms, flexible living and dining zones, a large dedicated office, a fitted kitchen with scullery and pantry, and a double garage with a workstation. Outside, a big entertainment area opens onto the pool and covered lapa."
              />
              <Reveal delay={0.1} className="mt-10">
                <ButtonLink href="/homestead" variant="outline">
                  View the Homestead
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Gallery strip ───────────────────────────────────────────────── */}
      <section className="overflow-hidden bg-plum-950 py-24 lg:py-32">
        <Container size="wide">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="From the estate"
              title="Mulberry Saddle, in passing."
            />
            <Reveal>
              <Link
                href="/gallery"
                className="link-underline inline-flex items-center gap-2 py-2 text-sm tracking-[0.16em] text-brass-200 uppercase"
              >
                Full gallery
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>
        </Container>

        <Reveal className="mt-14">
          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 sm:px-8 lg:px-12 [scrollbar-width:thin]">
            {galleryStrip.map((item) => (
              <li
                key={item.src}
                className="relative aspect-3/4 w-64 shrink-0 snap-start overflow-hidden sm:w-80"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="20rem"
                  className="object-cover transition-transform duration-1000 ease-luxe hover:scale-105"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBand
        eyebrow={`Enquire · ${site.address.line2}`}
        title="Bring your horse home to Mulberry Saddle."
        copy="Livery spaces are limited and kept that way on purpose. Send us a note about your horse, your riding and what you need from a yard — we will reply with availability, pricing and a time to come out."
        image="/images/mane.jpg"
      />
    </>
  );
}
