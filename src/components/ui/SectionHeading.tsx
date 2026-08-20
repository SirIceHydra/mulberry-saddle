import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  size?: "md" | "lg";
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  tone = "dark",
  align = "left",
  className,
  size = "md",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <SectionLabel tone={tone} className={cn(align === "center" && "justify-center")}>
          {eyebrow}
        </SectionLabel>
      )}
      <SplitHeading
        text={title}
        className={cn(
          "mt-5 font-display leading-[1.02] font-light",
          size === "lg"
            ? "text-[clamp(2.4rem,5.4vw,4.5rem)]"
            : "text-[clamp(2rem,4.2vw,3.5rem)]",
          tone === "dark" ? "text-plum-900" : "text-cream",
        )}
      />
      {copy && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "mt-6 text-base leading-relaxed sm:text-lg",
              tone === "dark" ? "text-bark/80" : "text-cream/70",
            )}
          >
            {copy}
          </p>
        </Reveal>
      )}
    </div>
  );
}
