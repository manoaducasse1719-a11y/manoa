"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { bookingHref } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Ferme le menu mobile à chaque changement de page.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;
  const tone = solid ? "dark" : "light";
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-elegant ${
        solid ? "bg-ivory/92 py-3 shadow-[0_1px_0_rgba(20,20,20,0.08)] backdrop-blur-md" : "bg-transparent py-5 sm:py-6"
      }`}
    >
      <div className="container-site flex items-center justify-between gap-6">
        <Logo tone={tone} onClick={() => setOpen(false)} />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-9">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-2 text-[0.72rem] tracking-[0.22em] uppercase transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 ${
                    solid ? "text-ink hover:text-gold-dark" : "text-ivory/90 hover:text-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={bookingHref}
            className={`hidden px-6 py-3 text-[0.68rem] whitespace-nowrap font-medium tracking-[0.22em] uppercase transition-colors duration-500 sm:inline-flex ${
              solid ? "bg-ink text-ivory hover:bg-gold-dark" : "border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink"
            }`}
          >
            Prendre rendez-vous
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`relative flex size-11 items-center justify-center xl:hidden ${tone === "light" ? "text-ivory" : "text-ink"}`}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-elegant ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span aria-hidden="true" className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-elegant ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 -z-10 flex flex-col bg-ink transition-[opacity,visibility] duration-500 ease-elegant xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        inert={!open}
      >
        <nav aria-label="Navigation mobile" className="container-site flex flex-1 flex-col justify-center pt-24">
          <ul className="space-y-2">
            {site.nav.map((item, i) => (
              <li
                key={item.href}
                className={`transition-[opacity,transform] duration-700 ease-elegant ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block py-2 font-serif text-4xl font-light text-ivory transition-colors hover:text-gold aria-[current=page]:text-gold sm:text-5xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 border-t border-ivory/15 pt-8">
            <Link
              href={bookingHref}
              onClick={() => setOpen(false)}
              className="inline-flex bg-gold px-8 py-4 text-[0.72rem] font-medium tracking-[0.24em] text-ink uppercase transition-colors hover:bg-ivory"
            >
              Prendre rendez-vous
            </Link>
            <p className="mt-8 flex flex-col gap-2 text-sm text-ivory/60">
              <a href={`tel:${site.contact.phoneHref}`} className="hover:text-gold">{site.contact.phone}</a>
              <a href={`mailto:${site.contact.email}`} className="hover:text-gold">{site.contact.email}</a>
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
