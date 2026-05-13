import { createFileRoute } from "@tanstack/react-router";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import { projects } from "@/lib/dmf-data";
import { Filter, Plus } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Projects · DMF Command Center" }] }),
  component: Projects,
});

function Projects() {
  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Project Pipeline</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">End-to-End Lifecycle Tracker</h1>
        </div>
        <div className="flex gap-2">
          <button className="text-xs px-3 py-2 rounded-md border border-border bg-panel/60 inline-flex items-center gap-1.5"><Filter className="size-3.5" /> Filters</button>
          <button className="text-xs font-semibold px-3 py-2 rounded-md text-primary-foreground inline-flex items-center gap-1.5"
            style={{ background: "var(--gradient-cyber)" }}><Plus className="size-3.5" /> New Project</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {["Proposal", "Admin Approval", "Tech Sanction", "Tendering", "Execution", "Inspection", "Handover"].map((stage, i) => (
          <div key={stage} className="panel p-4">
            <p className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground">Stage {i + 1}</p>
            <p className="font-display font-semibold mt-1 text-sm">{stage}</p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-display text-2xl font-semibold">{[214, 187, 168, 152, 842, 312, 412][i]}</span>
              <span className="text-[10px] text-muted-foreground font-mono">prj</span>
            </div>
            <div className="mt-2 h-1 rounded-full bg-muted/50 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${[100, 87, 78, 71, 56, 36, 24][i]}%`, background: "var(--gradient-cyber)" }} />
            </div>
          </div>
        ))}
      </div>

      <div className="panel">
        <PanelHeader kicker="Schedule" title="Project Gantt · Q4 FY24-25" />
        <div className="p-5 space-y-3">
          {projects.map((p, i) => {
            const start = (i * 8 + 5) % 60;
            const dur = 18 + (i % 4) * 6;
            return (
              <div key={p.id} className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-4">
                  <p className="text-xs font-medium truncate">{p.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{p.id}</p>
                </div>
                <div className="col-span-8 relative h-7 rounded bg-background/60 border border-border overflow-hidden">
                  {[...Array(12)].map((_, k) => (
                    <div key={k} className="absolute top-0 bottom-0 border-l border-border/50" style={{ left: `${(k / 12) * 100}%` }} />
                  ))}
                  <div className="absolute top-1 bottom-1 rounded-sm flex items-center px-2 text-[10px] font-mono"
                    style={{
                      left: `${start}%`, width: `${dur}%`,
                      background: p.status === "Delayed" ? "linear-gradient(90deg, var(--warning), var(--saffron))" :
                        p.status === "Completed" ? "linear-gradient(90deg, var(--success), oklch(0.7 0.18 175))" :
                        "var(--gradient-cyber)",
                      color: "var(--primary-foreground)",
                      boxShadow: "0 0 12px oklch(0.82 0.16 200 / 25%)",
                    }}>
                    {p.physical}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-5 pb-4 grid grid-cols-12 gap-3 text-[10px] font-mono text-muted-foreground">
          <div className="col-span-4" />
          <div className="col-span-8 grid grid-cols-12">
            {["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"].map((m) => (
              <span key={m} className="text-center">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
