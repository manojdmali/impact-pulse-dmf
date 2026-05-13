import { createFileRoute } from "@tanstack/react-router";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import { ShieldCheck, FileWarning, FileCheck2, Gavel } from "lucide-react";

export const Route = createFileRoute("/compliance")({
  head: () => ({ meta: [{ title: "Compliance · DMF Command Center" }] }),
  component: () => {
    const audits = [
      { id: "AG/2024/KJR/008", scope: "FY23-24 · Drinking Water sector", status: "Cleared", score: 96 },
      { id: "AG/2024/KJR/007", scope: "FY23-24 · Healthcare procurement", status: "Observations", score: 82 },
      { id: "AG/2024/KJR/006", scope: "FY23-24 · Roads & Infra (Champua)", status: "Action Pending", score: 71 },
      { id: "AG/2024/KJR/005", scope: "FY23-24 · Education infrastructure", status: "Cleared", score: 94 },
    ];
    return (
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        <div>
          <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Governance</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Compliance & Audit Posture</h1>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "DMF Rules Compliance", value: "98%", icon: ShieldCheck },
            { label: "UCs On-Time", value: "94.2%", icon: FileCheck2 },
            { label: "Open Audit Paras", value: "23", icon: FileWarning },
            { label: "Grievances Closed", value: "412 / 487", icon: Gavel },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="panel p-5">
                <div className="size-8 rounded-md grid place-items-center bg-background/60 border border-border mb-4">
                  <Icon className="size-4 text-primary" />
                </div>
                <p className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground">{k.label}</p>
                <p className="font-display text-3xl font-semibold mt-1">{k.value}</p>
              </div>
            );
          })}
        </div>

        <div className="panel">
          <PanelHeader kicker="AG Audits" title="Recent Audit Reports" />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                <th className="text-left font-medium px-5 py-3 border-b border-border">Reference</th>
                <th className="text-left font-medium px-5 py-3 border-b border-border">Scope</th>
                <th className="text-left font-medium px-5 py-3 border-b border-border">Score</th>
                <th className="text-right font-medium px-5 py-3 border-b border-border">Status</th>
              </tr>
            </thead>
            <tbody>
              {audits.map((a) => (
                <tr key={a.id} className="border-b border-border/60 hover:bg-muted/20 transition">
                  <td className="px-5 py-3.5 font-mono text-xs">{a.id}</td>
                  <td className="px-5 py-3.5">{a.scope}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1 rounded-full bg-muted/50 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${a.score}%`, background: a.score >= 90 ? "var(--success)" : a.score >= 80 ? "var(--gradient-cyber)" : "var(--warning)" }} />
                      </div>
                      <span className="font-mono text-xs">{a.score}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className={`text-[10px] font-bold font-mono px-2 py-1 rounded ${
                      a.status === "Cleared" ? "bg-success/15 text-success" :
                      a.status === "Observations" ? "bg-warning/15 text-warning" :
                      "bg-danger/15 text-danger"
                    }`}>
                      {a.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  },
});
