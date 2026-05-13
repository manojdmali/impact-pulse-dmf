import { createFileRoute } from "@tanstack/react-router";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import { Users, GraduationCap, Stethoscope, Droplets } from "lucide-react";

export const Route = createFileRoute("/impact")({
  head: () => ({ meta: [{ title: "Impact · DMF Command Center" }] }),
  component: () => {
    const outcomes = [
      { label: "Households with piped water", before: 38, after: 71 },
      { label: "School attendance (mining wards)", before: 64, after: 86 },
      { label: "Institutional deliveries", before: 71, after: 92 },
      { label: "MGNREGA + DMF livelihood days", before: 42, after: 78 },
      { label: "Forest cover restoration index", before: 51, after: 64 },
    ];
    return (
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        <div>
          <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Outcomes</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Welfare Impact Index</h1>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard label="Beneficiaries" value="24.8" unit="L" icon={Users} accent="cyber" />
          <KpiCard label="Students Reached" value="1.84" unit="L" icon={GraduationCap} accent="saffron" />
          <KpiCard label="Health Footfalls" value="6.2" unit="L" icon={Stethoscope} accent="success" />
          <KpiCard label="Households w/ Tap" value="71" unit="%" icon={Droplets} accent="cyber" delta="+33pp" deltaTone="up" />
        </div>

        <div className="panel">
          <PanelHeader kicker="Before vs After" title="Outcome Indicators (% of target)" />
          <div className="p-5 space-y-5">
            {outcomes.map((o) => (
              <div key={o.label}>
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-medium">{o.label}</span>
                  <span className="font-mono text-muted-foreground">
                    <span className="text-warning">{o.before}%</span> → <span className="text-success">{o.after}%</span>
                  </span>
                </div>
                <div className="relative h-2 rounded-full bg-muted/40 overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-0 rounded-full opacity-40" style={{ width: `${o.before}%`, background: "var(--warning)" }} />
                  <div className="absolute top-0 bottom-0 left-0 rounded-full" style={{ width: `${o.after}%`, background: "var(--gradient-cyber)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  },
});
