import { createFileRoute } from "@tanstack/react-router";
import districtMap from "@/assets/district-map.jpg";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import { blocks } from "@/lib/dmf-data";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Geo-Spatial · DMF Command Center" }] }),
  component: () => (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Geo-Intelligence</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Mining-Affected Atlas</h1>
      </div>
      <div className="panel overflow-hidden">
        <PanelHeader kicker="Live Map" title="Keonjhar District · Block-level Drilldown" />
        <div className="relative h-[560px] grid-bg">
          <img src={districtMap} alt="Keonjhar district mining-affected zones map" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          {blocks.map((b, i) => {
            const pts = [["28%","32%"],["56%","26%"],["70%","48%"],["44%","56%"],["32%","68%"],["62%","72%"]];
            const [x,y] = pts[i] ?? ["50%","50%"];
            return (
              <div key={b.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
                <div className="size-3 rounded-full bg-primary pulse-dot" style={{ boxShadow: "0 0 0 6px oklch(0.82 0.16 200 / 12%)" }} />
                <div className="mt-2 -translate-x-1/2 left-1/2 absolute whitespace-nowrap px-2 py-1 rounded bg-background/80 backdrop-blur border border-border text-[10px] font-mono">
                  <span className="text-foreground">{b.name}</span> · <span className="text-primary">{b.projects} prj</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  ),
});
