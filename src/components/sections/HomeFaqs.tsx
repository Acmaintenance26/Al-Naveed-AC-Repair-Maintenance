import { FaqList } from "@/components/FaqList";
import { homeFaqs } from "@/content/faqs";
import { site, telHref, whatsappHref } from "@/lib/site";

export function HomeFaqs() {
  return (
    <section className="section bg-mist" aria-labelledby="faq-heading">
      <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <h2 id="faq-heading" className="t-h2">
            Questions we are asked most
          </h2>
          <span className="rule-gold mt-7" aria-hidden="true" />
          <p className="t-lead mt-6 text-slate">
            If yours is not here, ask us directly. Call{" "}
            <a href={telHref()} className="link tabular whitespace-nowrap">
              {site.phone.primary.display}
            </a>{" "}
            or{" "}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link">
              send a WhatsApp message
            </a>
            .
          </p>
        </div>
        <div className="rounded-lg border border-line bg-white px-6 sm:px-10">
          <FaqList faqs={homeFaqs} name="home-faq" />
        </div>
      </div>
    </section>
  );
}
