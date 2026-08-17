import { Mail, Phone } from "lucide-react";

import { CONTACT } from "@/lib/contact";

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <a
          href={CONTACT.phoneHref}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
        >
          <Phone className="h-4 w-4" />
          Jetzt anrufen
        </a>
        <a
          href={CONTACT.emailHref}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-3 text-sm font-semibold text-foreground"
        >
          <Mail className="h-4 w-4" />
          E-Mail schreiben
        </a>
      </div>
    </div>
  );
}
