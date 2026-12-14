import { ButtonLink } from "@/components/ui/Button";
import { Stars } from "@/components/ui/icons";
import { site } from "@/lib/site";

/**
 * No review text is reproduced here. The figures come from the Google Business Profile
 * and the section sends visitors to Google to read the reviews at the source.
 */
export function GoogleReviews() {
  return (
    <section className="section bg-white" aria-labelledby="reviews-heading">
      <div className="shell">
        <div className="grid items-center gap-12 rounded-lg border border-line p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-20 lg:p-16">
          <div className="lg:border-r lg:border-line lg:pr-20">
            <p className="tabular font-serif text-[5rem] font-medium leading-none tracking-[-0.02em] text-navy lg:text-[6.5rem]">
              {site.google.rating}
            </p>
            <Stars rating={site.google.rating} size={26} className="mt-5" />
            <p className="t-small mt-5 text-slate">
              out of 5, from {site.google.reviewCount} Google reviews
            </p>
          </div>
          <div>
            <h2 id="reviews-heading" className="t-h2 max-w-[20ch]">
              What customers say about us on Google
            </h2>
            <span className="rule-gold mt-7" aria-hidden="true" />
            <p className="t-lead mt-6 max-w-[52ch] text-slate">
              We do not pick favourites and paste them here. Our reviews are on our Google Business
              Profile, where you can read all of them, the good and the critical alike.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.google.profileUrl} data-cta="reviews-google">
                Read our reviews on Google
              </ButtonLink>
            </div>
            <p className="mt-7 text-[0.8438rem] text-slate">
              Rating and review count as shown on Google in {site.google.asOf}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
