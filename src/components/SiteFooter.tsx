import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { CONTACT } from "@/lib/contact";
import logoMark from "@/assets/logo-mark.png";

const pages = [
  { to: "/", label: "Startseite" },
  { to: "/leistungen", label: "Leistungen" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/kontakt", label: "Kontakt" },
  { to: "/impressum", label: "Impressum" },
  { to: "/datenschutz", label: "Datenschutz" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logoMark}
              alt="Logo Bausinger Sabine Dienstleistungsservice"
              loading="lazy"
              width={816}
              height={816}
              className="h-10 w-10 object-contain"
            />
            <p className="font-display text-lg font-extrabold tracking-tight text-foreground">
              {CONTACT.name}
            </p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Gebäudereinigung, Staubschutzwand-Bau und Entrümpelung für private und gewerbliche
            Kunden in Hechingen und im Zollernalbkreis.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Kontakt</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {CONTACT.street} · {CONTACT.city}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={CONTACT.phoneHref} className="hover:text-foreground">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={CONTACT.emailHref} className="break-all hover:text-foreground">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Seiten</p>
          <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-muted-foreground">
            {pages.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="hover:text-foreground">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={CONTACT.phoneHref}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Phone className="h-4 w-4" />
            Jetzt anrufen
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {CONTACT.name}
        </div>
      </div>
    </footer>
  );
}
