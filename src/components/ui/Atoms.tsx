import { ReactNode } from "react";

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 text-xs uppercase tracking-[0.12em] text-text-soft transition-colors hover:border-accent/60 hover:text-accent">
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="block text-xs font-medium uppercase tracking-[0.2em] text-accent">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-4xl leading-[1.05] text-text-primary sm:text-5xl md:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export function StatusBadge({ status }: { status: "in-progress" | "complete" }) {
  if (status === "in-progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] uppercase tracking-wider text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-wider text-text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-text-muted" aria-hidden="true" />
      Certified
    </span>
  );
}
