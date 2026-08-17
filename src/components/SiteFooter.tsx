import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-lg font-extrabold tracking-tight text-foreground">
            Bausinger Sabine Dienstleistungsservice
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Gebäudereinigung, Staubschutzwand-Bau und Entrümpelung für private und gewerbliche
            Kunden in Hechingen und im Zollernalbkreis.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Leistungen</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/leistungen" hash="gebaeudereinigung" className="hover:text-foreground">
                Gebäudereinigung
              </Link>
            </li>
            <li>
              <Link to="/leistungen" hash="staubschutzwand" className="hover:text-foreground">
                Staubschutzwand-Bau
              </Link>
            </li>
            <li>
              <Link to="/leistungen" hash="entruempelung" className="hover:text-foreground">
                Entrümpelung
              </Link>
            </li>
            <li>
              <Link to="/ueber-uns" className="hover:text-foreground">
                Über uns
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Kontakt</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Hechingen, Zollernalbkreis</span>
            </li>
            <li>Telefon: [Platzhalter – bitte ergänzen]</li>
            <li>E-Mail: [Platzhalter – bitte ergänzen]</li>
            <li>Adresse: [Platzhalter – bitte ergänzen]</li>
          </ul>
          <Link
            to="/kontakt"
            className="mt-5 inline-flex items-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Jetzt Kontakt aufnehmen
          </Link>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bausinger Sabine Dienstleistungsservice</p>
          <p>Impressum und Datenschutzerklärung: [Platzhalter – bitte ergänzen]</p>
        </div>
      </div>
    </footer>
  );
}
