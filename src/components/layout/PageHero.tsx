import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  align?: "left" | "center";
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  align = "left",
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate flex min-h-[62vh] items-end overflow-hidden bg-plum-950 pt-44 pb-16 lg:min-h-[74vh] lg:pt-52 lg:pb-24", className)}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="animate-ken-burns object-cover opacity-70"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-plum-950 via-plum-950/55 to-plum-950/35"
      />

      <Container size="wide" className="relative">
        <div className={cn("max-w-3xl", align === "center" && "mx-auto max-w-4xl text-center")}>
          <SectionLabel tone="light" className={cn(align === "center" && "justify-center")}>
            {eyebrow}
          </SectionLabel>
          <SplitHeading
            as="h1"
            immediate
            text={title}
            delay={0.15}
            className="mt-6 font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] font-light text-cream"
          />
          {intro && (
            <p
              className={cn(
                "mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-cream/75 sm:text-lg",
                align === "center" && "mx-auto",
              )}
              style={{ animationDelay: "0.6s" }}
            >
              {intro}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
