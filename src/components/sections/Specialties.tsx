import Image from "next/image";
import { specialties } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Specialties() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32 lg:py-40">
      <div className="container-site grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Nos spécialités"
              title={
                <>
                  Ce qui fait <em className="text-gold italic">notre signature</em>
                </>
              }
              intro="Trois expertises que nous cultivons avec exigence, et qui font revenir nos clientes et clients, saison après saison."
            />
          </Reveal>
          <ol className="mt-14 divide-y divide-ivory/10 border-y border-ivory/10">
            {specialties.map((s, i) => (
              <Reveal as="li" key={s.number} delay={i * 110} className="flex gap-6 py-8 sm:gap-10">
                <span className="font-serif text-xl text-gold" aria-hidden="true">{s.number}</span>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65 sm:text-base">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={150} className="relative min-h-[28rem] lg:min-h-0">
          <div className="absolute inset-0 overflow-hidden lg:inset-y-0 lg:right-0 lg:left-0">
            <Image
              src="/images/blond-dos.jpg"
              alt="Longue chevelure blonde aux reflets lumineux, vue de dos"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-6 left-6 border border-gold/60 bg-ink/70 px-6 py-4 backdrop-blur-sm">
            <p className="font-serif text-lg italic">« La lumière avant tout. »</p>
            <p className="mt-1 text-[0.65rem] tracking-[0.25em] text-ivory/60 uppercase">Notre approche couleur</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
