/**
 * Configuration centrale du site.
 *
 * Toutes les informations propres au client (identité, coordonnées,
 * horaires, prestations, équipe, galerie, témoignages) sont regroupées ici.
 * Pour décliner le site pour un nouveau salon, il suffit d'éditer ce fichier,
 * les couleurs de `src/app/globals.css` et les images de `public/images`.
 *
 * ⚠️ Site de démonstration : toutes les données ci-dessous sont fictives.
 */

export type NavItem = { label: string; href: string };

export type Service = {
  name: string;
  description?: string;
  duration: string;
  /** Prix indicatif, affiché tel quel (ex. « dès 65 € »). */
  price: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  services: Service[];
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export type GalleryCategory = "Coupes" | "Couleurs" | "Coiffages" | "Le salon";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

export type Testimonial = { quote: string; author: string; service: string };

export const site = {
  name: "Maison Élégance",
  tagline: "Salon de coiffure",
  description:
    "Maison Élégance, salon de coiffure haut de gamme : coupes sur mesure, colorations, balayages et soins capillaires dans un cadre raffiné.",
  /**
   * URL publique du site (SEO, Open Graph, sitemap).
   * Priorité : NEXT_PUBLIC_SITE_URL (domaine personnalisé) › URL de production
   * fournie automatiquement par Vercel › valeur de secours.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://maison-elegance.example"),
  locale: "fr_FR",
  demoNotice:
    "Site de démonstration réalisé pour un portfolio. Le salon, l'adresse, l'équipe et les témoignages sont fictifs.",

  /**
   * Lien de réservation en ligne (Planity, Treatwell…).
   * Laisser `null` pour diriger les boutons vers le formulaire de contact.
   */
  bookingUrl: null as string | null,

  /** Autoriser l'indexation par les moteurs de recherche (`false` pour une démo). */
  indexable: false,

  contact: {
    street: "12 rue des Tilleuls",
    postalCode: "75006",
    city: "Paris",
    country: "FR",
    isFictional: true,
    phone: "01 99 00 12 34",
    phoneHref: "+33199001234",
    email: "bonjour@maison-elegance.example",
    mapUrl: "https://www.openstreetmap.org/#map=16/48.8494/2.3325",
  },

  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.fr/" },
  ],

  /** Horaires — `opens`/`closes` au format HH:MM, `null` = fermé. */
  hours: [
    { day: "Lundi", schema: "Monday", opens: null, closes: null },
    { day: "Mardi", schema: "Tuesday", opens: "09:30", closes: "19:00" },
    { day: "Mercredi", schema: "Wednesday", opens: "09:30", closes: "19:00" },
    { day: "Jeudi", schema: "Thursday", opens: "10:00", closes: "21:00" },
    { day: "Vendredi", schema: "Friday", opens: "09:30", closes: "19:30" },
    { day: "Samedi", schema: "Saturday", opens: "09:00", closes: "18:00" },
    { day: "Dimanche", schema: "Sunday", opens: null, closes: null },
  ] as { day: string; schema: string; opens: string | null; closes: string | null }[],

  nav: [
    { label: "Accueil", href: "/" },
    { label: "Prestations", href: "/prestations" },
    { label: "Le Salon", href: "/le-salon" },
    { label: "Galerie", href: "/galerie" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;

export const serviceCategories: ServiceCategory[] = [
  {
    id: "coupes",
    title: "Coupes femme & homme",
    intro:
      "Chaque coupe commence par un diagnostic : morphologie, texture, mode de vie. Le geste est précis, le résultat facile à vivre au quotidien.",
    image: "/images/coupe-brushing.jpg",
    imageAlt: "Coiffeuse réalisant un brushing dans un salon lumineux",
    services: [
      { name: "Coupe femme & coiffage", description: "Diagnostic, shampoing soin, coupe, brushing", duration: "1 h", price: "dès 75 €" },
      { name: "Coupe femme cheveux longs", description: "Coupe structurée et coiffage travaillé", duration: "1 h 15", price: "dès 90 €" },
      { name: "Brushing signature", description: "Shampoing, soin express, brushing", duration: "45 min", price: "dès 45 €" },
      { name: "Coupe homme", description: "Shampoing, coupe aux ciseaux ou tondeuse, finitions", duration: "40 min", price: "dès 42 €" },
      { name: "Coupe homme & barbe", description: "Coupe, taille de barbe, serviette chaude", duration: "1 h", price: "dès 65 €" },
      { name: "Coupe enfant (- 12 ans)", duration: "30 min", price: "dès 28 €" },
    ],
  },
  {
    id: "colorations",
    title: "Colorations",
    intro:
      "Des pigments sans ammoniaque, des teintes construites sur mesure pour sublimer votre carnation et respecter la fibre.",
    image: "/images/coloration.jpg",
    imageAlt: "Chevelure longue aux reflets lavande ondulés",
    services: [
      { name: "Coloration racines", description: "Retouche jusqu'à 3 cm", duration: "1 h 30", price: "dès 70 €" },
      { name: "Coloration complète", description: "Couleur racines et longueurs", duration: "2 h", price: "dès 95 €" },
      { name: "Gloss & patine", description: "Ravive l'éclat et neutralise les reflets", duration: "45 min", price: "dès 40 €" },
      { name: "Couverture cheveux blancs", description: "Coloration douce à base végétale", duration: "1 h 30", price: "dès 80 €" },
    ],
  },
  {
    id: "balayages",
    title: "Balayages & éclaircissements",
    intro:
      "Le balayage à main levée, notre signature : une lumière naturelle, des transitions invisibles et une repousse en douceur.",
    image: "/images/balayage.jpg",
    imageAlt: "Cheveux longs ondulés avec un balayage blond miel vus de dos",
    services: [
      { name: "Balayage signature", description: "Main levée, patine et brushing inclus", duration: "3 h", price: "dès 180 €" },
      { name: "Ombré & contouring", description: "Éclaircissement ciblé autour du visage", duration: "2 h 30", price: "dès 150 €" },
      { name: "Mèches papillotes", description: "Effet lumineux structuré", duration: "2 h 30", price: "dès 140 €" },
      { name: "Blond polaire", description: "Décoloration complète et patine — sur diagnostic", duration: "4 h", price: "sur devis" },
    ],
  },
  {
    id: "soins",
    title: "Soins capillaires",
    intro:
      "Des rituels inspirés des spas, pour réparer, nourrir et apaiser — le cheveu comme le cuir chevelu.",
    image: "/images/huile-soin.jpg",
    imageAlt: "Huile de soin capillaire versée au creux de la main",
    services: [
      { name: "Rituel profond", description: "Masque réparateur, massage crânien, vapeur", duration: "30 min", price: "dès 35 €" },
      { name: "Soin kératine lissant", description: "Discipline et brillance jusqu'à 4 mois", duration: "2 h 30", price: "dès 220 €" },
      { name: "Détox du cuir chevelu", description: "Gommage, purification et rééquilibrage", duration: "45 min", price: "dès 50 €" },
      { name: "Bain de brillance", description: "Soin flash à associer à toute prestation", duration: "15 min", price: "dès 18 €" },
    ],
  },
];

/** Prestations mises en avant sur la page d'accueil. */
export const highlightedServices = [
  { title: "Coupes", text: "Femme, homme et enfant, pensées pour votre style.", image: "/images/coupe-sechage.jpg", alt: "Séchage et mise en forme d'une coupe mi-longue", href: "/prestations#coupes" },
  { title: "Colorations", text: "Des teintes sur mesure, lumineuses et durables.", image: "/images/blond.jpg", alt: "Portrait d'une femme aux cheveux blonds lumineux", href: "/prestations#colorations" },
  { title: "Balayages", text: "La lumière naturelle, signée à main levée.", image: "/images/balayage.jpg", alt: "Balayage blond miel sur cheveux longs", href: "/prestations#balayages" },
  { title: "Soins", text: "Rituels réparateurs et massages crâniens.", image: "/images/soin-shampoing.jpg", alt: "Shampoing soin au bac dans le salon", href: "/prestations#soins" },
];

export const specialties = [
  { number: "01", title: "Le balayage à main levée", text: "Une technique libre, peinte mèche à mèche, pour un blond qui semble né du soleil." },
  { number: "02", title: "La coupe sur mesure", text: "Un diagnostic morphologique complet avant chaque coupe, pour un résultat qui vous ressemble." },
  { number: "03", title: "Les soins botaniques", text: "Des formules d'origine naturelle, sans silicones ni sulfates, choisies pour chaque nature de cheveu." },
];

export const team: TeamMember[] = [
  { name: "Camille Durand", role: "Fondatrice & directrice artistique", bio: "Quinze ans dans les maisons parisiennes avant d'ouvrir son propre salon. Spécialiste des coupes structurées.", image: "/images/equipe-camille.jpg" },
  { name: "Julien Marchal", role: "Coiffeur & barbier", bio: "Formé au barbering à Londres, il signe les coupes homme et les tailles de barbe à l'ancienne.", image: "/images/equipe-julien.jpg" },
  { name: "Inès Fabre", role: "Coloriste experte", bio: "Passionnée de lumière, elle a fait du balayage à main levée sa signature.", image: "/images/equipe-ines.jpg" },
  { name: "Léa Moreau", role: "Spécialiste soins", bio: "Diplômée en trichologie, elle compose des rituels sur mesure pour chaque cuir chevelu.", image: "/images/equipe-lea.jpg" },
];

export const values = [
  { title: "L'écoute", text: "Chaque rendez-vous commence par un temps d'échange. Nous prenons le temps de comprendre vos envies, vos habitudes et la nature de vos cheveux." },
  { title: "Le geste juste", text: "Nos coiffeurs se forment chaque saison aux techniques les plus actuelles, pour un savoir-faire à la fois précis et contemporain." },
  { title: "Le respect", text: "Produits sélectionnés pour leur efficacité et leur composition, colorations sans ammoniaque, emballages recyclables : la beauté avec conscience." },
];

export const testimonials: Testimonial[] = [
  { quote: "Un balayage d'une finesse incroyable. Pour la première fois, ma couleur a l'air vraiment naturelle.", author: "Sophie L.", service: "Balayage signature" },
  { quote: "Un accueil chaleureux, un lieu magnifique et une coupe parfaitement adaptée à mon visage.", author: "Claire M.", service: "Coupe femme" },
  { quote: "Le rituel soin avec massage crânien est devenu mon rendez-vous bien-être du mois.", author: "Thomas R.", service: "Rituel profond" },
];

export const gallery: GalleryImage[] = [
  { src: "/images/balayage.jpg", alt: "Balayage blond miel sur cheveux longs ondulés", category: "Couleurs", width: 1400, height: 935 },
  { src: "/images/blond.jpg", alt: "Portrait d'une femme aux cheveux blonds lumineux", category: "Couleurs", width: 1400, height: 1996 },
  { src: "/images/salon-interieur.jpg", alt: "Intérieur du salon avec fauteuils et miroirs ronds", category: "Le salon", width: 2000, height: 1334 },
  { src: "/images/chignon.jpg", alt: "Réalisation d'un chignon tressé", category: "Coiffages", width: 1400, height: 934 },
  { src: "/images/outils.jpg", alt: "Brosses, peignes et outils de coiffage", category: "Le salon", width: 1400, height: 804 },
  { src: "/images/coupe-brushing.jpg", alt: "Brushing d'une coupe courte", category: "Coupes", width: 1400, height: 935 },
  { src: "/images/coloration.jpg", alt: "Coloration lavande sur longues ondulations", category: "Couleurs", width: 1400, height: 2100 },
  { src: "/images/salon-lumiere.jpg", alt: "Salon baigné de lumière naturelle", category: "Le salon", width: 1600, height: 1067 },
  { src: "/images/boucles.jpg", alt: "Longues boucles dorées et volumineuses", category: "Coiffages", width: 1400, height: 933 },
  { src: "/images/homme-coupe.jpg", alt: "Coiffeur réalisant une coupe homme au séchoir", category: "Coupes", width: 1400, height: 2100 },
  { src: "/images/afro.jpg", alt: "Portrait d'une femme aux cheveux bouclés naturels", category: "Coiffages", width: 1400, height: 1400 },
  { src: "/images/salon-atelier.jpg", alt: "Postes de coiffage du salon", category: "Le salon", width: 1600, height: 1200 },
];

/** Crédits photo — photographies issues d'Unsplash (licence Unsplash). */
export const photoCredits = "Photographies : Unsplash (licence Unsplash).";
