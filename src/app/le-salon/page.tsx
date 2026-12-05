import type { Metadata } from "next";
import Image from "next/image";
import { team, values } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { BookingBanner } from "@/components/sections/BookingBanner";

export const metadata: Metadata = {
  title: "Le salon & l'équipe",
  description:
    "Découvrez Maison Élégance : un salon de coiffure intimiste, une philosophie fondée sur l'écoute et le geste juste, et une équipe d'experts passionnés.",
  alternates: { canonical: "/le-salon" },
};

export default function SalonPage() {
  return (
    <>
      <PageHero
        eyebrow="Le salon"
        title="Une maison, une signature"
        intro="Un lieu chaleureux et lumineux, où l'exigence du geste rencontre la douceur de l'accueil."
        image="/images/salon-lumiere.jpg"
        imageAlt="Le salon baigné de lumière naturelle"
      />

      {/* Présentation */}
      <section className="py-24 sm:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Notre histoire"
                title={
                  <>
                    Née d&apos;une passion, <em className="text-gold-dark italic">cultivée</em> chaque jour
                  </>
                }
              />
            </Reveal>
            <Reveal delay={120} className="mt-8 space-y-5 leading-relaxed text-taupe">
              <p>
                Maison Élégance est née d&apos;une envie simple : offrir un lieu où l&apos;on prend vraiment le temps.
                Le temps d&apos;écouter, de conseiller, de réaliser un travail précis — et de vous laisser repartir
                avec une coiffure que vous saurez reproduire chez vous.
              </p>
              <p>
                Pierre blonde, laiton brossé, fauteuils de cuir et lumière naturelle : le salon a été dessiné comme un
                appartement parisien, intime et apaisant. Quatre postes seulement, pour que chaque rendez-vous reste
                un moment privilégié.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150} className="grid grid-cols-2 gap-4">
            <div className="relative mt-12 aspect-3/4 overflow-hidden">
              <Image src="/images/salon-atelier.jpg" alt="Postes de coiffage baignés de lumière" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-3/4 overflow-hidden">
              <Image src="/images/soin-shampoing.jpg" alt="Espace bac et soins" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophie */}
      <section className="bg-ink py-24 text-ivory sm:py-32">
        <div className="container-site">
          <Reveal>
            <SectionHeading tone="light" align="center" eyebrow="Philosophie & savoir-faire" title="Trois engagements" />
          </Reveal>
          <ol className="mt-16 grid gap-px bg-ivory/10 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 110} className="bg-ink p-8 sm:p-12">
                <span className="font-serif text-5xl text-gold" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-serif text-3xl">{v.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/65">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-24 sm:py-32" aria-labelledby="equipe-titre">
        <div className="container-site">
          <Reveal className="flex flex-col items-center gap-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow flex items-center justify-center gap-4">
                <span className="gold-rule" aria-hidden="true" />
                L&apos;équipe
              </p>
              <h2 id="equipe-titre" className="mt-6 font-serif text-4xl leading-[1.08] font-light sm:text-5xl lg:text-[3.5rem]">
                Des experts à votre écoute
              </h2>
            </div>
            <DemoBadge>Équipe fictive · démonstration</DemoBadge>
          </Reveal>

          <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal as="li" key={member.name} delay={i * 90} className="group">
                <div className="relative aspect-3/4 overflow-hidden bg-beige">
                  <Image
                    src={member.image}
                    alt={`Portrait de ${member.name}, ${member.role.toLowerCase()}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale-[35%] transition-[filter,transform] duration-[1.2s] ease-elegant group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-ink">{member.name}</h3>
                <p className="mt-1 text-[0.68rem] tracking-[0.2em] text-gold-dark uppercase">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-taupe">{member.bio}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <BookingBanner title="Rencontrons-nous au salon" />
    </>
  );
}
