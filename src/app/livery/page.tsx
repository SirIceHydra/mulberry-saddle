import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Livery & Stabling",
  description:
    "Full, part and DIY livery at Mulberry Saddle in Knoppieslaagte, Centurion — twelve stables, daily turnout, individual feeding and two sand arenas.",
};

const packages = [
  {
    name: "Full Livery",
    summary: "Everything covered, every day. For owners who ride when they arrive and leave the rest to us.",
    includes: [
      "Stable, deep bedding and daily mucking out",
      "Individual feeding, morning and evening",
      "Daily turnout and bringing in",
      "Rugs changed with the weather",
      "Hay and water managed around the clock",
      "Vet, farrier and physio appointments held",
      "Weekly condition report from the yard team",
    ],
    featured: true,
  },
  {
    name: "Part Livery",
    summary: "We handle the daily essentials; you take on grooming, exercise and the weekend routine.",
    includes: [
      "Stable, bedding and daily mucking out",
      "Morning feed and hay",
      "Daily turnout and bringing in",
      "Rug changes on request",
      "Use of both arenas and hacking tracks",
    ],
    featured: false,
  },
  {
    name: "DIY Livery",
    summary: "Your horse, your routine, our facilities — with the yard team on hand if something comes up.",
    includes: [
      "Stable and secure tack locker",
      "Turnout paddock allocation",
      "Use of both arenas and wash bays",
      "Feed and hay storage",
      "Emergency cover by the yard team",
    ],
    featured: false,
  },
];

const included = [
  ["Arenas", "Unlimited use of both sand arenas, including floodlit evening schooling."],
  ["Turnout", "Daily grazing in settled groups on post-and-rail paddocks."],
  ["Storage", "Secure tack and rug storage, plus space in the feed room."],
  ["Access", "Yard access seven days a week, with controlled entry to the property."],
];

export default function LiveryPage() {
  return (
    <>
      <PageHero
        eyebrow="Livery & Stabling"
        title="Twelve stables. No waiting list politics."
        intro="We keep the yard small so every horse gets the attention it would get at home. When a box is free, it is offered honestly — with pricing, routine and expectations set out before you move in."
        image="/images/stalls-brick.jpg"
        imageAlt="A shaded aisle running past a row of stables"
      />

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <SectionHeading
              eyebrow="The yard"
              size="lg"
              title="Built around turnout, not around the office."
              copy="Horses at Mulberry Saddle go out every day the ground allows. Boxes are airy and bedded deep, feeds are made up individually and written on the board, and the same grooms handle the same horses so that nothing gets missed."
            />
            <Reveal stagger className="grid gap-y-6 sm:grid-cols-2 lg:pt-20">
              {included.map(([title, copy]) => (
                <div key={title} className="border-t border-plum-900/15 pt-5 pr-6">
                  <h3 className="eyebrow text-plum-600">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bark/75">{copy}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="packages" className="scroll-mt-28 bg-cream py-24 lg:py-32">
        <Container size="wide">
          <SectionHeading
            eyebrow="Packages"
            title="Three levels of care. One standard of yard."
            copy="Rates depend on the box, the season and how much your horse needs from us — so we quote per horse rather than publishing a number that never fits. Ask and we will send the current schedule the same week."
            align="center"
          />

          <Reveal stagger className="mt-16 grid gap-px bg-plum-900/10 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={
                  pkg.featured
                    ? "relative bg-plum-900 p-9 text-cream lg:p-11"
                    : "relative bg-cream p-9 lg:p-11"
                }
              >
                {pkg.featured && (
                  <span className="eyebrow absolute top-9 right-9 text-brass-400">
                    Most chosen
                  </span>
                )}
                <h3
                  className={
                    pkg.featured
                      ? "font-display text-3xl font-light text-cream lg:text-4xl"
                      : "font-display text-3xl font-light text-plum-900 lg:text-4xl"
                  }
                >
                  {pkg.name}
                </h3>
                <p
                  className={
                    pkg.featured
                      ? "mt-4 text-sm leading-relaxed text-cream/70"
                      : "mt-4 text-sm leading-relaxed text-bark/75"
                  }
                >
                  {pkg.summary}
                </p>

                <ul className="mt-8 space-y-3">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed">
                      <Check
                        className={
                          pkg.featured
                            ? "mt-0.5 size-4 shrink-0 text-brass-400"
                            : "mt-0.5 size-4 shrink-0 text-plum-600"
                        }
                        strokeWidth={1.5}
                      />
                      <span className={pkg.featured ? "text-cream/85" : "text-bark/80"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <ButtonLink
                    href={`/contact?subject=Livery%20%26%20stabling&message=${encodeURIComponent(
                      `I would like to enquire about ${pkg.name}.`,
                    )}`}
                    variant={pkg.featured ? "light" : "outline"}
                    size="sm"
                  >
                    Request pricing
                  </ButtonLink>
                </div>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="stabling" className="relative isolate scroll-mt-28 overflow-hidden bg-plum-950 py-24 lg:py-32">
        <ParallaxImage
          src="/images/stall-grey.jpg"
          alt=""
          className="absolute inset-0 -z-10 opacity-30"
          sizes="100vw"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-plum-950 via-plum-950/80 to-plum-950/40" />

        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                tone="light"
                eyebrow="Stabling & turnout"
                size="lg"
                title="Deep beds, individual feeds, and a paddock waiting each morning."
                copy="Boxes are checked through the day, not just at feed times. Turnout groups are put together slowly, so new arrivals settle in with the right company rather than being thrown into the middle of a herd."
              />
              <Reveal delay={0.1} className="mt-10">
                <ButtonLink href="/contact?subject=Livery%20%26%20stabling" variant="light">
                  Check availability
                </ButtonLink>
              </Reveal>
            </div>

            <Reveal className="grid grid-cols-2 gap-4">
              {[
                { src: "/images/white-portrait.jpg", alt: "Portrait of a grey horse at rest" },
                { src: "/images/two-horses.jpg", alt: "Two horses side by side at the stable door" },
                { src: "/images/chestnut-detail.jpg", alt: "Close detail of a chestnut horse's coat" },
                { src: "/images/stable-life.jpg", alt: "Evening rounds along the stable block" },
              ].map((image, i) => (
                <div
                  key={image.src}
                  className={i % 2 === 1 ? "relative mt-10 aspect-3/4" : "relative aspect-3/4"}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <SectionLabel>Moving in</SectionLabel>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-light text-plum-900">
                How a horse arrives here.
              </h2>
              <ol className="mt-10 space-y-8">
                {[
                  ["Talk it through", "Tell us about your horse — age, workload, temperament, any history we should know."],
                  ["Come and look", "Walk the yard, see the boxes and paddocks, meet the team and watch a feed round."],
                  ["Settle in", "Quiet first days in a box near familiar neighbours, short turnout, then into the routine."],
                  ["Stay in the loop", "Regular updates on condition and work, and a direct line when something changes."],
                ].map(([title, copy], i) => (
                  <li key={title} className="flex gap-6">
                    <span className="font-display text-3xl leading-none font-light text-plum-700/40">
                      0{i + 1}
                    </span>
                    <div className="border-t border-plum-900/15 pt-1">
                      <h3 className="font-display text-2xl font-light text-plum-900">{title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-bark/75">{copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <Reveal className="relative aspect-4/5 w-full">
              <Image
                src="/images/stable-life.jpg"
                alt="Evening rounds along the stable block"
                fill
                sizes="(min-width: 1024px) 46vw, 90vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute -inset-3 -z-10 border border-plum-700/20" />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Livery enquiries"
        title="Ask about the next available box."
        copy="Send through your horse's details and what you are looking for. We will reply with current availability, the rate for the care level you need, and a time to come and see the yard."
        image="/images/horse-fence.jpg"
        primary={{ href: "/contact?subject=Livery%20%26%20stabling", label: "Enquire about livery" }}
      />
    </>
  );
}
