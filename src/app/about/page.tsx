import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Mulberry Saddle is a private equestrian estate in Knoppieslaagte, Centurion — twelve stables, two arenas, established grazing and a six-bedroom country homestead.",
};

const values = [
  {
    title: "Horse first",
    copy: "Every decision on the yard — feeding, turnout, workload, rest — starts with what the horse in front of us needs, not what is convenient.",
  },
  {
    title: "Quiet and consistent",
    copy: "Small numbers, settled routine, familiar hands. Horses that know what happens next are calmer to ride and easier to keep sound.",
  },
  {
    title: "Open about everything",
    copy: "You will always know what your horse ate, how it worked and what we noticed. No surprises on the invoice or in the box.",
  },
  {
    title: "Part of the countryside",
    copy: "Mature trees, an old orchard and open veld are the reason people stay. We look after them the way we look after the horses.",
  },
];

const facilities = [
  { title: "Twelve stables", copy: "Airy boxes with individual feeding, deep bedding and daily skipping out." },
  { title: "Main sand arena", copy: "Full-size schooling surface, levelled and watered, floodlit for winter evenings." },
  { title: "Second arena", copy: "Kept quieter for lunging, young horses, poles and first lessons." },
  { title: "Grazing paddocks", copy: "Post-and-rail turnout across roughly eight hectares of established grazing." },
  { title: "Tack & feed rooms", copy: "Secure, dry storage with space for rugs, feed and each owner's kit." },
  { title: "Wash bays", copy: "Hard standing with water for washing off, clipping and farrier visits." },
  { title: "Hacking tracks", copy: "Boundary tracks and open veld for walking out and building fitness." },
  { title: "Secure access", copy: "Controlled entrance to the property with the yard in sight of the homestead." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Estate"
        title="A working yard inside a country garden."
        intro="Mulberry Saddle sits on the Knoppieslaagte plateau between Centurion and Sandton — old trees, open veld, and a stable block built around the way horses actually live."
        image="/images/barn-doorway.jpg"
        imageAlt="A horse framed in the doorway of a darkened barn"
      />

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-24">
            <SectionHeading
              eyebrow="Our story"
              size="lg"
              title="Named for the trees that were already here."
              copy="The mulberries came first — a line of them along the old orchard, still fruiting every summer. The saddle came after: stables, arenas and paddocks laid out across the property so that horses could be turned out, worked and settled without ever being marched from one end of the farm to the other."
            />
            <Reveal className="space-y-6 text-base leading-relaxed text-bark/80 lg:pt-24">
              <p>
                What we run today is deliberately small. Twelve stables means every
                horse is known by name, by habit and by quirk — the one that bolts
                its feed, the one that needs an extra rug at 4am in July, the one
                that only settles when its neighbour comes in first.
              </p>
              <p>
                Around the yard, the estate keeps its own rhythm. The orchard is
                picked, the lawns run down to a thatched lapa and a pool, and the
                six-bedroom homestead sits at the centre of it — a country house
                available to rent, with the arenas a short walk from the kitchen
                door.
              </p>
              <p>
                We are twenty-five minutes from Sandton and Pretoria, which means
                you can school before work and still be at a desk by nine. Most
                people who visit end up staying longer than they planned.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-plum-950 py-24 lg:py-32">
        <ParallaxImage
          src="/images/horse-trot.jpg"
          alt=""
          className="absolute inset-0 -z-10 opacity-30"
          sizes="100vw"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-plum-950/70" />
        <Container size="wide">
          <SectionHeading
            tone="light"
            eyebrow="How we work"
            title="Four things we do not compromise on."
            align="center"
          />
          <Reveal stagger className="mt-16 grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="bg-plum-950/80 p-8 backdrop-blur-xs lg:p-10">
                <span aria-hidden className="block size-2 rotate-45 bg-brass-400" />
                <h3 className="mt-8 font-display text-2xl font-light text-cream">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/65">{value.copy}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="facilities" className="scroll-mt-28 bg-cream py-24 lg:py-32">
        <Container size="wide">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Facilities"
              title="Everything a horse needs, within a few hundred metres."
              className="lg:max-w-2xl"
            />
          </div>

          <Reveal stagger className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility) => (
              <div key={facility.title} className="border-t border-plum-900/15 pt-6">
                <h3 className="font-display text-2xl font-light text-plum-900">{facility.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bark/75">{facility.copy}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-20 grid gap-4 sm:grid-cols-3">
            {[
              { src: "/images/farm-arena.jpg", alt: "The main arena and surrounding paddocks" },
              { src: "/images/stalls-brick.jpg", alt: "A row of stables along a shaded aisle" },
              { src: "/images/farm-lapa.jpg", alt: "The thatched lapa beside the lawns" },
            ].map((image) => (
              <div key={image.src} className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 30vw, 90vw"
                  className="object-cover transition-transform duration-1000 ease-luxe hover:scale-105"
                />
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal className="relative aspect-4/5 w-full">
              <Image
                src="/images/groom-horse.jpg"
                alt="A groom checking a horse over in its stable"
                fill
                sizes="(min-width: 1024px) 44vw, 90vw"
                className="object-cover"
              />
            </Reveal>
            <div>
              <SectionLabel>The yard team</SectionLabel>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-light text-plum-900">
                Hands on the horses, every day.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-bark/80">
                <p>
                  The yard is staffed from before first feed to after evening
                  rounds. Grooms work with the same string of horses so changes in
                  condition, appetite or behaviour get noticed early rather than at
                  the weekend.
                </p>
                <p>
                  We work alongside your own vet, farrier, dentist and physio, and
                  can hold horses for appointments if you cannot get out. If you
                  would rather use ours, we are happy to introduce you.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand image="/images/white-portrait.jpg" />
    </>
  );
}
