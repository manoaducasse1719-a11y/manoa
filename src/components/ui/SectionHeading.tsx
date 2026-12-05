import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  tone?: "dark" | "light";
};

export function SectionHeading({ eyebrow, title, intro, align = "left", as: Tag = "h2", tone = "dark" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow flex items-center gap-4 ${centered ? "justify-center" : ""} ${tone === "light" ? "text-gold!" : ""}`}>
        <span className="gold-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <Tag
        className={`mt-6 font-serif text-4xl leading-[1.08] font-light sm:text-5xl lg:text-[3.5rem] ${tone === "light" ? "text-ivory" : "text-ink"}`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed ${tone === "light" ? "text-ivory/75" : "text-taupe"}`}>{intro}</p>
      )}
    </div>
  );
}
