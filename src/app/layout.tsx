import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Equestrian Estate, Centurion`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "livery Centurion",
    "horse boarding Gauteng",
    "riding lessons Centurion",
    "equestrian estate South Africa",
    "Knoppieslaagte stables",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Equestrian Estate, Centurion`,
    description: site.description,
    images: [{ url: "/images/hero-stable-aisle.jpg", width: 2400, height: 1600, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/logo-square.png", apple: "/images/logo-square.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-ZA"
      className={`${cormorant.variable} ${jost.variable}`}
      // Browser extensions commonly stamp attributes onto <html> before React
      // hydrates; without this they surface as a hydration mismatch.
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <noscript>
          <style>{`.reveal-init,.reveal-stagger>*{opacity:1!important}.split-word{transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-plum-900 focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
