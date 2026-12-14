import Link from "next/link";
import { ServiceArt } from "@/components/illustrations/ServiceArt";
import { ServiceIcon } from "@/components/ServiceIcon";
import { featuredServices, servicePath, type Service } from "@/content/services";

export function ServiceCard({
  service,
  heading: Heading = "h3",
  showArt = false,
}: {
  service: Service;
  /** Use "h2" where the cards sit directly under the page title. */
  heading?: "h2" | "h3";
  /** Show the drawn illustration for the service above the title, in place of the small icon. */
  showArt?: boolean;
}) {
  return (
    <article className="group relative flex flex-col rounded-lg border border-line bg-white p-8 transition-colors duration-500 ease-[var(--ease-out-soft)] hover:border-gold lg:p-9">
      {showArt ? (
        <ServiceArt name={service.icon} className="block h-auto w-full rounded-md" />
      ) : (
        <ServiceIcon name={service.icon} size={30} strokeWidth={1.5} className="text-blue" />
      )}
      <Heading className="t-h3 mt-7">
        <Link
          href={servicePath(service.slug)}
          className="after:absolute after:inset-0 after:rounded-lg"
        >
          {service.name}
        </Link>
      </Heading>
      <p className="t-small mt-3.5 flex-1 text-slate">{service.summary}</p>
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6 text-[0.9375rem] font-semibold transition-colors duration-500 ease-[var(--ease-out-soft)] group-hover:border-gold/40">
        <span
          className="text-navy underline decoration-bronze/50 decoration-1 underline-offset-[0.24em] transition-colors duration-500 ease-[var(--ease-out-soft)] group-hover:decoration-bronze"
          aria-hidden="true"
        >
          Learn more
        </span>
        <Link
          href={`/book?service=${service.slug}`}
          className="relative z-10 rounded-sm text-slate underline decoration-line decoration-1 underline-offset-[0.24em] transition-colors duration-500 ease-[var(--ease-out-soft)] hover:text-navy hover:decoration-bronze"
        >
          Enquire<span className="sr-only"> about {service.name}</span>
        </Link>
      </div>
    </article>
  );
}

export function ServicesGrid() {
  return (
    <section className="section bg-mist" aria-labelledby="services-heading">
      <div className="shell">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <h2 id="services-heading" className="t-h2">
              Air conditioning services for homes and businesses
            </h2>
            <span className="rule-gold mt-7" aria-hidden="true" />
            <p className="t-lead mt-6 text-slate">
              From a unit that has stopped cooling to a full maintenance contract. Choose a service
              to see what it covers.
            </p>
          </div>
          <Link href="/services" className="link shrink-0">
            See all nine services
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {featuredServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
