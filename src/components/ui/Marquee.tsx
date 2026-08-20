import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const track = [...items, ...items];

  return (
    <div
      className={cn("relative flex overflow-hidden py-6 select-none", className)}
      aria-hidden
    >
      <div className="flex w-max animate-marquee items-center gap-14 pr-14">
        {track.map((item, i) => (
          <span key={i} className="flex items-center gap-14">
            <span className="font-display text-2xl font-light tracking-wide whitespace-nowrap sm:text-3xl">
              {item}
            </span>
            <span className="size-1.5 rotate-45 bg-current opacity-50" />
          </span>
        ))}
      </div>
    </div>
  );
}
