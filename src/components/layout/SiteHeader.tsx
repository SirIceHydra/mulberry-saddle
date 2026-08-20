"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navigation, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes, adjusted during render rather than
  // in an effect so there is no flash of the open overlay on the new page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-700 ease-luxe",
          solid
            ? "bg-plum-900/95 shadow-[0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md"
            : "bg-linear-to-b from-plum-950/70 to-transparent",
        )}
      >
        {/* Utility strip */}
        <div
          className={cn(
            "hidden border-b border-cream/10 lg:block",
            solid ? "border-cream/10" : "border-cream/15",
          )}
        >
          <Container size="wide">
            <div className="flex h-9 items-center justify-between text-[0.65rem] tracking-[0.22em] text-cream/60 uppercase">
              <p>
                {site.address.line1} · {site.address.line2}
              </p>
              <div className="flex items-center gap-6">
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline inline-flex items-center gap-2 py-2 transition-colors hover:text-cream"
                >
                  <Mail className="size-3" strokeWidth={1.5} />
                  {site.email}
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline transition-colors hover:text-cream"
                >
                  Facebook
                </a>
              </div>
            </div>
          </Container>
        </div>

        <Container size="wide">
          <div className="flex h-24 items-center justify-between gap-8 lg:h-28">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="relative z-10 flex items-center gap-3"
            >
              <Image
                src="/images/logo-cream.png"
                alt=""
                width={200}
                height={191}
                priority
                className="h-16 w-auto transition-transform duration-700 ease-luxe hover:scale-105 sm:h-18 lg:h-20"
              />
              <span className="sr-only">{site.name}</span>
            </Link>

            {/* Desktop navigation */}
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Main"
            >
              {navigation.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenGroup(item.label)}
                    onMouseLeave={() => setOpenGroup(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative block px-4 py-3 text-[0.7rem] font-medium tracking-[0.22em] text-cream/80 uppercase transition-colors duration-300 hover:text-cream",
                        active && "text-cream",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute inset-x-4 bottom-1.5 h-px origin-left bg-brass-400 transition-transform duration-500 ease-luxe",
                          active || openGroup === item.label
                            ? "scale-x-100"
                            : "scale-x-0",
                        )}
                      />
                    </Link>

                    {item.children && (
                      <div
                        className={cn(
                          "absolute top-full left-0 w-80 origin-top pt-2 transition-all duration-400 ease-luxe",
                          openGroup === item.label
                            ? "pointer-events-auto translate-y-0 opacity-100"
                            : "pointer-events-none -translate-y-2 opacity-0",
                        )}
                      >
                        <ul className="border border-cream/10 bg-plum-900/97 p-2 backdrop-blur-md">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block px-4 py-3 transition-colors duration-300 hover:bg-plum-800"
                              >
                                <span className="block font-display text-lg text-cream">
                                  {child.label}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-cream/55">
                                  {child.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}

              <Link
                href="/contact?subject=Livery%20%26%20stabling"
                className="ml-4 border border-brass-400/60 px-6 py-3 text-[0.7rem] font-medium tracking-[0.22em] text-brass-200 uppercase transition-colors duration-500 ease-luxe hover:bg-brass-400 hover:text-plum-900"
              >
                Enquire
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-10 -mr-2 flex size-11 items-center justify-center text-cream lg:hidden"
            >
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto bg-plum-950 pt-32 pb-16 transition-[opacity,visibility] duration-500 ease-luxe lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <Container>
          <nav aria-label="Mobile">
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {navigation.map((item, i) => (
                <li
                  key={item.label}
                  style={{
                    transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
                  }}
                  className={cn(
                    "transition-all duration-700 ease-luxe",
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0",
                  )}
                >
                  <Link
                    href={item.href}
                    className="block py-5 font-display text-3xl font-light text-cream"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="-mt-2 pb-5">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block py-2 text-sm tracking-wide text-cream/60"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-1 text-sm text-cream/70">
            <a href={`mailto:${site.email}`} className="block py-2">
              {site.email}
            </a>
            <p className="py-2">
              {site.address.line1}, {site.address.line2}
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              className="block py-2"
            >
              Facebook
            </a>
          </div>
        </Container>
      </div>
    </>
  );
}
