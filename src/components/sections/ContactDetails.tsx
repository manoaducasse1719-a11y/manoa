import { site } from "@/config/site";
import { fullAddress } from "@/lib/hours";
import { DemoBadge } from "@/components/ui/DemoBadge";

/** Adresse, téléphone et e-mail — données de démonstration. */
export function ContactDetails() {
  const items = [
    { label: "Adresse", content: <>{fullAddress}</>, note: site.contact.isFictional ? "Adresse fictive" : undefined },
    { label: "Téléphone", content: <a href={`tel:${site.contact.phoneHref}`} className="hover:text-gold-dark">{site.contact.phone}</a> },
    { label: "E-mail", content: <a href={`mailto:${site.contact.email}`} className="break-all hover:text-gold-dark">{site.contact.email}</a> },
  ];

  return (
    <div>
      <address className="space-y-7 not-italic">
        {items.map((item) => (
          <div key={item.label}>
            <p className="eyebrow">{item.label}</p>
            <p className="mt-2 font-serif text-2xl leading-snug text-ink">{item.content}</p>
            {item.note && <p className="mt-1 text-xs text-taupe italic">({item.note})</p>}
          </div>
        ))}
      </address>
      {site.contact.isFictional && <DemoBadge className="mt-8">Coordonnées de démonstration</DemoBadge>}
    </div>
  );
}
