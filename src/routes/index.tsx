import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Mail,
  MapPin,
  PanelsTopLeft,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import { CONTACT } from "@/lib/contact";
import { Reveal } from "@/components/Reveal";
import heroImage from "@/assets/hero.jpg";
import gebaeudereinigungImage from "@/assets/gebaeudereinigung.jpg";
import staubschutzwandImage from "@/assets/staubschutzwand-praxis-clean.jpg.asset.json";
import entruempelungImage from "@/assets/entruempelung.jpg";


const title = "Dienstleistungsservice Hechingen | Gebäudereinigung & Entrümpelung";
const description =
  "Bausinger Sabine Dienstleistungsservice aus Hechingen: Gebäudereinigung, Staubschutzwand-Bau und Entrümpelung im Zollernalbkreis – zuverlässig, sorgfältig, persönlich.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: CONTACT.name,
          description,
          telephone: CONTACT.phone,
          email: CONTACT.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: CONTACT.street,
            postalCode: "72379",
            addressLocality: "Hechingen",
            addressRegion: "Baden-Württemberg",
            addressCountry: "DE",
          },
          areaServed: ["Hechingen", "Zollernalbkreis"],

          makesOffer: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gebäudereinigung" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Staubschutzwand-Bau" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Entrümpelung" } },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const services = [
  {
    icon: Sparkles,
    title: "Gebäudereinigung",
    text: "Professionelle Reinigung von Gebäuden und Räumlichkeiten – gründlich, zuverlässig und mit individuellen Lösungen für private und gewerbliche Kunden.",
    image: gebaeudereinigungImage,
    alt: "Reinigungskraft reinigt ein Bürofenster mit einem Abzieher",
    hash: "gebaeudereinigung",
  },
  {
    icon: PanelsTopLeft,
    title: "Staubschutzwand-Bau",
    text: "Aufbau von Staubschutzwänden zum Schutz angrenzender Bereiche bei Bau-, Renovierungs- und Sanierungsarbeiten – sauber und professionell ausgeführt.",
    image: staubschutzwandImage.url,
    alt: "Echtes Projektfoto: Staubschutzwand mit Übergangstür im Treppenhaus eines Gebäudes",
    hash: "staubschutzwand",
  },
  {
    icon: Truck,
    title: "Entrümpelung",
    text: "Entrümpelung von Wohnungen, Häusern, Kellern, Garagen und Gewerberäumen – strukturiert durchgeführt und nach Möglichkeit besenrein übergeben.",
    image: entruempelungImage,
    alt: "Mitarbeiter trägt Kartons aus einem Keller zu einem Transporter",
    hash: "entruempelung",
  },
] as const;

const benefits = [
  {
    icon: ShieldCheck,
    title: "Zuverlässig",
    text: "Vereinbarte Termine und Absprachen werden eingehalten – darauf können Sie sich verlassen.",
  },
  {
    icon: CheckCircle2,
    title: "Sorgfältig",
    text: "Saubere, gründliche Ausführung und ein aufmerksamer Umgang mit Ihren Räumlichkeiten.",
  },
  {
    icon: Handshake,
    title: "Persönlich",
    text: "Direkter Kontakt, klare Absprachen und Lösungen, die zu Ihrer Situation passen.",
  },
  {
    icon: Building2,
    title: "Privat & gewerblich",
    text: "Ob Wohnung, Haus oder Gewerbeobjekt – die Leistungen werden auf den Auftrag abgestimmt.",
  },
] as const;

function Index() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroImage}
          alt="Heller, frisch gereinigter Eingangsbereich eines Gebäudes"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/78" />
        <div className="container-page relative py-20 sm:py-28 lg:py-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-background/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-background">
            <MapPin className="h-3.5 w-3.5" />
            Hechingen · Zollernalbkreis
          </p>
          <h1 className="animate-hero mt-6 max-w-4xl font-display text-3xl font-extrabold leading-[1.1] text-background sm:text-5xl lg:text-6xl">
            Zuverlässiger Dienstleistungsservice in Hechingen und im Zollernalbkreis
          </h1>
          <p className="mt-5 text-base font-medium text-background/85 sm:text-xl">
            Gebäudereinigung · Staubschutzwand-Bau · Entrümpelung
          </p>
          <div className="animate-hero-delayed mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Jetzt Kontakt aufnehmen
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/leistungen"
              className="inline-flex items-center justify-center rounded-md border border-background/40 px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-background/10"
            >
              Unsere Leistungen
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Über uns
            </p>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              Ein regionaler Dienstleistungsbetrieb aus Hechingen
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Bausinger Sabine Dienstleistungsservice ist ein regionaler Dienstleistungsbetrieb im
              Zollernalbkreis. Wir übernehmen Gebäudereinigung, den Aufbau von Staubschutzwänden und
              Entrümpelungen – für private Haushalte ebenso wie für Gewerbekunden.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Uns ist wichtig, dass Absprachen verlässlich eingehalten werden und Sie am Ende ein
              sauberes, ordentliches Ergebnis übergeben bekommen. Jeder Auftrag wird vorab
              besprochen, damit Umfang und Ablauf für beide Seiten klar sind.
            </p>
            <Link
              to="/ueber-uns"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Mehr über uns erfahren
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Vorteile blenden gestaffelt ein */}
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 90} className="h-full">
                <div className="card-lift h-full rounded-lg border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                  <b.icon className="h-6 w-6 text-primary" />
                  <p className="mt-4 font-display text-base font-bold text-card-foreground">
                    {b.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50 py-16 sm:py-24">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Leistungen
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Drei Leistungsbereiche aus einer Hand
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} className="h-full">
              <article
                className="card-lift group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-card)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    width={1280}
                    height={864}
                    className="img-zoom h-48 w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-soft">
                    <s.icon className="h-5 w-5 text-primary" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-card-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                  <Link
                    to="/leistungen"
                    hash={s.hash}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Details ansehen
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <Reveal>
        <div className="rounded-xl border border-border bg-card p-8 shadow-[var(--shadow-card)] sm:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-soft">
                <MapPin className="h-5 w-5 text-primary" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-card-foreground sm:text-3xl">
                Unser Einsatzgebiet
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Wir sind in Hechingen und im Zollernalbkreis für Sie im Einsatz. Ob Privathaushalt,
                Verwaltung, Praxis oder Gewerbeobjekt – sprechen Sie uns einfach auf Ihr Vorhaben an.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Gebäudereinigung Hechingen",
                "Gebäudereinigung Zollernalbkreis",
                "Entrümpelung Hechingen",
                "Entrümpelung Zollernalbkreis",
                "Staubschutzwand Hechingen",
                "Staubschutzwand Zollernalbkreis",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-4 py-3 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Reveal>
      </section>

      <section className="border-t border-border bg-primary">
        <div className="container-page flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-primary-foreground sm:text-3xl">
              Sie benötigen zuverlässige Unterstützung?
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-primary-foreground/85">
              Ob Gebäudereinigung, Staubschutzwand-Bau oder Entrümpelung – Bausinger Sabine
              Dienstleistungsservice unterstützt Sie zuverlässig in Hechingen und im Zollernalbkreis.
              Kontaktieren Sie uns gerne für Ihre Anfrage.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-primary-foreground/85">
              <li>
                {CONTACT.street} · {CONTACT.city}
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="hover:underline">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="break-all hover:underline">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
            >
              <Phone className="h-4 w-4" />
              Jetzt anrufen
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <Mail className="h-4 w-4" />
              E-Mail schreiben
            </a>
            <Link
              to="/kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Jetzt Anfrage senden
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
