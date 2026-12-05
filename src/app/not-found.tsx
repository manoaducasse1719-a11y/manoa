import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center bg-ink pt-24 text-ivory">
      <div className="container-site text-center">
        <p className="eyebrow text-gold!">Erreur 404</p>
        <h1 className="mt-6 font-serif text-5xl font-light sm:text-7xl">Cette page s&apos;est éclipsée</h1>
        <p className="mx-auto mt-6 max-w-md text-ivory/70">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
        <ButtonLink href="/" variant="light" className="mt-10">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </section>
  );
}
