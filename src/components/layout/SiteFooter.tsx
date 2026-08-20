import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

const columns = [
  {
    title: "The Estate",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Facilities", href: "/about#facilities" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Equestrian",
    links: [
      { label: "Livery & Stabling", href: "/livery" },
      { label: "Riding & Coaching", href: "/riding" },
      { label: "Arena Hire", href: "/events#arena" },
    ],
  },
  {
    title: "Stay & Gather",
    links: [
      { label: "The Homestead", href: "/homestead" },
      { label: "The Grounds", href: "/homestead#grounds" },
      { label: "Events & Venue Hire", href: "/events" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-plum-950 text-cream/70">
      <Container size="wide" className="py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <Image
              src="/images/logo-cream.png"
              alt={site.name}
              width={280}
              height={268}
              className="h-28 w-auto"
            />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug font-light text-cream/90">
              {site.tagline}
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 py-1.5 transition-colors hover:text-cream"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-brass-400" strokeWidth={1.5} />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}, {site.address.country}
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 py-1.5 transition-colors hover:text-cream"
              >
                <Mail className="size-4 shrink-0 text-brass-400" strokeWidth={1.5} />
                {site.email}
              </a>
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 py-1.5 transition-colors hover:text-cream"
              >
                <Phone className="size-4 shrink-0 text-brass-400" strokeWidth={1.5} />
                {site.phone}
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="eyebrow text-brass-400">{column.title}</h3>
                <ul className="mt-5 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="link-underline inline-block py-1.5 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="eyebrow text-brass-400">Yard Hours</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {site.hours.map((entry) => (
                  <li key={entry.days}>
                    <span className="block text-cream/90">{entry.days}</span>
                    <span className="text-cream/55">{entry.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs tracking-wider text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={site.facebook} target="_blank" rel="noreferrer" className="inline-block py-2.5 hover:text-cream/80">
              Facebook
            </a>
            <Link href="/contact" className="inline-block py-2.5 hover:text-cream/80">
              Contact
            </Link>
            <Link href="/gallery" className="inline-block py-2.5 hover:text-cream/80">
              Gallery
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
