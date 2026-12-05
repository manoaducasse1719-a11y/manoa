import Image from "next/image";
import { site } from "@/config/site";
import { BookingButton, ButtonLink } from "@/components/ui/Button";

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink pb-20 sm:items-center sm:pb-0">
      <Image
        src="/images/salon-interieur.jpg"
        alt={`Intérieur du salon ${site.name}, fauteuils en cuir et lumières suspendues`}
        fill
        priority
        sizes="100vw"
        className="hero-zoom -z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/85 via-ink/55 to-ink/20" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/70 via-transparent to-ink/40" aria-hidden="true" />

      <div className="container-site pt-32">
        <p className="eyebrow fade-up flex items-center gap-4 text-gold!">
          <span className="gold-rule" aria-hidden="true" />
          {site.tagline} · {site.contact.city}
        </p>
        <h1
          className="fade-up mt-8 max-w-4xl font-serif text-[2.9rem] leading-[1.02] font-light text-ivory sm:text-7xl lg:text-[6.2rem]"
          style={{ "--delay": "150ms" } as React.CSSProperties}
        >
          L&apos;art de révéler
          <br />
          <em className="text-beige italic">votre</em> beauté.
        </h1>
        <p
          className="fade-up mt-8 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg"
          style={{ "--delay": "300ms" } as React.CSSProperties}
        >
          Coupes sur mesure, couleurs lumineuses et soins d&apos;exception, imaginés pour vous dans un lieu
          intime et raffiné.
        </p>
        <div
          className="fade-up mt-10 flex flex-col gap-4 sm:flex-row"
          style={{ "--delay": "450ms" } as React.CSSProperties}
        >
          <BookingButton variant="light" className="bg-ivory text-ink! hover:bg-gold! hover:border-gold" />
          <ButtonLink href="/prestations" variant="light">
            Découvrir nos prestations
          </ButtonLink>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/60 [@media(min-height:860px)]:sm:flex" aria-hidden="true">
        <span className="text-[0.6rem] tracking-[0.4em] uppercase">Défiler</span>
        <span className="h-12 w-px bg-linear-to-b from-ivory/60 to-transparent" />
      </div>
    </section>
  );
}
