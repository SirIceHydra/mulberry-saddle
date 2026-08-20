import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden text-center font-sans text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 ease-luxe disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, string> = {
  sm: "px-5 py-3 sm:px-6",
  md: "px-6 py-4 sm:px-8",
};

const variants: Record<Variant, string> = {
  primary: "bg-plum-700 text-cream hover:bg-plum-900",
  outline:
    "border border-plum-700/30 text-plum-800 hover:border-plum-700 hover:bg-plum-700 hover:text-cream",
  light:
    "border border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-plum-900",
  ghost: "text-plum-800 hover:text-plum-600",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps & React.ComponentProps<"button">) {
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...props}>
      <span className="relative">{children}</span>
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps & React.ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, sizes[size], variants[variant], className)} {...props}>
      <span className="relative">{children}</span>
    </Link>
  );
}
