import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const images = [
  { src: "/images/blond.jpg", alt: "Blond lumineux et ondulations souples", className: "row-span-2" },
  { src: "/images/chignon.jpg", alt: "Réalisation d'un chignon tressé", className: "" },
  { src: "/images/salon-lumiere.jpg", alt: "Le salon baigné de lumière naturelle", className: "" },
  { src: "/images/boucles.jpg", alt: "Longues boucles dorées", className: "col-span-2 sm:col-span-1" },
  { src: "/images/homme-coupe.jpg", alt: "Coupe homme réalisée au salon", className: "hidden sm:block row-span-2" },
  { src: "/images/afro.jpg", alt: "Cheveux bouclés naturels sublimés", className: "hidden sm:block" },
  { src: "/images/coupe-brushing.jpg", alt: "Brushing réalisé au salon", className: "hidden sm:block" },
];

export function GalleryPreview() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Galerie"
            title="Nos réalisations"
            intro="Un aperçu des coupes, couleurs et coiffages imaginés au salon."
          />
        </Reveal>

        <div className="mt-16 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[16rem]">
          {images.map((img, i) => (
            <Reveal key={img.src} delay={(i % 3) * 90} className={`group relative overflow-hidden bg-beige ${img.className}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1.4s] ease-elegant group-hover:scale-105"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <ButtonLink href="/galerie" variant="outline">
            Voir toute la galerie
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
