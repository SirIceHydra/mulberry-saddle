import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/lib/site";

export function CtaBand({
  eyebrow = "Visit Mulberry Saddle",
  title = "Come and walk the yard.",
  copy = "Viewings are by appointment so you have the yard, the arenas and the horses to yourself. Tell us what you are looking for and we will put a morning aside.",
  image = "/images/golden-forest.jpg",
  primary = { href: "/contact", label: "Arrange a Visit" },
  secondary = { href: `mailto:${site.email}`, label: site.email },
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
  image?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-plum-950 py-24 lg:py-32">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-plum-950 via-plum-950/85 to-plum-950/40" />

      <Container size="wide" className="relative">
        <div className="max-w-2xl">
          <SectionLabel tone="light">{eyebrow}</SectionLabel>
          <SplitHeading
            text={title}
            className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.03] font-light text-cream"
          />
          <p className="mt-6 text-base leading-relaxed text-cream/70 sm:text-lg">{copy}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href={primary.href} variant="primary" className="bg-brass-500 text-plum-950 hover:bg-brass-200">
              {primary.label}
            </ButtonLink>
            <a
              href={secondary.href}
              className="link-underline py-2 text-sm tracking-[0.14em] text-cream/70 uppercase transition-colors hover:text-cream"
            >
              {secondary.label}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
