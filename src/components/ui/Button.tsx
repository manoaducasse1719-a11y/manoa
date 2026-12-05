import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";

type Variant = "primary" | "outline" | "light" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-gold-dark",
  outline: "border border-ink text-ink hover:bg-ink hover:text-ivory",
  light: "border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink",
  ghost: "text-ink underline-offset-8 hover:text-gold-dark hover:underline px-0!",
};

export const buttonClass = (variant: Variant = "primary", extra = "") =>
  `inline-flex items-center justify-center gap-3 px-8 py-4 text-[0.72rem] font-medium tracking-[0.24em] uppercase transition-colors duration-500 ease-elegant ${variants[variant]} ${extra}`;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const isExternal = /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

/** Destination des boutons « Prendre rendez-vous ». */
export const bookingHref = site.bookingUrl ?? "/contact#formulaire";

export function BookingButton({ variant = "primary", className = "" }: { variant?: Variant; className?: string }) {
  return (
    <ButtonLink href={bookingHref} variant={variant} className={className}>
      Prendre rendez-vous
    </ButtonLink>
  );
}
