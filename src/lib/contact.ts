/** Règles de validation partagées entre le formulaire (client) et l'API (serveur). */
export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 200 },
  message: { min: 10, max: 4000 },
} as const;

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  /** Champ piège anti-spam : doit rester vide. */
  website?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export function validateContact(input: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < contactLimits.name.min || name.length > contactLimits.name.max) {
    errors.name = "Indiquez votre nom.";
  }
  if (!emailPattern.test(email) || email.length > contactLimits.email.max) {
    errors.email = "Indiquez une adresse e-mail valide.";
  }
  if (
    message.length < contactLimits.message.min ||
    message.length > contactLimits.message.max
  ) {
    errors.message = `Votre message doit contenir entre ${contactLimits.message.min} et ${contactLimits.message.max} caractères.`;
  }
  return errors;
}
