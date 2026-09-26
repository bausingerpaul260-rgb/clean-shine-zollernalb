import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { PageHero } from "@/components/PageHero";
import { CONTACT } from "@/lib/contact";
import { Reveal } from "@/components/Reveal";

const title = "Kontakt | Dienstleistungsservice Hechingen & Zollernalbkreis";
const description =
  "Kontakt zu Bausinger Sabine Dienstleistungsservice, Am Fürstengarten 17, 72379 Hechingen: Anfrage für Gebäudereinigung, Staubschutzwand-Bau oder Entrümpelung.";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/kontakt" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/kontakt" }],
  }),
  component: KontaktPage,
});

const contactSchema = z.object({
  name: z.string().trim().min(1, "Bitte geben Sie Ihren Namen an.").max(100),
  email: z.string().trim().email("Bitte geben Sie eine gültige E-Mail-Adresse an.").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Bitte beschreiben Sie kurz Ihr Anliegen.").max(1500),
  privacy: z.literal(true, { errorMap: () => ({ message: "Bitte bestätigen Sie den Hinweis." }) }),
});

const inputClass =
  "mt-2 w-full rounded-md border border-input bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/25";

function KontaktPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
      privacy: data.get("privacy") === "on",
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    const v = parsed.data;
    const body = `Name: ${v.name}\nE-Mail: ${v.email}\nTelefon: ${v.phone || "-"}\n\n${v.message}`;
    window.location.href = `${CONTACT.emailHref}?subject=${encodeURIComponent(
      "Anfrage über die Website",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  }

  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Sie haben Fragen oder benötigen ein Angebot?"
        intro="Kontaktieren Sie uns gerne. Beschreiben Sie kurz Ihr Anliegen – wir melden uns zurück und besprechen alles Weitere persönlich."
      />

      <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal as="section">
          <h2 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
            Anfrage senden
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Felder mit * sind Pflichtfelder.</p>

          {sent && (
            <p className="mt-5 rounded-md border border-border bg-secondary/60 p-4 text-sm text-muted-foreground">
              Vielen Dank – Ihre Anfrage wurde in Ihrem E-Mail-Programm geöffnet. Bitte senden Sie
              die Nachricht dort ab. Alternativ erreichen Sie uns direkt unter {CONTACT.email}.
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Name *
              </label>
              <input
                id="name"
                name="name"
                maxLength={100}
                autoComplete="name"
                className={inputClass}
              />
              {errors['name'] && <p className="mt-1.5 text-sm text-destructive">{errors['name']}</p>}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  E-Mail *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={255}
                  autoComplete="email"
                  className={inputClass}
                />
                {errors['email'] && <p className="mt-1.5 text-sm text-destructive">{errors['email']}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Telefonnummer
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  autoComplete="tel"
                  className={inputClass}
                />
                {errors['phone'] && <p className="mt-1.5 text-sm text-destructive">{errors['phone']}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Nachricht *
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                maxLength={1500}
                placeholder="Worum geht es? Gebäudereinigung, Staubschutzwand-Bau oder Entrümpelung?"
                className={inputClass}
              />
              {errors['message'] && (
                <p className="mt-1.5 text-sm text-destructive">{errors['message']}</p>
              )}
            </div>
            <div className="rounded-md border border-border bg-secondary/50 p-4">
              <div className="flex items-start gap-3">
                <input
                  id="privacy"
                  name="privacy"
                  type="checkbox"
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--primary)]"
                />
                <label htmlFor="privacy" className="text-sm leading-relaxed text-muted-foreground">
                  Ich habe die Hinweise zur Verarbeitung meiner Anfrage in der{" "}
                  <a href="/datenschutz" className="text-primary underline hover:text-foreground" target="_blank" rel="noopener noreferrer">Datenschutzerklärung</a>{" "}
                  zur Kenntnis genommen. Die Nachricht wird erst beim Absenden in meinem
                  E-Mail-Programm übermittelt. *
                </label>
              </div>
              {errors['privacy'] && (
                <p className="mt-2 text-sm text-destructive">{errors['privacy']}</p>
              )}
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
            >
              Jetzt Anfrage senden
            </button>
          </form>
        </Reveal>

        <Reveal as="section" delay={120} className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-card-foreground">
              Direkter Kontakt
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium text-card-foreground">{CONTACT.name}</span>
                  <span className="text-muted-foreground">
                    {CONTACT.street}
                    <br />
                    {CONTACT.city}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <a href={CONTACT.phoneHref} className="font-medium text-card-foreground">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <a href={CONTACT.emailHref} className="break-all font-medium text-card-foreground">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Phone className="h-4 w-4" />
                Jetzt anrufen
              </a>
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                <Mail className="h-4 w-4" />
                E-Mail schreiben
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-secondary/60 p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-foreground">Einsatzgebiet</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Wir sind in Hechingen und im Zollernalbkreis für private und gewerbliche Kunden im
              Einsatz.
            </p>
          </div>
        </Reveal>
      </div>
    </>
  );
}
