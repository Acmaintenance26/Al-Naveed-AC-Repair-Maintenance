import { CircleAlert } from "lucide-react";

/** Shown only when draft preview is switched on. Never appears in production. */
export function DraftNotice() {
  return (
    <p className="flex gap-3.5 rounded-lg border border-gold bg-[#FBF7EF] p-6 text-[0.9375rem] text-[#5C4400]">
      <CircleAlert size={20} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
      <span>
        <strong>Draft preview.</strong> This article has not been approved by AC Solutions Dubai and is
        hidden from the public site and from search engines until it is.
      </span>
    </p>
  );
}
