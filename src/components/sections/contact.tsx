"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { contact, site, socials } from "@/data/site";
import { contactLimits, validateContact, type ContactErrors } from "@/lib/contact";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "fallback" }
  | { kind: "error"; message: string };

const fieldClass =
  "w-full border-0 border-b border-line bg-transparent px-0 py-4 text-lg text-paper placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus-visible:outline-none";

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    const found = validateContact(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as {
        ok: boolean;
        code?: string;
        errors?: ContactErrors;
      } | null;

      if (response.ok && result?.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }

      if (result?.code === "invalid" && result.errors) {
        setErrors(result.errors);
        setStatus({ kind: "idle" });
        return;
      }

      // Service d'e-mail non connecté : on ouvre le client mail avec le message pré-rempli.
      if (result?.code === "not_configured") {
        const subject = encodeURIComponent(`Portfolio — message de ${payload.name.trim()}`);
        const body = encodeURIComponent(
          `${payload.message.trim()}\n\n— ${payload.name.trim()} (${payload.email.trim()})`,
        );
        window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
        setStatus({ kind: "fallback" });
        return;
      }

      setStatus({
        kind: "error",
        message: `L'envoi a échoué. Vous pouvez m'écrire directement à ${contact.email}.`,
      });
    } catch {
      setStatus({
        kind: "error",
        message: `Connexion impossible. Vous pouvez m'écrire directement à ${contact.email}.`,
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="px-5 pb-16 pt-28 md:px-10 md:pt-44"
    >
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          index="05"
          label="Contact"
          title={
            <span id="contact-titre">
              Travaillons <em className="text-accent">ensemble</em>.
            </span>
          }
        />

        <div className="grid gap-16 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <p className="display text-[clamp(1.8rem,3.4vw,3rem)] italic leading-[1.1]">
              {contact.headline}
            </p>
            <p className="mt-6 max-w-[40ch] leading-relaxed text-muted">
              {contact.text}
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="group mt-10 inline-flex items-center gap-3 break-all border-b border-paper/30 pb-2 text-lg transition-colors hover:border-accent hover:text-accent md:text-xl"
            >
              <Mail aria-hidden="true" className="size-5 shrink-0" />
              {contact.email}
            </a>

            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm transition-colors hover:text-accent"
                    >
                      {social.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <span className="text-sm text-muted">
                      {social.label} · lien à compléter
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
            <form onSubmit={onSubmit} noValidate aria-describedby="form-status">
              <div className="space-y-2">
                <div>
                  <label htmlFor="name" className="eyebrow block pt-2">
                    Nom
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={contactLimits.name.max}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Votre nom"
                    className={fieldClass}
                  />
                  {errors.name ? (
                    <p id="name-error" className="pb-2 text-sm text-accent">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="eyebrow block pt-2">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={contactLimits.email.max}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="vous@exemple.com"
                    className={fieldClass}
                  />
                  {errors.email ? (
                    <p id="email-error" className="pb-2 text-sm text-accent">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow block pt-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    maxLength={contactLimits.message.max}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="Parlez-moi de votre projet…"
                    className={`${fieldClass} resize-none`}
                  />
                  {errors.message ? (
                    <p id="message-error" className="pb-2 text-sm text-accent">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* Champ piège anti-spam : invisible pour les humains */}
                <div aria-hidden="true" className="absolute -left-[9999px]">
                  <label htmlFor="website">Ne pas remplir</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={sending}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-7 py-4 text-sm font-medium tracking-wide text-on-accent transition-transform duration-300 active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full rounded-full bg-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                  />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                    {sending ? "Envoi en cours…" : "Envoyer le message"}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="relative z-10 size-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </button>

                <p
                  id="form-status"
                  role="status"
                  aria-live="polite"
                  className="max-w-[44ch] text-sm text-muted"
                >
                  {status.kind === "sent"
                    ? "Merci, votre message a bien été envoyé."
                    : status.kind === "fallback"
                      ? "Votre application de messagerie s'ouvre avec le message pré-rempli : il ne reste qu'à l'envoyer."
                      : status.kind === "error"
                        ? status.message
                        : ""}
                </p>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Pied de page */}
        <footer className="mt-32 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted md:mt-48 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.year} {site.name}
          </p>
          <a
            href="#accueil"
            className="w-fit transition-colors hover:text-paper"
          >
            Retour en haut ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
