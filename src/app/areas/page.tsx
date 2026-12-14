import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { AreaImage } from "@/components/AreaImage";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { areaPath, areas, areaShortName } from "@/content/areas";
import { pageMetadata } from "@/lib/seo";
import { addressOneLine } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Areas We Serve in Dubai | AC Repair & Maintenance",
  description:
    "AC Solutions Dubai serves Dubai from Naif, Deira: Downtown, Business Bay, Jumeirah, Al Barsha, JVC, JLT, Dubai Marina, Palm Jumeirah and more.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Areas", path: "/areas" }]}
        title="Areas we serve in Dubai"
        lead="We are based in Naif, Deira, and work across the city. Each area page describes the buildings and cooling systems typical there, and what to tell us when you book."
        actions
        bookHref="/book"
      />
      <section className="section bg-white">
        <div className="shell">
          <p className="flex max-w-[60ch] gap-3.5 rounded-lg border border-line border-l-2 border-l-gold bg-mist p-7 text-[0.9688rem]">
            <MapPin size={20} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze" />
            <span>
              <span className="font-semibold text-navy">Our workshop: </span>
              {addressOneLine}. If your area is not listed below, call us and ask.
            </span>
          </p>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={areaPath(a.slug)}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-line transition-colors duration-500 ease-[var(--ease-out-soft)] hover:border-gold"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-navy">
                    <AreaImage
                      area={a}
                      sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="t-h3 text-navy transition-colors duration-500 ease-[var(--ease-out-soft)] group-hover:text-bronze">
                      {areaShortName(a)}
                    </span>
                    <span className="t-small mt-3 block text-slate">{a.blurb}</span>
                    <span className="mt-6 block text-[0.9375rem] font-semibold text-navy underline decoration-bronze/50 decoration-1 underline-offset-[0.24em] transition-colors duration-500 ease-[var(--ease-out-soft)] group-hover:decoration-bronze">
                      AC services in {areaShortName(a)}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
