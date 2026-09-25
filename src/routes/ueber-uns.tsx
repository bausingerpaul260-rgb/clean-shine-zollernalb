import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Handshake, MapPin, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import heroImage from "@/assets/hero.jpg";

const title = "Über uns | Bausinger Sabine Dienstleistungsservice Hechingen";
const description =
  "Bausinger Sabine Dienstleistungsservice ist ein regionaler Dienstleistungsbetrieb aus Hechingen: zuverlässig, sorgfältig, persönlich und kundenorientiert im Zollernalbkreis.";

export const Route = createFileRoute("/ueber-uns")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/ueber-uns" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/ueber-uns" }],
  }),
  component: UeberUnsPage,
});

const values = [
  {
    icon: ShieldCheck,
    title: "Zuverlässig",
    text: "Termine und Absprachen werden eingehalten. Wenn sich etwas ändert, erfahren Sie es rechtzeitig.",
  },
  {
    icon: CheckCircle2,
    title: "Sorgfältig",
    text: "Wir arbeiten gründlich und achten darauf, dass Ihre Räumlichkeiten ordentlich hinterlassen werden.",
  },
  {
    icon: Handshake,
    title: "Persönlich",
    text: "Sie sprechen direkt mit uns – ohne Umwege und mit klaren, verständlichen Absprachen.",
  },
  {
    icon: MapPin,
    title: "Regional",
    text: "Wir sind in Hechingen und im Zollernalbkreis zu Hause und dort für unsere Kundinnen und Kunden im Einsatz.",
  },
] as const;

function UeberUnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Über uns"
        title="Bausinger Sabine Dienstleistungsservice"
        intro="Ein regionaler Dienstleistungsbetrieb aus Hechingen im Zollernalbkreis – mit Gebäudereinigung, Staubschutzwand-Bau und Entrümpelung für private und gewerbliche Kunden."
      />

      <section className="container-page py-16 sm:py-24">
        <Reveal>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              Persönlich, sorgfältig und in der Region verwurzelt
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Bausinger Sabine Dienstleistungsservice steht für Dienstleistungen rund um Sauberkeit
              und Ordnung. Wir übernehmen die Reinigung von Gebäuden und Räumlichkeiten, bauen
              Staubschutzwände bei Bau- und Sanierungsarbeiten auf und entrümpeln Wohnungen, Häuser,
              Keller, Garagen und Gewerberäume.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Uns ist wichtig, dass Sie wissen, woran Sie sind. Deshalb sprechen wir vorab in Ruhe
              über Ihr Anliegen, klären den Umfang und stimmen den Ablauf ab. Während der Arbeiten
              bleiben wir ansprechbar, damit Rückfragen kurzfristig geklärt werden können.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Als regionaler Betrieb sind uns kurze Wege und ein verlässliches Miteinander wichtig.
              Wir möchten, dass Sie uns weiterempfehlen – weil die Arbeit stimmt und der Umgang
              angenehm war.
            </p>
            <Link
              to="/kontakt"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Jetzt Kontakt aufnehmen
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <figure className="overflow-hidden rounded-xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={heroImage}
              alt="Heller, frisch gereinigter Eingangsbereich eines Gebäudes"
              loading="lazy"
              width={1920}
              height={1088}
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
        </Reveal>
      </section>

      <section className="border-t border-border bg-secondary/50 py-16 sm:py-24">
        <div className="container-page">
          <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Was uns wichtig ist
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90} className="h-full">
                <div className="card-lift h-full rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-soft">
                    <v.icon className="h-5 w-5 text-primary" />
                  </span>
                  <p className="mt-4 font-display text-base font-bold text-card-foreground">
                    {v.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
