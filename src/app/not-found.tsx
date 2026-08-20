import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-plum-950">
      <Image
        src="/images/barn-doorway.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-950 to-plum-950/50" />

      <Container size="wide" className="relative py-32 text-center">
        <SectionLabel tone="light" className="justify-center">
          Page not found
        </SectionLabel>
        <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] leading-none font-light text-cream">
          404
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream/70">
          That gate leads nowhere. Head back to the yard and we will point you in
          the right direction.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" variant="light">
            Back home
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" className="text-cream/70 hover:text-cream">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
