import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Gauge, Layers, ShieldCheck, Stethoscope } from "lucide-react";

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import gebaeudereinigungImage from "@/assets/gebaeudereinigung.jpg";
import staubschutzwandPraxisImage from "@/assets/staubschutzwand-praxis-clean.jpg.asset.json";
import staubschutzMedizinFlurImage from "@/assets/staubschutz-medizin-1.jpg.asset.json";
import staubschutzMedizinHalleImage from "@/assets/staubschutz-medizin-2.jpg.asset.json";
import entruempelungImage from "@/assets/entruempelung.jpg";

const title = "Leistungen | Gebäudereinigung, Staubschutzwand & Entrümpelung Hechingen";
const description =
  "Unsere Leistungen im Zollernalbkreis: Gebäudereinigung, Staubschutzwand-Bau – auch für Räume mit unterschiedlichen Luftdruckverhältnissen, Reinraum- und Medizintechnikbereiche – sowie Entrümpelung.";

export const Route = createFileRoute("/leistungen")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/leistungen" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/leistungen" }],
  }),
  component: LeistungenPage,
});

const sections = [
  {
    id: "gebaeudereinigung",
    title: "Gebäudereinigung",
    lead: "Professionelle Reinigung von Gebäuden und Räumlichkeiten für private und gewerbliche Kunden in Hechingen und im Zollernalbkreis.",
    paragraphs: [
      "Wir reinigen Gebäude und einzelne Räumlichkeiten gründlich und nach Absprache. Vor dem ersten Einsatz klären wir gemeinsam, welche Bereiche gereinigt werden sollen, wie oft die Reinigung erfolgen soll und worauf besonders geachtet werden muss.",
      "Auf dieser Grundlage entsteht eine Lösung, die zu Ihrem Objekt passt – von der einmaligen Reinigung bis zur wiederkehrenden Unterhaltsreinigung.",
    ],
    points: [
      "Reinigung von Gebäuden, Büros, Praxen und Wohnräumen",
      "Gründliche und zuverlässige Arbeitsweise",
      "Individuelle Lösungen für private und gewerbliche Kunden",
      "Einmalige Reinigung oder Reinigung nach festem Turnus",
    ],
    image: gebaeudereinigungImage,
    alt: "Reinigungskraft reinigt ein Bürofenster mit einem Abzieher",
  },
  {
    id: "staubschutzwand",
    title: "Staubschutzwand-Bau",
    lead: "Staubschutzwände schützen angrenzende Bereiche zuverlässig vor Staub und Schmutz während Bau-, Renovierungs- und Sanierungsarbeiten.",
    paragraphs: [
      "Wir bauen Staubschutzwände dort auf, wo während der Arbeiten weitergearbeitet, gewohnt oder gearbeitet werden muss. So bleiben angrenzende Räume nutzbar und die Staubbelastung wird deutlich reduziert.",
      "Der Aufbau erfolgt sauber und passgenau auf die jeweilige Situation abgestimmt. Nach Abschluss der Arbeiten bauen wir die Wände auf Wunsch wieder zurück.",
    ],
    points: [
      "Aufbau von Staubschutzwänden nach örtlichen Gegebenheiten",
      "Schutz angrenzender Bereiche bei Bau- und Sanierungsarbeiten",
      "Saubere und professionelle Ausführung",
      "Rückbau nach Abschluss der Arbeiten auf Wunsch",
    ],
    image: staubschutzwandPraxisImage.url,
    alt: "Echtes Projektfoto: Staubschutzwand aus Folie mit Übergangstür und Abdichtung im Treppenhaus eines Gebäudes",
  },
  {
    id: "entruempelung",
    title: "Entrümpelung",
    lead: "Entrümpelung von Wohnungen, Häusern, Kellern, Garagen und Gewerberäumen – strukturiert geplant und zuverlässig durchgeführt.",
    paragraphs: [
      "Vor der Entrümpelung verschaffen wir uns gemeinsam mit Ihnen einen Überblick über den Umfang. Anschließend räumen wir die vereinbarten Bereiche in geordneter Reihenfolge aus.",
      "Gegenstände, die erhalten bleiben sollen, werden nach Absprache berücksichtigt. Nach Möglichkeit erfolgt die Übergabe besenrein.",
    ],
    points: [
      "Wohnungen, Häuser, Keller, Garagen und Gewerberäume",
      "Zuverlässige und strukturierte Durchführung",
      "Absprache, was erhalten bleiben soll",
      "Besenreine Übergabe nach Möglichkeit",
    ],
    image: entruempelungImage,
    alt: "Mitarbeiter trägt Kartons aus einem Keller zu einem Transporter",
  },
] as const;

const specialAreas = [
  {
    icon: Gauge,
    title: "Räume mit unterschiedlichen Luftdruckverhältnissen",
    text: "Individuelle Staubschutzlösungen für Bereiche, in denen angrenzende Räume unterschiedliche Luftdruckverhältnisse aufweisen – je nach Anforderung vor Ort abgestimmt.",
  },
  {
    icon: Layers,
    title: "Abtrennung von Arbeits- und Schutzbereichen",
    text: "Klare Trennung zwischen Arbeitsbereich und weiterhin genutzten Zonen, damit beide Bereiche voneinander abgeschottet bleiben.",
  },
  {
    icon: ShieldCheck,
    title: "Staubschutz bei laufendem Betrieb",
    text: "Lösungen für Objekte, in denen während der Arbeiten weitergearbeitet oder gewohnt wird – mit möglichst geringer Beeinträchtigung des Betriebsablaufs.",
  },
  {
    icon: ShieldCheck,
    title: "Schutz angrenzender und sensibler Bereiche",
    text: "Angrenzende Räume, Technikbereiche und empfindliche Einrichtungen werden nach Absprache gezielt vor Staub und Schmutz geschützt.",
  },
  {
    icon: Layers,
    title: "Renovierungs-, Umbau- und Sanierungsarbeiten",
    text: "Staubschutzwände für Bauphasen jeder Größe – passgenau auf die örtlichen Gegebenheiten aufgebaut und auf Wunsch wieder zurückgebaut.",
  },
  {
    icon: Gauge,
    title: "Sensible Produktions- und Arbeitsbereiche",
    text: "Abschottungen für Produktions- und Arbeitsbereiche, in denen Staub und Partikel besonders zuverlässig ferngehalten werden sollen.",
  },
  {
    icon: Stethoscope,
    title: "Anwendungen im Bereich der Medizintechnik",
    text: "Individuelle Staubschutzlösungen für Anwendungen im Umfeld der Medizintechnik – jeweils nach Rücksprache und Anforderung geplant.",
  },
  {
    icon: ShieldCheck,
    title: "Reinraumbereiche und vergleichbare Umgebungen",
    text: "Lösungen für Reinraumbereiche und vergleichbar sensible Umgebungen, bei denen eine kontrollierte Trennung der Bereiche erforderlich ist.",
  },
] as const;


function LeistungenPage() {
  return (
    <>
      <PageHero
        eyebrow="Leistungen"
        title="Gebäudereinigung, Staubschutzwand-Bau und Entrümpelung"
        intro="Drei klar abgegrenzte Leistungsbereiche für private und gewerbliche Kunden in Hechingen und im Zollernalbkreis. Jeder Auftrag wird vorab besprochen und auf Ihre Situation abgestimmt."
      />

      <div className="container-page py-16 sm:py-24">
        <div className="space-y-20 sm:space-y-28">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <Reveal>
              <div
                className={`grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 ${i % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`}
              >
                <figure className="overflow-hidden rounded-xl border border-border shadow-[var(--shadow-card)]">
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    width={1500}
                    height={2000}
                    className="h-full w-full object-cover"
                  />
                </figure>
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-[15px] font-medium leading-relaxed text-foreground sm:text-base">
                    {s.lead}
                  </p>
                  {s.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </Reveal>
            </section>
          ))}
        </div>
      </div>

      <section
        id="staubschutz-spezial"
        className="scroll-mt-28 border-y border-border bg-foreground/[0.03] dark:bg-foreground/[0.06]"
      >
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Spezialisierte Einsatzbereiche
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-foreground sm:text-3xl lg:text-4xl">
                Staubschutz für anspruchsvolle Bereiche
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Individuelle Staubschutzlösungen für Bauarbeiten, Räume mit unterschiedlichen
                Luftdruckverhältnissen und sensible Bereiche der Medizintechnik.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                In solchen Projekten geht es häufig nicht nur um eine einfache Raumtrennung, sondern
                um eine durchdachte Abschottung und eine kontrollierte Trennung verschiedener
                Bereiche. Wir betrachten die Situation vor Ort und setzen die Abschottung je nach
                Anforderung individuell um.
              </p>
            </div>
            <div className="grid gap-4">
              <figure className="overflow-hidden rounded-xl border border-border shadow-[var(--shadow-lift)]">
                <img
                  src={staubschutzMedizinHalleImage.url}
                  alt="Echtes Projektfoto: großflächige Staubschutzwand aus Folie mit Metallständerwerk in einem technischen Bereich"
                  loading="lazy"
                  width={1600}
                  height={1200}
                  className="h-64 w-full object-cover sm:h-80 lg:h-[24rem]"
                />
              </figure>
              <figure className="overflow-hidden rounded-xl border border-border shadow-[var(--shadow-lift)]">
                <img
                  src={staubschutzMedizinFlurImage.url}
                  alt="Echtes Projektfoto: Staubschutz-Abschottung mit Metallständern und Folie entlang eines Flurs"
                  loading="lazy"
                  width={1200}
                  height={1600}
                  className="h-64 w-full object-cover sm:h-80 lg:h-[24rem]"
                />
              </figure>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialAreas.map((area, i) => (
              <Reveal key={area.title} delay={(i % 4) * 90} className="h-full">
                <div className="card-lift h-full rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-soft text-primary">
                    <area.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-foreground">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Hinweis: Umfang und Ausführung werden für jedes Projekt individuell abgestimmt. Sprechen
            Sie uns gerne an, damit wir Ihre Anforderungen gemeinsam besprechen können.
          </p>
        </div>
      </section>

      <div className="container-page py-16 sm:py-24">
        <div className="rounded-xl border border-border bg-secondary/60 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Sie haben Fragen oder benötigen ein Angebot?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Kontaktieren Sie uns gerne. Wir besprechen Ihr Anliegen und finden eine passende Lösung.
          </p>
          <Link
            to="/kontakt"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Jetzt Kontakt aufnehmen
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
