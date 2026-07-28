import { LucideIcon } from "lucide-react";

export function ImagePlaceholder({
  icon: Icon,
  label,
  className = "",
}: {
  icon: LucideIcon;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-bg-tertiary text-text-muted ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <Icon className="h-8 w-8 text-text-muted" strokeWidth={1.25} aria-hidden="true" />
      <span className="text-xs uppercase tracking-[0.15em]">{label}</span>
    </div>
  );
}
