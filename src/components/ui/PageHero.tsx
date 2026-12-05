import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
};

/** En-tête des pages intérieures : photographie plein cadre + titre. */
export function PageHero({ eyebrow, title, intro, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-ink pt-32 pb-16 sm:pb-20">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="hero-zoom -z-10 object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/30 to-ink/40" aria-hidden="true" />
      <div className="container-site">
        <p className="eyebrow fade-up flex items-center gap-4 text-gold!">
          <span className="gold-rule" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1
          className="fade-up mt-6 max-w-3xl font-serif text-5xl leading-[1.05] font-light text-ivory sm:text-6xl lg:text-7xl"
          style={{ "--delay": "120ms" } as React.CSSProperties}
        >
          {title}
        </h1>
        <p
          className="fade-up mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
          style={{ "--delay": "240ms" } as React.CSSProperties}
        >
          {intro}
        </p>
      </div>
    </section>
  );
}
