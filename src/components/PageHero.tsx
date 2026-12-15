import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { site, telHref, whatsappHref } from "@/lib/site";

type Props = {
  crumbs: Crumb[];
  title: string;
  lead: string;
  /** Show call and WhatsApp buttons. */
  actions?: boolean;
  whatsappMessage?: string;
  bookHref?: string;
  children?: ReactNode;
};

/** Navy header band for every page except the homepage. */
export function PageHero({ crumbs, title, lead, actions, whatsappMessage, bookHref, children }: Props) {
  return (
    <section className="page-hero on-dark bg-navy">
      <div className="shell enter pt-9 pb-16 lg:pt-12 lg:pb-24">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="t-h1 mt-10 max-w-[20ch] lg:mt-14">{title}</h1>
        <span className="rule-gold mt-8" aria-hidden="true" />
        <p className="t-lead mt-7 max-w-[58ch]">{lead}</p>
        {actions && (
          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href={telHref()}
              variant="gold"
              size="lg"
              className="sm:whitespace-nowrap"
              data-cta="page-call"
            >
              <Phone size={20} aria-hidden="true" />
              <span>
                Call now <span className="tabular">{site.phone.primary.display}</span>
              </span>
            </ButtonLink>
            <ButtonLink
              href={whatsappHref(whatsappMessage)}
              variant="white"
              size="lg"
              data-cta="page-whatsapp"
            >
              <WhatsAppIcon className="text-[#128C4B]" />
              WhatsApp us
            </ButtonLink>
            {bookHref && (
              <ButtonLink href={bookHref} variant="outlineDark" size="lg" data-cta="page-book">
                Book a service
              </ButtonLink>
            )}
          </div>
        )}
        {children}
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </section>
  );
}
