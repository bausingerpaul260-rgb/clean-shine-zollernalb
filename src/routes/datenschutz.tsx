import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/PageHero";
import { CONTACT } from "@/lib/contact";

const title = "Datenschutz | Bausinger Sabine Dienstleistungsservice";
const description =
  "Datenschutzhinweise von Bausinger Sabine Dienstleistungsservice: Website-Aufruf, lokal eingebundene Schriftarten, Kontakt per E-Mail und Telefon sowie Ihre Rechte nach der DSGVO.";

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
            <h2 className="font-display text-xl font-bold text-foreground">1. Verantwortliche Stelle</h2>
            <p className="mt-3">
              {CONTACT.name}
              <br />
              {CONTACT.street}
              <br />
              {CONTACT.city}
              <br />
              Telefon: <a className="text-primary hover:underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <br />
              E-Mail: <a className="break-all text-primary hover:underline" href={CONTACT.emailHref}>{CONTACT.email}</a>
            </p>
            <p className="mt-3">An diese Adresse können Sie sich auch mit Fragen zum Datenschutz und zur Ausübung Ihrer Rechte wenden.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">2. Aufruf dieser Website</h2>
            <p className="mt-3">
              Damit die Website an Ihr Gerät ausgeliefert und sicher betrieben werden kann, werden
              beim Aufruf technisch erforderliche Verbindungsdaten verarbeitet. Dazu können
              insbesondere IP-Adresse, Zeitpunkt des Zugriffs, angeforderte Seite oder Datei,
              Browserinformationen und HTTP-Status gehören. Die Verarbeitung erfolgt zur
              Bereitstellung, Stabilität und Sicherheit der Website auf Grundlage von Art. 6 Abs. 1
              lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren Betrieb der Website.
            </p>
            <p className="mt-3">
              Diese Website wird von <strong className="font-semibold text-foreground">Lovable</strong>{" "}
              gehostet und über dessen Infrastruktur ausgeliefert. Lovable verarbeitet die
              Verbindungsdaten dabei in unserem Auftrag, soweit eine Auftragsverarbeitung
              vorliegt. Eine aktuelle Übersicht der von Lovable eingesetzten
              Unterauftragsverarbeiter finden Sie unter{" "}
              <a className="break-all text-primary hover:underline" href="https://trust.lovable.dev/subprocessors" target="_blank" rel="noopener noreferrer">trust.lovable.dev/subprocessors</a>;
              die Datenschutzerklärung von Lovable unter{" "}
              <a className="break-all text-primary hover:underline" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">lovable.dev/privacy</a>.
            </p>
            <p className="mt-3">
              Die Domain dieser Website ist bei der{" "}
              <strong className="font-semibold text-foreground">STRATO GmbH</strong>, Otto-Ostrowski-Straße 7,
              10249 Berlin, registriert. Beim Aufruf der Website über diese Domain wird der Name
              der Domain über das Domain Name System (DNS) in die Adresse des Servers aufgelöst;
              die eigentlichen Inhalte der Website werden ausschließlich über das Hosting von
              Lovable ausgeliefert. Informationen zum Datenschutz bei STRATO finden Sie unter{" "}
              <a className="break-all text-primary hover:underline" href="https://www.strato.de/datenschutz/" target="_blank" rel="noopener noreferrer">strato.de/datenschutz</a>.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">3. Schriftarten</h2>
            <p className="mt-3">
              Diese Website verwendet die Schriftarten „Manrope“ und „Source Sans 3“. Die
              Schriftdateien werden <strong className="font-semibold text-foreground">lokal auf
              unserem Hosting bereitgestellt</strong> und beim Seitenaufruf direkt von dieser
              Website geladen. Es findet <strong className="font-semibold text-foreground">keine
              Verbindung zu Servern von Google oder anderen Schriftanbietern</strong> statt, und es
              werden zu diesem Zweck keine personenbezogenen Daten an Dritte übermittelt.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">4. Kontakt per E-Mail, Telefon und Anfragefeld</h2>
            <p className="mt-3">
              Wenn Sie uns kontaktieren, verarbeiten wir die von Ihnen freiwillig mitgeteilten
              Angaben (z. B. Name, Kontaktdaten und Inhalt der Anfrage), um Ihr Anliegen zu
              beantworten und gegebenenfalls ein Angebot zu erstellen. Grundlage ist Art. 6 Abs. 1
              lit. b DSGVO, soweit es um vorvertragliche Maßnahmen oder einen Vertrag geht; bei
              sonstigen Anfragen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
              Bearbeitung von Anfragen). Pflicht zur Bereitstellung dieser Daten besteht nicht;
              ohne die erforderlichen Kontaktdaten können wir Ihre Anfrage gegebenenfalls nicht
              beantworten.
            </p>
            <p className="mt-3">
              Das Anfragefeld auf der Kontaktseite sendet Ihre Eingaben <strong className="font-semibold text-foreground">nicht
              direkt über diese Website</strong> an uns. Nach dem Ausfüllen wird eine vorausgefüllte
              E-Mail in Ihrem E-Mail-Programm geöffnet; erst wenn Sie diese dort absenden, wird
              Ihre Nachricht über Ihren E-Mail-Anbieter übermittelt. Die Eingaben werden dabei
              nicht als Anfrage auf dieser Website gespeichert. Unsere Empfängeradresse wird bei
              Gmail betrieben; für die Zustellung und Bearbeitung können daher auch unser
              E-Mail-Anbieter sowie die beteiligten E-Mail- und Telekommunikationsanbieter Daten
              verarbeiten. Bitte senden Sie keine besonders sensiblen Angaben über das Anfragefeld.
            </p>
            <p className="mt-3">
              Wir löschen Ihre Anfrage, sobald sie abschließend bearbeitet ist und keine
              gesetzlichen Aufbewahrungspflichten oder berechtigten Gründe für eine weitere
              Aufbewahrung (z. B. zur Geltendmachung von Ansprüchen) bestehen. Kommt ein Vertrag
              zustande, gelten gegebenenfalls gesetzliche Aufbewahrungsfristen für die
              Geschäftsunterlagen.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">5. Cookies und Analyse</h2>
            <p className="mt-3">
              Diese Website setzt <strong className="font-semibold text-foreground">keine
              Marketing- oder Werbedienste</strong> ein. Unser Hosting-Anbieter setzt ein
              technisch notwendiges Cookie. Es stellt sicher, dass jede aufgerufene Seite aus
              derselben Version der Website stammt, enthält keine Informationen über Sie und läuft
              innerhalb von 7 Tagen ab. Rechtsgrundlage ist § 25 Abs. 2 TDDDG sowie Art. 6 Abs. 1
              lit. f DSGVO.
            </p>
            <p className="mt-3">
              Für eine anonyme Besucherstatistik nutzen wir die Analysefunktion von Lovable. Sie
              verwendet keine Cookies, speichert nichts auf Ihrem Gerät, speichert keine
              IP-Adressen und identifiziert Sie nicht. Erfasst werden die aufgerufenen Seiten, von
              welcher Seite Sie gekommen sind, Ihr Land, Browser, Betriebssystem und Gerätetyp,
              die Verweildauer, die Ladegeschwindigkeit der Seiten, Fehler sowie Klicks auf
              Schaltflächen und Links. Klicks und andere Aktionen erfassen wir für alle
              Besucher, sofern Ihr Browser kein „Global Privacy Control“-Signal sendet.
              Detaillierte Daten werden 90 Tage, tägliche Zusammenfassungen ein Jahr gespeichert.
              Lovable erhebt diese Daten für uns; wie Lovable damit umgeht, erklärt die{" "}
              <a className="text-primary hover:underline" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Lovable</a>.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
              Verbesserung unseres Angebots).
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">6. Ihre Rechte</h2>
            <p className="mt-3">
              Sie haben nach Maßgabe der gesetzlichen Voraussetzungen das Recht auf Auskunft
              (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
              Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Soweit eine Verarbeitung
              auf Art. 6 Abs. 1 lit. f DSGVO beruht, können Sie aus Gründen, die sich aus Ihrer
              besonderen Situation ergeben, widersprechen (Art. 21 DSGVO). Eine erteilte
              Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen; die
              Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt. Wir treffen
              keine ausschließlich automatisierten Entscheidungen einschließlich Profiling nach
              Art. 22 DSGVO.
            </p>
            <p className="mt-3">
              Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77
              DSGVO), insbesondere beim Landesbeauftragten für den Datenschutz und die
              Informationsfreiheit Baden-Württemberg. Informationen zur Beschwerde finden Sie
              unter{" "}<a className="text-primary hover:underline" href="https://www.baden-wuerttemberg.datenschutz.de/" target="_blank" rel="noopener noreferrer">baden-wuerttemberg.datenschutz.de</a>.
            </p>
          </section>
          <p className="border-t border-border pt-6 text-sm">
            Diese Erklärung beschreibt die derzeit im Website-Code erkennbaren Vorgänge. Die
            Angaben zum Hosting beruhen auf der Dokumentation von Lovable. Eine
            individuelle rechtliche Prüfung wird dadurch nicht ersetzt.
          </p>
        </div>
      </div>
    </>
  );
}
