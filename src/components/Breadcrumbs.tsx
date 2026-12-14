import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Crumb } from "@/lib/schema";

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem] font-medium tracking-[0.02em] text-white/65">
        <li>
          <Link
            href="/"
            className="transition-colors duration-300 ease-[var(--ease-out-soft)] hover:text-gold-300"
          >
            Home
          </Link>
        </li>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" className="text-gold/60" />
              {last ? (
                <span aria-current="page" className="text-white/90">
                  {c.name}
                </span>
              ) : (
                <Link
                  href={c.path}
                  className="transition-colors duration-300 ease-[var(--ease-out-soft)] hover:text-gold-300"
                >
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
