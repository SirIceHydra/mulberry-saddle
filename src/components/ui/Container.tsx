import { cn } from "@/lib/utils";

export function Container({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "wide" | "narrow" }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-12",
        size === "default" && "max-w-7xl",
        size === "wide" && "max-w-[110rem]",
        size === "narrow" && "max-w-3xl",
        className,
      )}
      {...props}
    />
  );
}
