import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import { MapPin, Layers, Activity, TrendingUp, Users, IndianRupee } from "lucide-react";

type Severity = "critical" | "high" | "moderate" | "low";

type Block = {
  id: string;
  name: string;
  // polygon points in 1000x640 viewBox
  d: string;
  // label anchor
  cx: number;
  cy: number;
  severity: Severity;
  projects: number;
  fund: number; // ₹ Cr
  utilization: number; // %
  beneficiaries: number;
  leases: number;
  highlight?: string;
};

// Stylized polygons approximating Keonjhar district's 13 administrative blocks.
// Layout is schematic (not geo-accurate) but spatially coherent for a dashboard.
const BLOCKS: Block[] = [
  { id: "jhumpura", name: "Jhumpura", d: "M120,90 L260,70 L300,170 L210,220 L130,200 Z", cx: 205, cy: 145, severity: "moderate", projects: 64, fund: 158, utilization: 71, beneficiaries: 72000, leases: 1, highlight: "School infra rollout 78%" },
  { id: "patna", name: "Patna", d: "M260,70 L420,80 L440,180 L300,170 Z", cx: 360, cy: 125, severity: "low", projects: 41, fund: 96, utilization: 64, beneficiaries: 48000, leases: 0 },
  { id: "ghatgaon", name: "Ghatgaon", d: "M420,80 L560,95 L580,200 L440,180 Z", cx: 500, cy: 140, severity: "moderate", projects: 58, fund: 142, utilization: 69, beneficiaries: 61000, leases: 0 },
  { id: "harichandanpur", name: "Harichandanpur", d: "M560,95 L720,110 L740,210 L580,200 Z", cx: 650, cy: 150, severity: "high", projects: 73, fund: 196, utilization: 58, beneficiaries: 78000, leases: 2, highlight: "Tribal Skill Centre · ₹9.8 Cr" },
  { id: "saharpada", name: "Saharpada", d: "M720,110 L860,130 L880,230 L740,210 Z", cx: 800, cy: 165, severity: "moderate", projects: 52, fund: 124, utilization: 66, beneficiaries: 54000, leases: 1 },
  { id: "telkoi", name: "Telkoi", d: "M130,200 L210,220 L260,330 L160,360 L90,300 Z", cx: 180, cy: 285, severity: "low", projects: 39, fund: 88, utilization: 73, beneficiaries: 41000, leases: 0 },
  { id: "keonjhar", name: "Keonjhar Sadar", d: "M210,220 L300,170 L440,180 L420,300 L320,340 L260,330 Z", cx: 340, cy: 260, severity: "high", projects: 118, fund: 312, utilization: 74, beneficiaries: 142000, leases: 3, highlight: "District HQ · 118 active projects" },
  { id: "banspal", name: "Banspal", d: "M440,180 L580,200 L600,310 L500,330 L420,300 Z", cx: 510, cy: 255, severity: "high", projects: 96, fund: 268, utilization: 81, beneficiaries: 112000, leases: 2, highlight: "Solar Electrification ✓ 42 schools" },
  { id: "joda", name: "Joda", d: "M580,200 L740,210 L760,330 L620,350 L600,310 Z", cx: 680, cy: 275, severity: "critical", projects: 142, fund: 482, utilization: 79, beneficiaries: 184000, leases: 7, highlight: "Largest iron-ore belt · 7 active leases" },
  { id: "barbil", name: "Barbil", d: "M740,210 L880,230 L900,360 L760,330 Z", cx: 825, cy: 285, severity: "critical", projects: 154, fund: 510, utilization: 84, beneficiaries: 198000, leases: 9, highlight: "Highest fund deployment · ₹510 Cr" },
  { id: "champua", name: "Champua", d: "M160,360 L260,330 L320,340 L380,460 L240,490 L130,440 Z", cx: 255, cy: 405, severity: "high", projects: 128, fund: 392, utilization: 62, beneficiaries: 156000, leases: 4, highlight: "4 road projects in delay cluster" },
  { id: "koida", name: "Koida", d: "M320,340 L420,300 L500,330 L520,460 L380,460 Z", cx: 425, cy: 395, severity: "high", projects: 87, fund: 224, utilization: 68, beneficiaries: 98000, leases: 3, highlight: "Water supply SLA breach risk" },
  { id: "jamuria", name: "Nayagarh-Jamuria", d: "M500,330 L600,310 L620,350 L760,330 L780,470 L620,520 L520,460 Z", cx: 640, cy: 420, severity: "moderate", projects: 76, fund: 178, utilization: 70, beneficiaries: 84000, leases: 2 },
];

const SEVERITY = {
  critical: { fill: "var(--danger)", label: "Critical", op: 0.55 },
  high:     { fill: "var(--accent)", label: "High",     op: 0.5 },
  moderate: { fill: "var(--primary)", label: "Moderate", op: 0.4 },
  low:      { fill: "var(--success)", label: "Low",     op: 0.35 },
} as const;

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Geo-Spatial · DMF Command Center" }] }),
  component: MapPage,
});

function MapPage() {
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>("joda");
  const [mode, setMode] = useState<"severity" | "density" | "utilization">("severity");

  const active = useMemo(
    () => BLOCKS.find((b) => b.id === (hover ?? selected)) ?? null,
    [hover, selected]
  );

  const totals = useMemo(() => ({
    blocks: BLOCKS.length,
    projects: BLOCKS.reduce((a, b) => a + b.projects, 0),
    fund: BLOCKS.reduce((a, b) => a + b.fund, 0),
    leases: BLOCKS.reduce((a, b) => a + b.leases, 0),
    beneficiaries: BLOCKS.reduce((a, b) => a + b.beneficiaries, 0),
  }), []);

  function fillFor(b: Block) {
    if (mode === "severity") return SEVERITY[b.severity].fill;
    if (mode === "density") {
      const t = Math.min(1, b.projects / 160);
      return t > 0.7 ? "var(--danger)" : t > 0.45 ? "var(--accent)" : t > 0.25 ? "var(--primary)" : "var(--success)";
    }
    return b.utilization > 78 ? "var(--success)" : b.utilization > 68 ? "var(--primary)" : b.utilization > 60 ? "var(--accent)" : "var(--danger)";
  }

  function opacityFor(b: Block) {
    const isActive = (hover ?? selected) === b.id;
    const base = mode === "severity" ? SEVERITY[b.severity].op : 0.45;
    return isActive ? Math.min(0.85, base + 0.25) : base;
  }

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Geo-Intelligence · Live</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Mining-Affected Atlas</h1>
          <p className="text-sm text-muted-foreground mt-1">Keonjhar District · 13 blocks · {totals.leases} active mining leases</p>
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-md border border-border bg-panel-2/60 backdrop-blur">
          {(["severity","density","utilization"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded text-[11px] font-mono uppercase tracking-wider transition ${
                mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Blocks", value: totals.blocks, icon: Layers },
          { label: "Active Projects", value: totals.projects.toLocaleString(), icon: Activity },
          { label: "Fund Deployed", value: `₹${totals.fund} Cr`, icon: IndianRupee },
          { label: "Beneficiaries", value: `${(totals.beneficiaries/1e6).toFixed(2)} M`, icon: Users },
        ].map((k) => (
          <div key={k.label} className="panel p-3 flex items-center gap-3">
            <div className="size-9 rounded-md bg-primary/10 text-primary grid place-items-center">
              <k.icon className="size-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{k.label}</div>
              <div className="font-display text-lg font-semibold">{k.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* MAP */}
        <div className="col-span-12 lg:col-span-8 panel overflow-hidden">
          <PanelHeader kicker="Live Map" title="Keonjhar District · Block-level Drilldown" />
          <div className="relative grid-bg">
            <svg viewBox="0 0 1000 640" className="w-full h-[560px] block">
              <defs>
                <radialGradient id="haze" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </radialGradient>
                <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="1" opacity="0.18" />
                </pattern>
                <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
              </defs>

              {/* district silhouette */}
              <path
                d="M90,300 L120,90 L260,70 L420,80 L560,95 L720,110 L860,130 L880,230 L900,360 L780,470 L620,520 L380,460 L240,490 L130,440 Z"
                fill="url(#haze)"
                stroke="var(--border)"
                strokeWidth="1.5"
              />

              {/* heat glow under hotspots */}
              <g filter="url(#soft)" opacity="0.5">
                <circle cx="680" cy="275" r="80" fill="var(--danger)" opacity="0.35" />
                <circle cx="825" cy="285" r="80" fill="var(--danger)" opacity="0.3" />
                <circle cx="510" cy="255" r="60" fill="var(--accent)" opacity="0.3" />
                <circle cx="255" cy="405" r="60" fill="var(--accent)" opacity="0.3" />
              </g>

              {/* blocks */}
              {BLOCKS.map((b) => {
                const isActive = (hover ?? selected) === b.id;
                return (
                  <g
                    key={b.id}
                    onMouseEnter={() => setHover(b.id)}
                    onMouseLeave={() => setHover((h) => (h === b.id ? null : h))}
                    onClick={() => setSelected(b.id)}
                    className="cursor-pointer"
                  >
                    <path
                      d={b.d}
                      fill={fillFor(b)}
                      fillOpacity={opacityFor(b)}
                      stroke={isActive ? "var(--foreground)" : "var(--border)"}
                      strokeWidth={isActive ? 1.8 : 1}
                      style={{ transition: "all 220ms ease" }}
                    />
                    {b.leases > 0 && (
                      <path d={b.d} fill="url(#hatch)" className="text-foreground pointer-events-none" opacity={0.25} />
                    )}
                  </g>
                );
              })}

              {/* hotspot markers + labels */}
              {BLOCKS.map((b) => {
                const isActive = (hover ?? selected) === b.id;
                const r = b.severity === "critical" ? 6 : b.severity === "high" ? 5 : 4;
                return (
                  <g key={`m-${b.id}`} pointerEvents="none">
                    {b.severity === "critical" && (
                      <>
                        <circle cx={b.cx} cy={b.cy} r={r + 6} fill="var(--danger)" opacity="0.25">
                          <animate attributeName="r" values={`${r+4};${r+18};${r+4}`} dur="2.4s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.35;0;0.35" dur="2.4s" repeatCount="indefinite" />
                        </circle>
                      </>
                    )}
                    <circle cx={b.cx} cy={b.cy} r={r} fill={SEVERITY[b.severity].fill} stroke="var(--background)" strokeWidth="1.5" />
                    <text
                      x={b.cx}
                      y={b.cy - 10}
                      textAnchor="middle"
                      className="fill-foreground"
                      style={{
                        fontSize: isActive ? 13 : 11,
                        fontFamily: "var(--font-mono)",
                        fontWeight: isActive ? 600 : 500,
                        transition: "all 180ms ease",
                        paintOrder: "stroke",
                        stroke: "var(--background)",
                        strokeWidth: 3,
                      } as React.CSSProperties}
                    >
                      {b.name}
                    </text>
                  </g>
                );
              })}

              {/* compass */}
              <g transform="translate(940,560)">
                <circle r="22" fill="var(--panel)" stroke="var(--border)" />
                <path d="M0,-14 L4,0 L0,14 L-4,0 Z" fill="var(--primary)" />
                <text y="-26" textAnchor="middle" className="fill-muted-foreground" style={{ fontSize: 9, fontFamily: "var(--font-mono)" }}>N</text>
              </g>

              {/* scale */}
              <g transform="translate(40,600)">
                <line x1="0" y1="0" x2="120" y2="0" stroke="var(--foreground)" strokeWidth="2" />
                <line x1="0" y1="-4" x2="0" y2="4" stroke="var(--foreground)" strokeWidth="2" />
                <line x1="60" y1="-3" x2="60" y2="3" stroke="var(--foreground)" strokeWidth="2" />
                <line x1="120" y1="-4" x2="120" y2="4" stroke="var(--foreground)" strokeWidth="2" />
                <text y="18" className="fill-muted-foreground" style={{ fontSize: 10, fontFamily: "var(--font-mono)" }}>0   20   40 km</text>
              </g>
            </svg>

            {/* legend */}
            <div className="absolute top-3 left-3 panel p-3 space-y-2 backdrop-blur bg-panel/85">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">Legend · {mode}</div>
              <div className="flex flex-col gap-1.5">
                {(Object.keys(SEVERITY) as Severity[]).map((s) => (
                  <div key={s} className="flex items-center gap-2 text-[11px]">
                    <span className="inline-block size-3 rounded-sm" style={{ background: SEVERITY[s].fill, opacity: 0.7 }} />
                    <span className="capitalize text-foreground">{SEVERITY[s].label}</span>
                  </div>
                ))}
                <div className="pt-1 mt-1 border-t border-border flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="inline-block size-3 rounded-sm bg-foreground/20" style={{ backgroundImage: "repeating-linear-gradient(45deg, currentColor 0 1px, transparent 1px 4px)" }} />
                  Active mining lease
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DETAIL PANEL */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="panel p-5">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              <MapPin className="size-3" /> Selected Block
            </div>
            {active ? (
              <>
                <h2 className="font-display text-2xl font-semibold mt-1">{active.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded"
                    style={{ background: `color-mix(in oklab, ${SEVERITY[active.severity].fill} 18%, transparent)`, color: SEVERITY[active.severity].fill }}
                  >
                    {SEVERITY[active.severity].label} impact
                  </span>
                  {active.leases > 0 && (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-muted text-muted-foreground">
                      {active.leases} lease{active.leases > 1 ? "s" : ""}
                    </span>
                  )}
                </div>

                {active.highlight && (
                  <p className="mt-3 text-sm text-foreground/80 leading-relaxed border-l-2 border-primary/60 pl-3">
                    {active.highlight}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <Stat label="Projects" value={active.projects} />
                  <Stat label="Fund (₹ Cr)" value={active.fund} />
                  <Stat label="Utilization" value={`${active.utilization}%`} />
                  <Stat label="Beneficiaries" value={`${(active.beneficiaries/1000).toFixed(0)}k`} />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    <span>Fund Utilization</span><span>{active.utilization}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${active.utilization}%`, background: "var(--gradient-cyber)" }} />
                  </div>
                </div>

                <div className="flex gap-2 mt-5">
                  <Link to="/projects" className="flex-1 text-center text-xs font-mono uppercase tracking-wider px-3 py-2 rounded bg-primary text-primary-foreground hover:opacity-90 transition">
                    View Projects
                  </Link>
                  <Link to="/finance" className="flex-1 text-center text-xs font-mono uppercase tracking-wider px-3 py-2 rounded border border-border hover:bg-muted transition">
                    Finance
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground mt-2">Hover or click a block on the map to inspect.</p>
            )}
          </div>

          <div className="panel p-4">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">
              <TrendingUp className="size-3" /> Top blocks by fund
            </div>
            <ul className="space-y-2">
              {[...BLOCKS].sort((a,b) => b.fund - a.fund).slice(0,6).map((b) => {
                const max = Math.max(...BLOCKS.map((x) => x.fund));
                const w = (b.fund / max) * 100;
                const isActive = (hover ?? selected) === b.id;
                return (
                  <li key={b.id}>
                    <button
                      onClick={() => setSelected(b.id)}
                      onMouseEnter={() => setHover(b.id)}
                      onMouseLeave={() => setHover(null)}
                      className={`w-full text-left p-2 rounded transition ${isActive ? "bg-muted" : "hover:bg-muted/60"}`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">{b.name}</span>
                        <span className="font-mono text-muted-foreground">₹{b.fund} Cr</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted mt-1.5 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${w}%`, background: SEVERITY[b.severity].fill, opacity: 0.8 }} />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border border-border bg-panel-2/50 p-2.5">
      <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-display text-lg font-semibold mt-0.5">{value}</div>
    </div>
  );
}