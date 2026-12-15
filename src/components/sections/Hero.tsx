import { Building2, MapPin, Phone } from "lucide-react";
import { CoolingScene } from "@/components/illustrations/CoolingScene";
import { OpenNow } from "@/components/OpenNow";
import { ButtonLink } from "@/components/ui/Button";
import { Stars } from "@/components/ui/icons";
import { site, telHref } from "@/lib/site";

export function Hero() {
  return (
    <section className="on-dark overflow-hidden bg-navy">
      <div className="shell grid items-center gap-14 pt-14 pb-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 lg:pt-16 lg:pb-28">
        <div className="enter">
          <OpenNow className="eyebrow" />
          <h1 className="t-display mt-6 max-w-[15ch]">
            Reliable AC Repair &amp; Maintenance Services in Dubai
          </h1>
          <span className="rule-gold mt-7" aria-hidden="true" />
          <p className="t-lead mt-6 max-w-[46ch]">
            Keep your home and business comfortable with professional air conditioning repair,
            maintenance and servicing from AC Solutions Dubai.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <ButtonLink
              href={telHref()}
              variant="gold"
              size="lg"
              className="sm:whitespace-nowrap"
              data-cta="hero-call"
            >
              <Phone size={20} aria-hidden="true" />
              <span>
                Call now <span className="tabular">{site.phone.primary.display}</span>
              </span>
            </ButtonLink>
            <ButtonLink
              href="/book"
              variant="outlineDark"
              size="lg"
              className="sm:whitespace-nowrap"
              data-cta="hero-book"
            >
              Book a service
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-col gap-x-10 gap-y-4 border-t border-gold/30 pt-8 text-[0.9375rem] font-medium text-white/85 sm:flex-row sm:flex-wrap sm:items-center">
            <li>
              <a
                href={site.google.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
              >
                <Stars rating={site.google.rating} size={17} />
                <span>
                  <span className="font-bold text-white">{site.google.rating}</span> on Google,{" "}
                  <span className="underline decoration-gold/50 decoration-1 underline-offset-[0.24em] transition-colors duration-300 ease-[var(--ease-out-soft)] group-hover:decoration-gold">
                    {site.google.reviewCount} reviews
                  </span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Building2 size={18} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
              Homes and businesses
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={18} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
              Based in Deira, serving Dubai
            </li>
          </ul>
        </div>

        <CoolingScene className="enter-aside" />
      </div>
    </section>
  );
}
