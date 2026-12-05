import Image from "next/image";
import Link from "next/link";
import { highlightedServices } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesPreview() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading eyebrow="Nos prestations" title="Le soin du détail, à chaque étape" />
          </Reveal>
          <Reveal delay={100}>
            <ButtonLink href="/prestations" variant="outline">
              Tarifs & prestations
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlightedServices.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90}>
              <Link href={s.href} className="group block">
                <div className="relative aspect-3/4 overflow-hidden bg-beige">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-elegant group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" aria-hidden="true" />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl text-ink sm:text-3xl">{s.title}</h3>
                  <span aria-hidden="true" className="text-gold-dark transition-transform duration-500 group-hover:translate-x-1">→</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-taupe">{s.text}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
