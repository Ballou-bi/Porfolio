import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";

/**
 * Envoi du formulaire de contact.
 *
 * Fournisseur prévu : Resend (https://resend.com) via son API REST, sans dépendance.
 * Variables d'environnement requises (voir .env.example) :
 *   RESEND_API_KEY      clé API Resend
 *   CONTACT_TO_EMAIL    adresse qui reçoit les messages
 *   CONTACT_FROM_EMAIL  expéditeur autorisé chez Resend (ex. « Portfolio <contact@votre-domaine.com> »)
 *
 * Tant que ces variables ne sont pas définies, l'API répond 503 avec le code
 * « not_configured » : le formulaire bascule alors sur l'ouverture du client
 * mail de la personne, au lieu de simuler un envoi.
 */

type ApiResponse =
  | { ok: true }
  | { ok: false; code: "invalid" | "not_configured" | "provider_error" | "bad_request"; errors?: Record<string, string> };

function json(body: ApiResponse, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    const raw = (await request.json()) as Partial<ContactPayload>;
    payload = {
      name: typeof raw.name === "string" ? raw.name : "",
      email: typeof raw.email === "string" ? raw.email : "",
      message: typeof raw.message === "string" ? raw.message : "",
      website: typeof raw.website === "string" ? raw.website : "",
    };
  } catch {
    return json({ ok: false, code: "bad_request" }, 400);
  }

  // Champ piège rempli : on répond « ok » sans rien envoyer.
  if (payload.website) return json({ ok: true }, 200);

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, code: "invalid", errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return json({ ok: false, code: "not_configured" }, 503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email.trim(),
        subject: `Portfolio — message de ${payload.name.trim()}`,
        text: `Nom : ${payload.name.trim()}\nE-mail : ${payload.email.trim()}\n\n${payload.message.trim()}`,
      }),
    });

    if (!response.ok) {
      return json({ ok: false, code: "provider_error" }, 502);
    }
    return json({ ok: true }, 200);
  } catch {
    return json({ ok: false, code: "provider_error" }, 502);
  }
}
