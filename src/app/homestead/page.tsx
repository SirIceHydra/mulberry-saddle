import type { Metadata } from "next";
import Image from "next/image";
import { BedDouble, Briefcase, Car, ChefHat, Sofa, Waves } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Homestead",
  description:
    "A six-bedroom country-style family home to rent at Mulberry Saddle, Knoppieslaagte, Centurion — two living areas, dedicated office, scullery, pool and covered lapa.",
};

const rooms = [
  {
    icon: BedDouble,
    title: "Six spacious bedrooms",
    copy: "Generous room for family and guests, with wooden floors, deep window seats of light and space for a proper wardrobe.",
  },
  {
    icon: Sofa,
    title: "Two lounge & dining areas",
    copy: "Flexible living zones that work for everyday relaxation at one end and formal entertaining at the other.",
  },
  {
    icon: Briefcase,
    title: "Large dedicated office",
    copy: "A private, quiet workspace built for remote work or running the household — separate from the living areas.",
  },
  {
    icon: ChefHat,
    title: "Equipped kitchen",
    copy: "Fitted with an integrated stove and oven, an open pantry and a separate scullery to keep the mess out of sight.",
  },
  {
    icon: Car,
    title: "Double garage & workstation",
    copy: "Secure parking for two vehicles with a built-in workshop bench and room for projects, tack or tools.",
  },
  {
    icon: Waves,
    title: "Pool & covered lapa",
    copy: "An expansive outdoor entertainment area with a large swimming pool and a thatched lapa for long lunches.",
  },
];

const gallery = [
  { src: "/images/farm-house.jpg", alt: "The homestead behind a flowering coral tree", span: "sm:col-span-2 sm:row-span-2" },
  { src: "/images/farm-lounge-2.jpg", alt: "A light-filled living room with tiled floors" },
  { src: "/images/farm-bed-1.jpg", alt: "A bedroom with wooden floors and corner windows" },
  { src: "/images/farm-bath-2.jpg", alt: "A family bathroom with a corner bath" },
  { src: "/images/farm-lounge-1.jpg", alt: "A second reception room with wooden floors" },
  { src: "/images/farm-bed-2.jpg", alt: "A bedroom with a feature wall and ceiling fan" },
  { src: "/images/farm-closet.jpg", alt: "A fitted walk-in dressing room" },
  { src: "/images/farm-bath-1.jpg", alt: "A bathroom with a corner tub and mosaic detailing" },
  { src: "/images/farm-garage.jpg", alt: "The double garage with workstation space" },
];

const grounds = [
  { src: "/images/farm-pool.jpg", alt: "The swimming pool with the lapa beyond" },
  { src: "/images/farm-lapa.jpg", alt: "The thatched lapa on the lawn" },
  { src: "/images/farm-orchard.jpg", alt: "The orchard with citrus and mulberry trees" },
];

export default function HomesteadPage() {
  return (
    <>
      <PageHero
        eyebrow="Stay · Country Living"
        title="A six-bedroom country home, with the yard on the doorstep."
        intro="Mulberry Saddle offers an ideal country living for rental — designed with space, comfort and functionality in mind, and set inside the working estate rather than fenced away from it."
        image="/images/farm-house.jpg"
        imageAlt="The Mulberry Saddle homestead seen across the driveway"
      />

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <SectionHeading
              eyebrow="The house"
              size="lg"
              title="Room to spread out, inside and out."
              copy="The homestead is a proper country house: wide passages, generous rooms, wooden and tiled floors, and doors that open onto lawn rather than pavement. It suits a family that wants space, a household that works from home, or anyone who would rather look at horses than neighbours."
            />
            <Reveal className="space-y-6 text-base leading-relaxed text-bark/80 lg:pt-20">
              <p>
                Available to rent as a whole, the house sits a short walk from the
                stables and arenas — near enough that you can check a horse before
                breakfast, far enough that the yard routine never arrives in your
                kitchen.
              </p>
              <p>
                Enquiries are handled directly by the estate. Tell us when you are
                looking to move and how long you need, and we will send terms and
                arrange a walk-through.
              </p>
              <ButtonLink href="/contact?subject=Homestead%20rental" variant="outline">
                Enquire about the house
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="What's included"
            title="Six bedrooms, two living zones, and a scullery that earns its keep."
            align="center"
          />

          <Reveal stagger className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <div key={room.title} className="border-t border-plum-900/15 pt-6">
                <room.icon className="size-6 text-plum-600" strokeWidth={1.25} />
                <h3 className="mt-5 font-display text-2xl font-light text-plum-900">{room.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bark/75">{room.copy}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <SectionHeading eyebrow="Inside" title="Through the house." />
          <Reveal className="mt-14 grid auto-rows-[13rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] sm:grid-cols-4">
            {gallery.map((image) => (
              <div
                key={image.src}
                className={`relative overflow-hidden ${image.span ?? ""}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-luxe hover:scale-105"
                />
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="grounds" className="scroll-mt-28 bg-plum-950 py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
            <div>
              <SectionLabel tone="light">The grounds</SectionLabel>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-light text-cream">
                Pool, lapa, orchard, and a lawn that runs to the paddock fence.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-cream/70">
                <p>
                  The outdoor entertainment area is the part of the property people
                  remember: a large swimming pool, a covered thatched lapa with a
                  built-in braai, and old trees throwing shade across the grass by
                  mid-afternoon.
                </p>
                <p>
                  Beyond it, the orchard still fruits — mulberries, citrus and olives
                  — and the paddocks start where the garden ends.
                </p>
              </div>
              <Reveal delay={0.1} className="mt-10">
                <ButtonLink href={`mailto:${site.email}`} variant="light">
                  {site.email}
                </ButtonLink>
              </Reveal>
            </div>

            <Reveal stagger className="grid grid-cols-3 gap-4">
              {grounds.map((image, i) => (
                <div
                  key={image.src}
                  className={i === 1 ? "relative mt-10 aspect-2/3" : "relative aspect-2/3"}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 18vw, 30vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Homestead rental"
        title="Enquire about the country house."
        copy="Message the page or email us directly and we will come back with availability, terms and a time to walk the house and grounds."
        image="/images/farm-lapa.jpg"
        primary={{ href: "/contact?subject=Homestead%20rental", label: "Enquire now" }}
      />
    </>
  );
}
