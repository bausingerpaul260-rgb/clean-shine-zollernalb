import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { CONTACT } from "@/lib/contact";

const title = "Datenschutz | Bausinger Sabine Dienstleistungsservice";
const description =
  "Informationen zum Datenschutz bei Bausinger Sabine Dienstleistungsservice in Hechingen: Verantwortlicher, Kontaktanfragen und Rechte der betroffenen Personen.";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/datenschutz" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/datenschutz" }],
  }),
  component: DatenschutzPage,
});

function DatenschutzPage() {
  return (
    <>
      <PageHero
        eyebrow="Rechtliches"
        title="Datenschutzerklärung"
        intro="Hier informieren wir Sie über die Verarbeitung personenbezogener Daten im Zusammenhang mit dieser Website."
      />
      <div className="container-page max-w-3xl py-16 sm:py-24">
        <div className="space-y-8 text-[15px] leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Verantwortlicher</h2>
            <p className="mt-3">
              {CONTACT.name}
              <br />
              {CONTACT.street}
              <br />
              {CONTACT.city}
              <br />
              Telefon: {CONTACT.phone}
              <br />
              E-Mail: {CONTACT.email}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Kontaktaufnahme</h2>
            <p className="mt-3">
              Wenn Sie uns per Kontaktformular, E-Mail oder Telefon kontaktieren, verarbeiten wir
              die von Ihnen übermittelten Angaben ausschließlich zur Bearbeitung Ihrer Anfrage.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO. Die Daten werden gelöscht,
              sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen
              Aufbewahrungspflichten entgegenstehen.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Hosting und Logfiles</h2>
            <p className="mt-3">
              Beim Aufruf dieser Website können technisch erforderliche Daten (z. B. IP-Adresse,
              Datum und Uhrzeit des Zugriffs, aufgerufene Seite) verarbeitet werden. Angaben zum
              eingesetzten Hosting-Anbieter und zur Speicherdauer: [Platzhalter – bitte ergänzen]
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Ihre Rechte</h2>
            <p className="mt-3">
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der
              Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung. Zudem
              können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren.
            </p>
          </section>
          <p className="text-sm">
            Hinweis: Dieser Text ist eine allgemeine Grundlage und ersetzt keine individuelle
            Rechtsberatung. [Platzhalter – bitte rechtlich prüfen und ergänzen.]
          </p>
        </div>
      </div>
    </>
  );
}
