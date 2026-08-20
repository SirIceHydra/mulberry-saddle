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
  title: "Riding & Training",
  description:
    "Private and semi-private riding lessons, schooling and clinics at Mulberry Saddle, Knoppieslaagte, Centurion — for beginners, returning riders and competition combinations.",
};

const lessons = [
  {
    name: "Private lesson",
    duration: "45 minutes",
    copy: "One rider, one coach, one focus. The fastest way to fix a habit, build confidence or prepare for a specific class.",
  },
  {
    name: "Semi-private",
    duration: "60 minutes",
    copy: "Two riders of a similar level sharing the arena — enough eyes-on to progress, with time to watch and learn between turns.",
  },
  {
    name: "Group lesson",
    duration: "60 minutes",
    copy: "Small groups capped at four. Flatwork, pole work and exercises that work as well on a schoolmaster as on your own horse.",
  },
  {
    name: "Hack out",
    duration: "60–90 minutes",
    copy: "Walk and trot along the boundary tracks and open veld — for riders who are secure at the basics and want the countryside.",
  },
];

const training = [
  {
    title: "Flatwork & schooling",
    copy: "Rhythm, straightness and contact built patiently. Sessions are logged so you can see what changed, week by week.",
  },
  {
    title: "Young horse work",
    copy: "Backing, quiet groundwork and first outings, using the second arena where nothing is rushed or crowded.",
  },
  {
    title: "Pole & grid work",
    copy: "Gymnastic exercises to sharpen footwork, balance and confidence for horse and rider together.",
  },
  {
    title: "Rehab & bring-back",
    copy: "Controlled work programmes for horses returning from time off, coordinated with your vet and physio.",
  },
];

export default function RidingPage() {
  return (
    <>
      <PageHero
        eyebrow="Riding & Training"
        title="Learn the way horses learn — slowly, then all at once."
        intro="Coaching at Mulberry Saddle is unhurried and deliberately small in number. Beginners, nervous returners and competition combinations all ride in the same two arenas, on surfaces that stay consistent through the season."
        image="/images/arena-rider.jpg"
        imageAlt="A rider schooling a horse in the arena among the pines"
      />

      <section id="lessons" className="scroll-mt-28 bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Lessons"
              title="Tuition for every stage of the journey."
              className="lg:max-w-2xl"
            />
            <Reveal>
              <p className="max-w-sm text-sm leading-relaxed text-bark/70">
                Lessons run seven days a week by arrangement, with floodlights
                extending the schedule through the winter evenings.
              </p>
            </Reveal>
          </div>

          <Reveal stagger className="mt-16 grid gap-px bg-plum-900/10 sm:grid-cols-2">
            {lessons.map((lesson) => (
              <div key={lesson.name} className="bg-parchment p-9 lg:p-11">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="font-display text-3xl font-light text-plum-900">{lesson.name}</h3>
                  <span className="eyebrow shrink-0 text-plum-600">{lesson.duration}</span>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-bark/75">{lesson.copy}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <ButtonLink href="/contact?subject=Riding%20lessons" variant="outline">
              Book a lesson
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <section id="training" className="relative isolate scroll-mt-28 overflow-hidden bg-plum-950 py-24 lg:py-32">
        <ParallaxImage
          src="/images/trainer.jpg"
          alt=""
          className="absolute inset-0 -z-10 opacity-30"
          sizes="100vw"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-plum-950/95 via-plum-950/75 to-plum-950" />

        <Container size="wide">
          <SectionHeading
            tone="light"
            eyebrow="Training & schooling"
            title="Programmes written for one horse at a time."
            copy="Whether your horse needs a few weeks of consistent flatwork or a full bring-back after injury, work is planned, recorded and adjusted to what the horse gives you that week."
            align="center"
          />

          <Reveal stagger className="mt-16 grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {training.map((item) => (
              <div key={item.title} className="bg-plum-950/80 p-8 backdrop-blur-xs lg:p-10">
                <span aria-hidden className="block size-2 rotate-45 bg-brass-400" />
                <h3 className="mt-8 font-display text-2xl font-light text-cream">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/65">{item.copy}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="clinics" className="scroll-mt-28 bg-cream py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
            <Reveal className="relative aspect-4/5 w-full">
              <Image
                src="/images/golden-forest.jpg"
                alt="A horse walking out through trees in late afternoon light"
                fill
                sizes="(min-width: 1024px) 46vw, 90vw"
                className="object-cover"
              />
            </Reveal>

            <div>
              <SectionLabel>Clinics & camps</SectionLabel>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-light text-plum-900">
                Visiting coaches, seasonal camps, and days that end at the lapa.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-bark/80">
                <p>
                  Through the year we host clinics with visiting coaches and short
                  holiday camps for younger riders — flatwork mornings, pole work
                  after tea, stable management in the shade when it gets hot.
                </p>
                <p>
                  Riders from other yards are welcome to book in. Numbers are kept
                  low so that everybody rides more than they watch, and there is
                  space to box in and settle before the first session.
                </p>
              </div>
              <Reveal delay={0.1} className="mt-10">
                <ButtonLink href="/contact?subject=Riding%20lessons" variant="outline">
                  Ask about upcoming clinics
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Start riding"
        title="First lesson, first horse, or first time back in years."
        copy="Tell us where you are — never ridden, out of the saddle for a decade, or working towards a season of shows — and we will match you with the right coach, horse and time of day."
        image="/images/arena-grey.jpg"
        primary={{ href: "/contact?subject=Riding%20lessons", label: "Book a lesson" }}
      />
    </>
  );
}
