/**
 * Validation du formulaire de contact, partagée entre le navigateur
 * (retour immédiat) et le serveur (source de vérité).
 */

export const contactSubjects = [
  "Prise de rendez-vous",
  "Demande de tarif / devis",
  "Carte cadeau",
  "Autre demande",
] as const;

export type ContactField = "name" | "email" | "phone" | "subject" | "message" | "consent";

export type ContactValues = Record<ContactField, string>;

export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s.()-]{8,18}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Merci d'indiquer votre nom.";
  else if (name.length > 80) errors.name = "Le nom est trop long (80 caractères max.).";

  if (!email) errors.email = "Merci d'indiquer votre adresse e-mail.";
  else if (!EMAIL_RE.test(email) || email.length > 120)
    errors.email = "Cette adresse e-mail ne semble pas valide.";

  if (phone && !PHONE_RE.test(phone)) errors.phone = "Ce numéro de téléphone ne semble pas valide.";

  if (!contactSubjects.includes(values.subject as (typeof contactSubjects)[number]))
    errors.subject = "Merci de choisir un motif.";

  if (message.length < 10) errors.message = "Votre message doit contenir au moins 10 caractères.";
  else if (message.length > 2000) errors.message = "Votre message est trop long (2 000 caractères max.).";

  if (values.consent !== "on")
    errors.consent = "Merci d'accepter l'utilisation de vos données pour traiter la demande.";

  return errors;
}

export function readContactForm(formData: FormData): ContactValues {
  const get = (key: string) => {
    const v = formData.get(key);
    return typeof v === "string" ? v : "";
  };
  return {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    subject: get("subject"),
    message: get("message"),
    consent: get("consent"),
  };
}
