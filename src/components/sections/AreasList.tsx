import Link from "next/link";
import { MapPin } from "lucide-react";
import { AreaImage } from "@/components/AreaImage";
import { areas, areaPath, areaShortName, featuredAreas } from "@/content/areas";
import { addressOneLine } from "@/lib/site";

export function AreasList() {
  return (
    <section className="section bg-mist" aria-labelledby="areas-heading">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-24">
          <div>
            <h2 id="areas-heading" className="t-h2">
              Where we work in Dubai
            </h2>
            <span className="rule-gold mt-7" aria-hidden="true" />
            <p className="t-lead mt-6 text-slate">
              Every part of the city cools its buildings differently. Old Deira runs on window units
              and splits. The towers of Downtown and the Marina run on chilled water. We work on both.
            </p>
          </div>
          <p className="flex gap-3.5 border-l border-gold/50 pl-5 text-[0.9375rem] text-ink">
            <MapPin size={20} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze" />
            <span>
              <span className="font-semibold text-navy">Our workshop</span>
              <br />
              {addressOneLine}
            </span>
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredAreas.map((a) => (
            <li key={a.slug}>
              <Link
                href={areaPath(a.slug)}
                className="group block h-full overflow-hidden rounded-lg border border-line bg-white transition-colors duration-500 ease-[var(--ease-out-soft)] hover:border-gold"
              >
                <div className="aspect-[16/10] overflow-hidden bg-navy">
                  <AreaImage area={a} sizes="(min-width: 1024px) 288px, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="p-6">
                  <span className="block font-semibold text-navy transition-colors duration-500 ease-[var(--ease-out-soft)] group-hover:text-bronze">
                    {areaShortName(a)}
                  </span>
                  <span className="t-small mt-2 block text-slate">{a.blurb}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/areas" className="link mt-10 inline-block">
          All {areas.length} service areas
        </Link>
      </div>
    </section>
  );
}
