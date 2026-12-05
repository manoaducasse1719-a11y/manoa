import Link from "next/link";
import { photoCredits, site } from "@/config/site";
import { formatHours, fullAddress } from "@/lib/hours";
import { Logo } from "./Logo";

/** Année courante, figée au moment du build (contenu statique). */
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  return (
    <footer className="bg-ink text-ivory/75">
      <div className="container-site grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-6">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed">
            Coupes sur mesure, couleurs lumineuses et soins d&apos;exception, dans un écrin pensé pour votre bien-être.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-gold!">Navigation</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-gold!">Nous trouver</h2>
          <address className="mt-6 space-y-3 text-sm not-italic">
            <p>
              {fullAddress}
              {site.contact.isFictional && <span className="block text-xs text-ivory/60">(adresse fictive)</span>}
            </p>
            <p>
              <a href={`tel:${site.contact.phoneHref}`} className="transition-colors hover:text-gold">{site.contact.phone}</a>
            </p>
            <p>
              <a href={`mailto:${site.contact.email}`} className="break-all transition-colors hover:text-gold">{site.contact.email}</a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="eyebrow text-gold!">Horaires</h2>
          <dl className="mt-6 space-y-2 text-sm">
            {site.hours.map((h) => (
              <div key={h.day} className="flex justify-between gap-4 border-b border-ivory/10 pb-2">
                <dt>{h.day}</dt>
                <dd className={h.opens ? "" : "text-ivory/60"}>{formatHours(h.opens, h.closes)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-site flex flex-col gap-4 pt-8 pb-28 text-xs sm:pb-8 text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.name}. {site.demoNotice}</p>
          <div className="flex gap-6">
            {site.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                {s.label}
              </a>
            ))}
            <span>{photoCredits}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
