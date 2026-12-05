import { testimonials } from "@/config/site";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col items-center gap-6">
            <SectionHeading align="center" eyebrow="Témoignages" title="Elles et ils nous font confiance" />
            <DemoBadge>Avis fictifs · démonstration</DemoBadge>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.author} delay={i * 110} className="flex flex-col bg-ivory p-8 sm:p-10">
              <span className="font-serif text-6xl leading-none text-gold" aria-hidden="true">“</span>
              <blockquote className="mt-2 flex-1 font-serif text-xl leading-snug text-ink sm:text-2xl">
                {t.quote}
              </blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-ink/10 pt-6">
                <span className="text-gold" aria-label="Note : 5 sur 5">★★★★★</span>
                <p className="text-sm">
                  <span className="font-medium text-ink">{t.author}</span>
                  <span className="text-taupe"> · {t.service}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
