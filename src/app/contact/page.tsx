import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { OpeningHours } from "@/components/sections/OpeningHours";

export const metadata: Metadata = {
  title: "Contact & rendez-vous",
  description: "Prenez rendez-vous ou contactez Maison Élégance : adresse, horaires d'ouverture et formulaire de contact.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & rendez-vous"
        title="Parlons de vos envies"
        intro="Une question, une envie de changement ou un rendez-vous à fixer ? Écrivez-nous, nous vous répondons sous 24 h ouvrées."
        image="/images/soin-bac.jpg"
        imageAlt="Cliente se relaxant pendant un soin au bac"
      />

      <section className="py-24 sm:py-32">
        <div className="container-site grid gap-20 lg:grid-cols-12 lg:gap-16">
          <aside className="order-2 space-y-14 lg:order-1 lg:col-span-4">
            <Reveal>
              <ContactDetails />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="eyebrow">Horaires d&apos;ouverture</h2>
              <OpeningHours className="mt-4" />
              <p className="mt-4 text-xs leading-relaxed text-taupe">
                Rendez-vous conseillé. Nocturne le jeudi jusqu&apos;à 21 h.
              </p>
            </Reveal>
          </aside>

          <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6" id="formulaire">
            <Reveal className="bg-white/60 p-6 shadow-[0_30px_80px_-40px_rgba(20,20,20,0.25)] sm:p-12">
              <p className="eyebrow flex items-center gap-4">
                <span className="gold-rule" aria-hidden="true" />
                Formulaire
              </p>
              <h2 className="mt-5 font-serif text-[2rem] leading-tight font-light sm:text-5xl">Demande de rendez-vous</h2>
              <p className="mt-4 mb-10 text-sm leading-relaxed text-taupe">
                Indiquez la prestation souhaitée et vos disponibilités : nous vous proposerons un créneau par
                e-mail ou par téléphone. Vous pouvez aussi nous appeler au{" "}
                <a href={`tel:${site.contact.phoneHref}`} className="whitespace-nowrap text-ink underline decoration-gold underline-offset-4">
                  {site.contact.phone}
                </a>
                .
              </p>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Plan stylisé (sans service tiers ni cookie) */}
      <section aria-label="Plan d'accès" className="relative h-80 overflow-hidden bg-beige sm:h-96">
        <svg className="absolute inset-0 h-full w-full text-ivory" aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 400">
          <g stroke="currentColor" fill="none">
            <path d="M-20 300 C 200 260, 400 330, 620 250 S 1000 180, 1220 220" strokeWidth="28" />
            <path d="M300 -20 L 420 420" strokeWidth="16" />
            <path d="M760 -20 L 700 420" strokeWidth="20" />
            <path d="M-20 90 L 1220 140" strokeWidth="12" />
            <path d="M980 -20 L 1060 420" strokeWidth="10" />
            <path d="M120 -20 L 60 420" strokeWidth="8" />
          </g>
          <path d="M-20 360 C 300 320, 600 400, 1220 330" stroke="#cdbfa9" strokeWidth="40" fill="none" opacity="0.6" />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
          <div className="flex flex-col items-center">
            <span className="bg-ink px-5 py-3 text-center text-ivory shadow-xl">
              <span className="block font-serif text-lg">{site.name}</span>
              <span className="block text-[0.6rem] tracking-[0.2em] text-ivory/60 uppercase">Adresse fictive</span>
            </span>
            <span className="h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-ink" />
            <span className="mt-2 size-3 rounded-full bg-gold ring-8 ring-gold/25" />
          </div>
        </div>
      </section>
    </>
  );
}
