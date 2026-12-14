import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { telHref, whatsappHref } from "@/lib/site";

/** Contact actions fixed to the bottom of the screen on phones and tablets. */
export function MobileBar() {
  const item =
    "flex min-h-[3.75rem] flex-1 items-center justify-center gap-2 text-[0.9375rem] font-semibold tracking-[0.01em]";
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-gold/30 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <a href={telHref()} className={`${item} bg-navy text-white`} data-cta="mobile-call">
        <Phone size={18} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
        Call now
      </a>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} border-x border-line text-navy`}
        data-cta="mobile-whatsapp"
      >
        <WhatsAppIcon className="text-whatsapp" />
        WhatsApp
      </a>
      <Link href="/book" className={`${item} text-navy`} data-cta="mobile-book">
        <CalendarCheck size={18} strokeWidth={1.75} aria-hidden="true" className="text-bronze" />
        Book
      </Link>
    </div>
  );
}
