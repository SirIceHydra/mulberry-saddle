import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Events & Venue Hire",
  description:
    "Arena hire, training days and private celebrations at Mulberry Saddle — lawns, a thatched lapa and two sand arenas in Knoppieslaagte, Centurion.",
};

const spaces = [
  {
    name: "The Main Arena",
    detail: "Full-size sand surface · floodlit",
    copy: "Hired by the session or the day for schooling, in-house shows, clinics and training days. Levelled and watered before every booking.",
    image: "/images/arena-grey.jpg",
    alt: "A grey horse trotting across the main arena",
  },
  {
    name: "The Lapa & Lawns",
    detail: "Covered thatch · pool terrace",
    copy: "A shaded thatched lapa opening onto lawn and pool — long tables, braai, and enough room for a marquee if the guest list grows.",
    image: "/images/farm-lapa.jpg",
    alt: "The thatched lapa beside the estate lawns",
  },
  {
    name: "The Orchard",
    detail: "Mulberry, citrus & olive",
    copy: "Old fruit trees and dappled light — the quiet corner of the estate for ceremonies, photography and slow afternoons.",
    image: "/images/farm-orchard.jpg",
    alt: "Rows of fruit trees in the estate orchard",
  },
];

const occasions = [
  ["Equestrian", "Clinics, training days, in-house shows and schooling sessions for outside riders."],
  ["Celebrations", "Birthdays, anniversaries and family gatherings under the trees or in the lapa."],
  ["Weddings", "Intimate country ceremonies in the orchard with reception on the lawns."],
  ["Corporate", "Off-sites, team days and photoshoots with the arenas and paddocks as backdrop."],
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Venue Hire"
        title="Space to gather, under old trees."
        intro="The estate opens for a limited number of private events each year — equestrian days in the arenas, and celebrations on the lawns, in the lapa and out among the fruit trees."
        image="/images/golden-forest.jpg"
        imageAlt="A horse walking out among old trees in late afternoon light"
      />

      <section id="venue" className="scroll-mt-28 bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="The spaces"
            size="lg"
            title="Three settings, one quiet property."
            copy="Because the estate is a working yard, we take a small number of bookings and plan them around the horses. That is also why events here feel private rather than processed."
          />

          <Reveal stagger className="mt-16 space-y-px bg-plum-900/10">
            {spaces.map((space, i) => (
              <article
                key={space.name}
                className="grid items-center gap-8 bg-parchment py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-14"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-16/10 overflow-hidden">
                    <Image
                      src={space.image}
                      alt={space.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 90vw"
                      className="object-cover transition-transform duration-1000 ease-luxe hover:scale-105"
                    />
                  </div>
                </div>
                <div>
                  <SectionLabel>{space.detail}</SectionLabel>
                  <h3 className="mt-4 font-display text-4xl font-light text-plum-900 lg:text-5xl">
                    {space.name}
                  </h3>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-bark/80">
                    {space.copy}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="arena" className="relative isolate scroll-mt-28 overflow-hidden bg-plum-950 py-24 lg:py-32">
        <ParallaxImage
          src="/images/farm-arena.jpg"
          alt=""
          className="absolute inset-0 -z-10 opacity-30"
          sizes="100vw"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-plum-950 via-plum-950/85 to-plum-950/45" />

        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              tone="light"
              eyebrow="Arena hire"
              size="lg"
              title="Book the arena by the session or the day."
              copy="Outside riders are welcome to box in and school, and coaches are welcome to bring clients. Floodlights extend sessions through the winter, and there is hard standing for boxes plus water and shade for waiting horses."
            />
            <Reveal stagger className="grid gap-y-6 sm:grid-cols-2 lg:pt-20">
              {[
                ["Surface", "Sand, levelled and watered before each booking."],
                ["Lighting", "Floodlit for evening sessions year-round."],
                ["Parking", "Hard standing for horseboxes and trailers."],
                ["Facilities", "Water, wash bay access, shade and seating."],
              ].map(([title, copy]) => (
                <div key={title} className="border-t border-cream/15 pt-5 pr-6">
                  <h3 className="eyebrow text-brass-400">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">{copy}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="Occasions"
            title="What the estate is good at."
            align="center"
          />
          <Reveal stagger className="mt-16 grid gap-px bg-plum-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map(([title, copy]) => (
              <div key={title} className="bg-cream p-8 lg:p-10">
                <h3 className="font-display text-2xl font-light text-plum-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bark/75">{copy}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-14 flex justify-center">
            <ButtonLink href="/contact?subject=Events%20%26%20venue%20hire" variant="outline">
              Check available dates
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        eyebrow="Plan an event"
        title="Tell us what you have in mind."
        copy="Send through your date, rough numbers and the kind of day you are imagining. We will confirm whether the estate is free and what it would take to host you well."
        image="/images/horse-field.jpg"
        primary={{ href: "/contact?subject=Events%20%26%20venue%20hire", label: "Enquire about hire" }}
      />
    </>
  );
}
