"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { bookingHref } from "@/components/ui/Button";

/**
 * Barre de réservation fixée en bas de l'écran sur mobile.
 * Elle apparaît après le premier écran, et se masque sur la page contact
 * (où le formulaire est déjà présent).
 */
export function MobileBookingBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/contact")) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-ink/10 bg-ivory/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-500 ease-elegant sm:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      inert={!visible}
    >
      <Link
        href={bookingHref}
        className="flex flex-1 items-center justify-center bg-ink py-3.5 text-[0.7rem] font-medium tracking-[0.22em] text-ivory uppercase"
      >
        Prendre rendez-vous
      </Link>
      <a
        href={`tel:${site.contact.phoneHref}`}
        className="flex w-14 items-center justify-center border border-ink/20 text-ink"
        aria-label={`Appeler le salon au ${site.contact.phone}`}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
      </a>
    </div>
  );
}
