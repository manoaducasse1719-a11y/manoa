import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stats = [
  { value: "15", label: "ans de savoir-faire" },
  { value: "4", label: "experts passionnés" },
  { value: "100 %", label: "produits sélectionnés" },
];

export function Intro() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-4/5 overflow-hidden sm:aspect-3/2 lg:aspect-4/5">
            <Image
              src="/images/hero-ondulations.jpg"
              alt="Coiffeuse réalisant des ondulations au fer à boucler"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[center_40%]"
            />
          </div>
          <div className="absolute -right-4 -bottom-8 hidden w-44 bg-ivory p-2 sm:block lg:-right-16">
            <div className="relative aspect-square">
              <Image src="/images/outils.jpg" alt="" fill sizes="176px" className="object-cover" />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <SectionHeading
              eyebrow="Bienvenue"
              title={
                <>
                  Un lieu pensé comme <em className="text-gold-dark italic">une parenthèse</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-taupe">
              <p>
                Au cœur de la ville, Maison Élégance vous accueille dans un salon intimiste où le temps
                ralentit. Ici, chaque visite commence par un échange : vos envies, votre style, la nature
                de vos cheveux.
              </p>
              <p>
                Nos experts conjuguent techniques contemporaines et gestes d&apos;artisan pour créer une
                coiffure qui vous ressemble — élégante, naturelle et facile à vivre.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-y border-ink/10 py-8">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-[0.68rem] tracking-[0.15em] text-taupe uppercase">{s.label}</dt>
                  <dd className="font-serif text-4xl font-light text-ink sm:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/le-salon" variant="ghost" className="mt-10">
              Découvrir le salon <span aria-hidden="true">→</span>
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
