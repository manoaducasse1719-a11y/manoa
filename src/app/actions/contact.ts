"use server";

import { readContactForm, validateContact, type ContactErrors } from "@/lib/contact-schema";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: ContactErrors;
};

/**
 * Traitement du formulaire de contact.
 *
 * Démonstration : la demande est validée côté serveur puis simplement acceptée.
 * Pour un client réel, brancher ici un service d'envoi d'e-mails
 * (Resend, Brevo, SMTP…) en lisant la clé depuis une variable
 * d'environnement serveur — jamais dans le code.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Champ piège anti-robots : invisible pour les humains.
  if (formData.get("website")) {
    return { status: "success", message: "Merci, votre message a bien été envoyé." };
  }

  const values = readContactForm(formData);
  const errors = validateContact(values);

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Certains champs sont à corriger.",
      errors,
    };
  }

  // Simule un léger délai réseau d'envoi.
  await new Promise((resolve) => setTimeout(resolve, 600));

  const firstName = values.name.trim().split(/\s+/)[0];
  return {
    status: "success",
    message: `Merci ${firstName}, votre demande a bien été reçue. Nous vous répondrons sous 24 h ouvrées.`,
  };
}
