import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-md py-2 text-center font-semibold leading-tight tracking-[0.01em] transition-colors duration-300 ease-[var(--ease-out-soft)] disabled:opacity-60 disabled:pointer-events-none";

const sizes = {
  md: "min-h-12 px-5 xl:px-6 text-base",
  lg: "min-h-14 px-7 sm:px-8 text-[1.0625rem]",
};

const variants = {
  /** Main action on light backgrounds. */
  primary: "bg-navy text-white hover:bg-blue",
  /** Main action on navy backgrounds. Navy on champagne, 7.8:1. */
  gold: "bg-gold text-navy hover:bg-gold-300",
  /** Secondary action on light backgrounds. Hairline that warms to bronze on hover. */
  outline: "border border-line bg-white text-navy hover:border-bronze",
  /** Secondary action on navy backgrounds. */
  outlineDark: "border border-white/25 text-white hover:border-gold hover:bg-white/5",
  navy: "bg-navy text-white hover:bg-blue",
  white: "bg-white text-navy hover:bg-mist",
};

export type ButtonVariant = keyof typeof variants;

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: keyof typeof sizes = "md",
  className = "",
) {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** A link styled as a button. Internal paths use client-side navigation. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
