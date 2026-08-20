import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon } from "@/components/ui/FacebookIcon";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mulberry Saddle in Knoppieslaagte, Centurion — livery enquiries, riding lessons, homestead rental and venue hire.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with a conversation."
        intro="Every enquiry is answered by someone who works on the yard. Tell us what you need and we will be straight with you about whether we are the right fit."
        image="/images/stall-grey.jpg"
        imageAlt="A grey horse looking out over its stable door"
      />

      <section className="bg-parchment py-24 lg:py-32">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
            <div>
              <SectionHeading
                eyebrow="Send an enquiry"
                title="Tell us about you and your horse."
                className="max-w-xl"
              />
              <div className="mt-12">
                <Suspense
                  fallback={
                    <div className="h-96 animate-pulse bg-plum-900/5" aria-hidden />
                  }
                >
                  <EnquiryForm />
                </Suspense>
              </div>
            </div>

            <Reveal className="lg:pt-24">
              <div className="border-t border-plum-900/15 pt-8">
                <h2 className="eyebrow text-plum-600">Find us</h2>
                <ul className="mt-6 space-y-6 text-base text-bark/85">
                  <li>
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start gap-4 py-1"
                    >
                      <MapPin className="mt-1 size-5 shrink-0 text-plum-600" strokeWidth={1.4} />
                      <span className="link-underline">
                        {site.address.line1}
                        <br />
                        {site.address.line2}
                        <br />
                        {site.address.country}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${site.email}`} className="group flex items-center gap-4 py-1">
                      <Mail className="size-5 shrink-0 text-plum-600" strokeWidth={1.4} />
                      <span className="link-underline">{site.email}</span>
                    </a>
                  </li>
                  <li>
                    <a href={site.phoneHref} className="group flex items-center gap-4 py-1">
                      <Phone className="size-5 shrink-0 text-plum-600" strokeWidth={1.4} />
                      <span className="link-underline">{site.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-4 py-1"
                    >
                      <FacebookIcon className="size-5 shrink-0 text-plum-600" />
                      <span className="link-underline">Mulberry Saddle on Facebook</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-12 border-t border-plum-900/15 pt-8">
                <h2 className="eyebrow text-plum-600">Yard hours</h2>
                <ul className="mt-6 space-y-4 text-sm">
                  {site.hours.map((entry) => (
                    <li key={entry.days} className="flex justify-between gap-6 border-b border-plum-900/10 pb-3">
                      <span className="text-plum-900">{entry.days}</span>
                      <span className="text-bark/65">{entry.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-bark/70">
                  Viewings are by appointment so the yard is calm and someone is free
                  to walk you around properly.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream pb-24 lg:pb-32">
        <Container size="wide">
          <Reveal className="relative aspect-16/9 w-full overflow-hidden border border-plum-900/10 bg-plum-900 sm:aspect-21/9">
            <iframe
              title="Map showing Knoppieslaagte, Centurion"
              src="https://www.openstreetmap.org/export/embed.html?bbox=27.98%2C-25.96%2C28.15%2C-25.85&layer=mapnik&marker=-25.905%2C28.065"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full grayscale-[35%]"
            />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute right-4 bottom-4 bg-plum-900 px-6 py-3 text-[0.7rem] tracking-[0.22em] text-cream uppercase transition-colors duration-500 ease-luxe hover:bg-plum-700 sm:right-6 sm:bottom-6"
            >
              Open in Google Maps
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
