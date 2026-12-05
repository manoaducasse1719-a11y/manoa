import type { Metadata } from "next";
import { gallery } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { BookingBanner } from "@/components/sections/BookingBanner";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Coupes, colorations, balayages et coiffages : découvrez en images les réalisations et l'univers de Maison Élégance.",
  alternates: { canonical: "/galerie" },
};

export default function GaleriePage() {
  return (
    <>
      <PageHero
        eyebrow="Galerie"
        title="Notre univers en images"
        intro="Coupes, couleurs, coiffages et instants du salon : une sélection de nos inspirations."
        image="/images/boucles.jpg"
        imageAlt="Longues boucles dorées et volumineuses"
      />
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <GalleryGrid images={gallery} />
        </div>
      </section>
      <BookingBanner title="Votre prochaine transformation commence ici" />
    </>
  );
}
