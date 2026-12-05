import type { Metadata } from "next";
import Image from "next/image";
import { serviceCategories } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookingButton } from "@/components/ui/Button";
import { BookingBanner } from "@/components/sections/BookingBanner";

export const metadata: Metadata = {
  title: "Prestations & tarifs",
  description:
    "Coupes femme et homme, colorations, balayages et soins capillaires : découvrez les prestations, durées et tarifs indicatifs de Maison Élégance.",
  alternates: { canonical: "/prestations" },
};

export default function PrestationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Prestations & tarifs"
        title="Un savoir-faire sur mesure"
        intro="Chaque prestation débute par un diagnostic personnalisé. Les tarifs sont indicatifs et ajustés selon la longueur et la nature de vos cheveux."
        image="/images/coupe-sechage.jpg"
        imageAlt="Coiffeuse mettant en forme une coupe au séchoir"
      />

      {/* Sommaire des catégories */}
      <nav aria-label="Catégories de prestations" className="sticky top-[4.25rem] z-30 border-b border-ink/10 bg-ivory/95 backdrop-blur-md">
        <ul className="container-site flex gap-8 overflow-x-auto py-4 text-[0.7rem] tracking-[0.2em] whitespace-nowrap uppercase [scrollbar-width:none]">
          {serviceCategories.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="text-taupe transition-colors hover:text-ink">
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="py-12 sm:py-20">
        {serviceCategories.map((category, index) => (
          <section key={category.id} id={category.id} aria-labelledby={`${category.id}-titre`} className="py-12 sm:py-16">
            <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <div className="lg:sticky lg:top-36">
                  <div className="relative aspect-4/5 overflow-hidden bg-beige sm:aspect-3/2 lg:aspect-4/5">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>

              <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <Reveal>
                  <p className="eyebrow flex items-center gap-4">
                    <span className="gold-rule" aria-hidden="true" />
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 id={`${category.id}-titre`} className="mt-5 font-serif text-4xl font-light sm:text-5xl">
                    {category.title}
                  </h2>
                  <p className="mt-5 max-w-xl leading-relaxed text-taupe">{category.intro}</p>
                </Reveal>

                <Reveal delay={120}>
                  <table className="mt-10 block w-full text-left sm:table">
                    <caption className="sr-only">Tarifs et durées — {category.title}</caption>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Prestation</th>
                        <th scope="col">Durée estimée</th>
                        <th scope="col">Tarif indicatif</th>
                      </tr>
                    </thead>
                    <tbody className="block divide-y divide-ink/10 border-y border-ink/10 sm:table-row-group">
                      {category.services.map((s) => (
                        <tr key={s.name} className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 sm:table-row">
                          <th scope="row" className="font-normal sm:py-5 sm:pr-6">
                            <span className="font-serif text-xl text-ink sm:text-2xl">{s.name}</span>
                            {s.description && <span className="mt-1 block text-sm text-taupe">{s.description}</span>}
                          </th>
                          <td className="col-start-1 row-start-2 text-xs tracking-[0.12em] text-taupe uppercase sm:w-28 sm:py-5 sm:text-right">
                            <span className="sr-only sm:hidden">Durée : </span>
                            {s.duration}
                          </td>
                          <td className="col-start-2 row-span-2 row-start-1 self-center text-right font-serif text-xl whitespace-nowrap text-gold-dark sm:w-32 sm:py-5 sm:text-2xl">
                            {s.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Reveal>
              </div>
            </div>
          </section>
        ))}

        <div className="container-site mt-8">
          <Reveal className="flex flex-col items-start gap-6 border border-gold/40 bg-sand p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="max-w-2xl text-sm leading-relaxed text-taupe">
              <strong className="font-medium text-ink">Tarifs indicatifs</strong>, TTC, donnés à titre d&apos;exemple pour ce site de
              démonstration. Le prix définitif est confirmé lors du diagnostic, en fonction de la longueur, de
              l&apos;épaisseur et de l&apos;historique de vos cheveux.
            </p>
            <BookingButton className="shrink-0" />
          </Reveal>
        </div>
      </div>

      <BookingBanner title="Envie d'un nouveau regard sur vos cheveux ?" />
    </>
  );
}
