import { site } from "@/config/site";

/** Données structurées schema.org pour le référencement local. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/salon-interieur.jpg`,
    telephone: site.contact.phoneHref,
    email: site.contact.email,
    priceRange: "€€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.street,
      postalCode: site.contact.postalCode,
      addressLocality: site.contact.city,
      addressCountry: site.contact.country,
    },
    openingHoursSpecification: site.hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${h.schema}`,
        opens: h.opens,
        closes: h.closes,
      })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
