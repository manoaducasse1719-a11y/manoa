import Image from "next/image";
import { site } from "@/config/site";
import { BookingButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Bandeau d'appel à la réservation, réutilisé en bas des pages. */
export function BookingBanner({ title = "Offrez-vous un moment d'exception" }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-center sm:py-32">
      <Image src="/images/soin-bac.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-ink/40" aria-hidden="true" />
      <Reveal className="container-site">
        <p className="eyebrow text-gold!">Réservation</p>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight font-light text-ivory sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-md text-ivory/75">
          Réservez en quelques instants ou appelez-nous au{" "}
          <a href={`tel:${site.contact.phoneHref}`} className="whitespace-nowrap text-ivory underline decoration-gold underline-offset-4 hover:text-gold">
            {site.contact.phone}
          </a>
          .
        </p>
        <BookingButton variant="light" className="mt-10 bg-ivory text-ink! hover:border-gold hover:bg-gold!" />
      </Reveal>
    </section>
  );
}
