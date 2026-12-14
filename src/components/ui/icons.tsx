import type { SVGProps } from "react";

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.25 8.25-8.25ZM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.46Z" />
    </svg>
  );
}

/** Brand mark: three lines of moving air, champagne on a navy tile with a gold hairline. */
export function LogoMark({ size = 40, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="4" fill="#0B1426" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="3.5" fill="none" stroke="#C5A46D" strokeOpacity="0.55" />
      <g fill="none" stroke="#C5A46D" strokeWidth="1.9" strokeLinecap="round">
        <path d="M9 13.5c3.7-2.6 7.3-2.6 11 0s7.3 2.6 11 0" />
        <path d="M9 20.5c3.7-2.6 7.3-2.6 11 0s7.3 2.6 11 0" opacity=".8" />
        <path d="M9 27.5c3.7-2.6 7.3-2.6 11 0s7.3 2.6 11 0" opacity=".55" />
      </g>
    </svg>
  );
}

/** Five stars with a fractional fill, e.g. 4.5. */
export function Stars({ rating, size = 18, className = "" }: { rating: number; size?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  const star = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6z";
  const row = (fill: string) => (
    <svg viewBox="0 0 100 20" width={size * 5} height={size} fill={fill} aria-hidden="true">
      {[0, 20, 40, 60, 80].map((x) => (
        <path key={x} d={star} transform={`translate(${x} 0)`} />
      ))}
    </svg>
  );
  return (
    <span className={`relative inline-block align-middle ${className}`} style={{ width: size * 5, height: size }}>
      <span className="absolute inset-0">{row("#DCE5EF")}</span>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        {row("#C5A46D")}
      </span>
    </span>
  );
}
