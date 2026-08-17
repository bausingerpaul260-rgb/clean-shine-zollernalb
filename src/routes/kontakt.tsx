import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero } from "@/components/PageHero";

const title = "Kontakt | Dienstleistungsservice Hechingen & Zollernalbkreis";
const description =
  "Kontakt zu Bausinger Sabine Dienstleistungsservice in Hechingen: Anfrage für Gebäudereinigung, Staubschutzwand-Bau oder Entrümpelung im Zollernalbkreis stellen.";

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

const inputClass =
  "mt-2 w-full rounded-md border border-input bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/25";

function KontaktPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Sie haben Fragen oder benötigen ein Angebot?"
        intro="Kontaktieren Sie uns gerne. Beschreiben Sie kurz Ihr Anliegen – wir melden uns zurück und besprechen alles Weitere persönlich."
      />

      <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <section>
          <h2 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
            Anfrage senden
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Felder mit * sind Pflichtfelder.
          </p>

          {sent ? (
            <div className="mt-6 rounded-lg border border-border bg-secondary/60 p-6">
              <p className="font-display text-base font-bold text-foreground">
                Vielen Dank für Ihre Nachricht.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Hinweis: Der Versand ist noch nicht eingerichtet. [Platzhalter – E-Mail-Empfang bzw.
                Formularversand bitte später ergänzen.]
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 inline-flex items-center rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold text-foreground"
              >
                Neue Nachricht schreiben
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name *
                </label>
                <input id="name" name="name" required autoComplete="name" className={inputClass} />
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
                    required
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    Telefonnummer
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  Nachricht *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Worum geht es? Gebäudereinigung, Staubschutzwand-Bau oder Entrümpelung?"
                  className={inputClass}
                />
              </div>
              <div className="flex items-start gap-3 rounded-md border border-border bg-secondary/50 p-4">
                <input
                  id="privacy"
                  name="privacy"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--primary)]"
                />
                <label htmlFor="privacy" className="text-sm leading-relaxed text-muted-foreground">
                  Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage
                  verarbeitet und gespeichert werden. Weitere Informationen finden Sie in der
                  Datenschutzerklärung. [Platzhalter – Link zur Datenschutzerklärung bitte ergänzen.]
                  *
                </label>
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
              >
                Anfrage senden
              </button>
            </form>
          )}
        </section>

        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-card-foreground">
              Direkter Kontakt
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium text-card-foreground">Telefon</span>
                  <span className="text-muted-foreground">[Platzhalter – bitte ergänzen]</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium text-card-foreground">E-Mail</span>
                  <span className="text-muted-foreground">[Platzhalter – bitte ergänzen]</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium text-card-foreground">Anschrift</span>
                  <span className="text-muted-foreground">[Platzhalter – bitte ergänzen]</span>
                </span>
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Erreichbarkeit: [Platzhalter – bitte ergänzen]
            </p>
          </div>

          <div className="rounded-xl border border-border bg-secondary/60 p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-foreground">Einsatzgebiet</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Wir sind in Hechingen und im Zollernalbkreis für private und gewerbliche Kunden im
              Einsatz.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
