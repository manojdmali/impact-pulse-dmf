import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function KpiCard({
  label, value, unit, delta, deltaTone = "up", icon: Icon, accent = "cyber", footer,
}: {
  label: string; value: string; unit?: string;
  delta?: string; deltaTone?: "up" | "down" | "neutral";
  icon: LucideIcon; accent?: "cyber" | "saffron" | "success" | "warning";
  footer?: React.ReactNode;
}) {
  const accentMap = {
    cyber: "var(--gradient-cyber)",
    saffron: "var(--gradient-saffron)",
    success: "linear-gradient(135deg, var(--success), oklch(0.7 0.18 175))",
    warning: "linear-gradient(135deg, var(--warning), var(--saffron))",
  } as const;
  return (
    <div className="panel p-5 relative overflow-hidden group">
      <div className="absolute inset-x-0 top-0 h-px opacity-70" style={{ background: accentMap[accent] }} />
      <div className="flex items-start justify-between mb-4">
        <div className="size-8 rounded-md grid place-items-center bg-background/60 border border-border">
          <Icon className="size-4 text-primary" />
        </div>
        {delta && (
          <span className={`text-[10px] font-mono inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${
            deltaTone === "up" ? "text-success bg-success/10" :
            deltaTone === "down" ? "text-danger bg-danger/10" :
            "text-muted-foreground bg-muted/40"
          }`}>
            {deltaTone === "up" ? <ArrowUpRight className="size-3" /> :
             deltaTone === "down" ? <ArrowDownRight className="size-3" /> : null}
            {delta}
          </span>
        )}
      </div>
      <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-muted-foreground mb-1">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <p className="font-display text-3xl font-semibold tracking-tight">{value}</p>
        {unit && <span className="text-xs text-muted-foreground font-mono">{unit}</span>}
      </div>
      {footer && <div className="mt-3 text-[11px] text-muted-foreground">{footer}</div>}
    </div>
  );
}
