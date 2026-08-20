import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-3",
        tone === "dark" ? "text-plum-600" : "text-brass-400",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-8",
          tone === "dark" ? "bg-plum-600/50" : "bg-brass-400/60",
        )}
      />
      {children}
    </span>
  );
}
