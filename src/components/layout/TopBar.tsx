import { Clock, Mail, MapPin } from "lucide-react";
import { mailHref, site, telHref } from "@/lib/site";

/** Slim utility bar above the header. Desktop only; phones get the sticky contact bar. */
export function TopBar() {
  return (
    <aside
      aria-label="Opening hours and contact details"
      className="hidden border-b border-gold/20 bg-navy text-[0.8125rem] font-medium tracking-[0.02em] text-white/75 lg:block"
    >
      <div className="shell flex h-11 items-center justify-between gap-6">
        <span className="flex items-center gap-2.5">
          <Clock size={14} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
          {site.hours.summary}
        </span>
        <div className="flex items-center gap-8">
          <span className="flex items-center gap-2.5">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
            Naif, Deira, Dubai
          </span>
          <a
            href={mailHref}
            className="flex items-center gap-2.5 transition-colors duration-300 ease-[var(--ease-out-soft)] hover:text-gold-300"
          >
            <Mail size={14} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
            {site.email}
          </a>
          <a
            href={telHref()}
            className="tabular transition-colors duration-300 ease-[var(--ease-out-soft)] hover:text-gold-300"
          >
            {site.phone.primary.display}
          </a>
        </div>
      </div>
    </aside>
  );
}
