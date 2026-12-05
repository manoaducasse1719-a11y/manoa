/** Mention visible signalant un contenu fictif de démonstration. */
export function DemoBadge({ children = "Exemple de démonstration", className = "" }: { children?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-gold/50 px-3 py-1 text-[0.65rem] font-medium tracking-[0.2em] text-gold-dark uppercase ${className}`}
    >
      <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
      {children}
    </span>
  );
}
