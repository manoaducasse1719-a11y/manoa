import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/layout/JsonLd";
import { MobileBookingBar } from "@/components/layout/MobileBookingBar";
import { site } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Salon de coiffure haut de gamme à ${site.contact.city}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["salon de coiffure", "coiffeur", "balayage", "coloration", "coupe femme", "coupe homme", "soins capillaires", site.contact.city],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/",
    images: [{ url: "/images/salon-interieur.jpg", width: 2000, height: 1334, alt: `Intérieur du salon ${site.name}` }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: { index: site.indexable, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Active les animations d'apparition uniquement lorsque JavaScript est disponible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#contenu"
          className="sr-only z-100 bg-ink px-4 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Aller au contenu
        </a>
        <JsonLd />
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBookingBar />
      </body>
    </html>
  );
}
