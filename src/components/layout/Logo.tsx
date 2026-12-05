import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ tone = "dark", onClick }: { tone?: "dark" | "light"; onClick?: () => void }) {
  const color = tone === "light" ? "text-ivory" : "text-ink";
  return (
    <Link href="/" onClick={onClick} className={`group flex items-center gap-3 transition-colors duration-500 ${color}`}>
      <span
        className="flex size-10 items-center justify-center rounded-full border border-current font-serif text-sm tracking-wider transition-colors duration-500 group-hover:border-gold group-hover:text-gold"
        aria-hidden="true"
      >
        ME
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl tracking-wide whitespace-nowrap sm:text-2xl">{site.name}</span>
        <span className="mt-1 text-[0.58rem] tracking-[0.38em] whitespace-nowrap uppercase opacity-70">{site.tagline}</span>
      </span>
    </Link>
  );
}
