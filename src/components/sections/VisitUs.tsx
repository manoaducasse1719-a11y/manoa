import Image from "next/image";
import { BookingButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactDetails } from "./ContactDetails";
import { OpeningHours } from "./OpeningHours";

export function VisitUs() {
  return (
    <section className="py-24 sm:py-32" id="infos-pratiques">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Reveal>
            <SectionHeading eyebrow="Nous rendre visite" title="Coordonnées & horaires" />
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <ContactDetails />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal className="relative aspect-video overflow-hidden">
            <Image
              src="/images/salon-atelier.jpg"
              alt="Postes de coiffage du salon"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={120} className="mt-10">
            <h3 className="eyebrow">Horaires d&apos;ouverture</h3>
            <OpeningHours className="mt-4" />
            <BookingButton className="mt-10 w-full sm:w-auto" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
