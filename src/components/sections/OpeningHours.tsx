import { site } from "@/config/site";
import { formatHours } from "@/lib/hours";

/** Tableau des horaires d'ouverture. */
export function OpeningHours({ className = "" }: { className?: string }) {
  return (
    <dl className={`divide-y divide-ink/10 border-y border-ink/10 ${className}`}>
      {site.hours.map((h) => (
        <div key={h.day} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
          <dt className="text-ink">{h.day}</dt>
          <dd className={h.opens ? "text-ink" : "text-taupe italic"}>{formatHours(h.opens, h.closes)}</dd>
        </div>
      ))}
    </dl>
  );
}
