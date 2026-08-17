import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <a
          href="tel:"
          aria-label="Anrufen (Telefonnummer folgt)"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
        >
          <Phone className="h-4 w-4" />
          Anrufen
        </a>
        <Link
          to="/kontakt"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-3 text-sm font-semibold text-foreground"
        >
          <Mail className="h-4 w-4" />
          Nachricht
        </Link>
      </div>
    </div>
  );
}
