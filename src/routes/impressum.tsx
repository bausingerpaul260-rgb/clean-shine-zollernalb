import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { CONTACT } from "@/lib/contact";

const title = "Impressum | Bausinger Sabine Dienstleistungsservice";
const description =
  "Impressum und Anbieterkennzeichnung von Bausinger Sabine Dienstleistungsservice, Am Fürstengarten 17, 72379 Hechingen.";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/impressum" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/impressum" }],
  }),
  component: ImpressumPage,
});

function ImpressumPage() {
  return (
    <>
      <PageHero
        eyebrow="Rechtliches"
        title="Impressum"
        intro="Angaben gemäß § 5 DDG (ehemals § 5 TMG)."
      />
      <div className="container-page max-w-3xl py-16 sm:py-24">
        <div className="space-y-8 text-[15px] leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Anbieter</h2>
            <p className="mt-3">
              {CONTACT.name}
              <br />
              {CONTACT.street}
              <br />
              {CONTACT.city}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Kontakt</h2>
            <p className="mt-3">
              Telefon:{" "}
              <a href={CONTACT.phoneHref} className="text-primary hover:underline">
                {CONTACT.phone}
              </a>
              <br />
              E-Mail:{" "}
              <a href={CONTACT.emailHref} className="break-all text-primary hover:underline">
                {CONTACT.email}
              </a>
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              Weitere Pflichtangaben
            </h2>
            <p className="mt-3">
              Umsatzsteuer-Identifikationsnummer bzw. Steuernummer: [Platzhalter – bitte ergänzen]
              <br />
              Zuständige Aufsichtsbehörde / Kammer, sofern zutreffend: [Platzhalter – bitte ergänzen]
              <br />
              Verantwortlich für den Inhalt: [Platzhalter – bitte ergänzen]
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">Streitschlichtung</h2>
            <p className="mt-3">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
