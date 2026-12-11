interface SectionHeadProps {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "dark" | "paper";
  align?: "left" | "center";
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
}: SectionHeadProps) {
  const paper = tone === "paper";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <p className={paper ? "font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-paper-accent" : "eyebrow"}>
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl ${
          paper ? "text-paper-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            paper ? "text-paper-muted" : "text-muted-foreground"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
