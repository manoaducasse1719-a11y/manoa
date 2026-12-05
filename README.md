# Maison Élégance — site vitrine de salon de coiffure

Site de démonstration haut de gamme (portfolio). **Le salon, l'adresse, l'équipe et les témoignages sont fictifs.**

**Stack :** Next.js 16 (App Router, rendu statique) · TypeScript · Tailwind CSS 4. Aucune autre dépendance d'exécution.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # version de production
npm run lint
```

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil : visuel immersif, présentation, prestations, spécialités, galerie, témoignages (marqués fictifs), coordonnées et horaires |
| `/prestations` | Coupes, colorations, balayages, soins — tarifs indicatifs et durées |
| `/le-salon` | Histoire, philosophie, équipe (fictive) |
| `/galerie` | Galerie filtrable avec visionneuse (clavier : ← → Échap) |
| `/contact` | Coordonnées, horaires, formulaire validé (client + serveur) |

## Adapter le site à un nouveau client

1. **`src/config/site.ts`** — toutes les données : nom, coordonnées, horaires, prestations et tarifs, équipe, galerie, témoignages, réseaux sociaux.
   - `bookingUrl` : lien Planity/Treatwell… (sinon les boutons mènent au formulaire).
   - `indexable` : passer à `true` pour autoriser l'indexation (désactivée pour la démo).
   - `contact.isFictional` : passer à `false` pour retirer les mentions « fictif ».
2. **`src/app/globals.css`** — palette et polices (bloc `@theme`).
3. **`public/images/`** — remplacer les photos (mêmes noms, ou mettre à jour `site.ts`).
4. **`NEXT_PUBLIC_SITE_URL`** — URL publique (voir `.env.example`), utilisée pour le SEO.

## Formulaire de contact

`src/app/actions/contact.ts` (Server Action) valide les données côté serveur avec les mêmes règles que le navigateur (`src/lib/contact-schema.ts`), et inclut un champ piège anti-spam. En démonstration, la demande est simplement acceptée. Pour un vrai client, branchez un service d'e-mail (Resend, Brevo, SMTP…) en lisant la clé depuis une variable d'environnement **serveur** — jamais dans le code.

## Qualité

- Responsive (mobile, tablette, ordinateur) : barre de réservation fixe sur mobile, menu plein écran accessible.
- Accessibilité : audit axe-core WCAG 2 AA sans violation, lien d'évitement, navigation clavier, `prefers-reduced-motion` respecté, contenu visible sans JavaScript.
- SEO : métadonnées par page, Open Graph, URL canoniques, `sitemap.xml`, `robots.txt`, données structurées `HairSalon` (JSON-LD).
- Performance : pages statiques, images optimisées par `next/image`, polices auto-hébergées via `next/font`.

## Crédits

Photographies : [Unsplash](https://unsplash.com) (licence Unsplash, usage commercial autorisé). Avant une mise en ligne pour un vrai client, remplacez-les par les photos du salon.
