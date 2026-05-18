import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  Banknote, TrendingUp, FolderKanban, Users, AlertTriangle, Sparkles,
  ArrowUpRight, Zap, CheckCircle2, Rocket, MessageSquareWarning, IndianRupee, Activity, LineChart as LineChartIcon,
  MapPin, Layers, Maximize2, Crosshair, Radio,
} from "lucide-react";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import {
  fundTrend, sectorAllocation, projectStatus, projects, blocks, highlights,
} from "@/lib/dmf-data";
import districtMap from "@/assets/district-map.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview · DMF Command Center · Govt. of Odisha" },
      { name: "description", content: "AI-powered overview of DMF fund inflow, utilization, project lifecycle and impact across Keonjhar district." },
    ],
  }),
  component: Overview,
});

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  fontSize: 11,
  fontFamily: "var(--font-mono)",
  color: "var(--popover-foreground)",
  padding: "6px 10px",
};

function statusBadge(s: string) {
  const map: Record<string, string> = {
    "On Track": "bg-success/15 text-success",
    Completed: "bg-primary/15 text-primary",
    Delayed: "bg-warning/15 text-warning",
    Pending: "bg-muted/40 text-muted-foreground",
  };
  return map[s] ?? "bg-muted/40 text-muted-foreground";
}

const toneMap: Record<string, { bg: string; text: string; ring: string; metric: string }> = {
  danger:  { bg: "bg-danger/15",  text: "text-danger",  ring: "hover:border-danger/50",  metric: "text-danger" },
  warning: { bg: "bg-warning/15", text: "text-warning", ring: "hover:border-warning/50", metric: "text-warning" },
  success: { bg: "bg-success/15", text: "text-success", ring: "hover:border-success/50", metric: "text-success" },
  primary: { bg: "bg-primary/15", text: "text-primary", ring: "hover:border-primary/50", metric: "text-primary" },
  accent:  { bg: "bg-accent/20",  text: "text-accent-foreground", ring: "hover:border-accent/60", metric: "text-foreground" },
};

const iconMap = {
  cost: IndianRupee,
  complete: CheckCircle2,
  started: Rocket,
  grievance: MessageSquareWarning,
  anomaly: AlertTriangle,
  forecast: LineChartIcon,
} as const;

// ---------- Geo-Spatial Panel ----------
type Hotspot = {
  x: number; y: number; label: string; fund: number; projects: number;
  beneficiaries: string; severity: "critical" | "high" | "moderate";
  buffer: "direct" | "buffer";
};

const hotspots: Hotspot[] = [
  { x: 32, y: 38, label: "Joda",            fund: 482, projects: 142, beneficiaries: "1.84 L", severity: "high",     buffer: "direct" },
  { x: 58, y: 30, label: "Barbil",          fund: 510, projects: 154, beneficiaries: "1.98 L", severity: "critical", buffer: "direct" },
  { x: 44, y: 58, label: "Champua",         fund: 392, projects: 128, beneficiaries: "1.56 L", severity: "high",     buffer: "buffer" },
  { x: 68, y: 62, label: "Banspal",         fund: 268, projects: 96,  beneficiaries: "1.12 L", severity: "moderate", buffer: "buffer" },
  { x: 26, y: 70, label: "Koida",           fund: 224, projects: 87,  beneficiaries: "0.98 L", severity: "moderate", buffer: "direct" },
  { x: 78, y: 42, label: "Harichandanpur",  fund: 196, projects: 73,  beneficiaries: "0.78 L", severity: "moderate", buffer: "buffer" },
];

const severityColor: Record<Hotspot["severity"], string> = {
  critical: "var(--danger)",
  high: "var(--saffron)",
  moderate: "var(--cyber)",
};

function GeoPanel() {
  return (
    <div className="col-span-12 xl:col-span-7 panel overflow-hidden">
      <PanelHeader
        kicker="Geo-Spatial"
        title="Mining-Affected Zones · Live Project Density"
        right={
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 p-0.5 rounded-md border border-border bg-background/60 text-[9px] font-mono uppercase tracking-widest">
              <span className="px-2 py-1 rounded bg-primary text-primary-foreground">Density</span>
              <span className="px-2 py-1 text-muted-foreground hover:text-foreground cursor-pointer">Severity</span>
              <span className="px-2 py-1 text-muted-foreground hover:text-foreground cursor-pointer">Inflow</span>
            </div>
            <button className="size-7 grid place-items-center rounded border border-border bg-background/60 text-muted-foreground hover:text-primary transition" aria-label="Layers">
              <Layers className="size-3.5" />
            </button>
            <Link to="/map" className="size-7 grid place-items-center rounded border border-border bg-background/60 text-muted-foreground hover:text-primary transition" aria-label="Expand">
              <Maximize2 className="size-3.5" />
            </Link>
          </div>
        }
      />
      <div className="relative h-[420px] grid-bg overflow-hidden">
        {/* Base map */}
        <img
          src={districtMap}
          alt="Keonjhar district mining-affected zones"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen"
        />

        {/* Heat blobs */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <radialGradient id="heat-crit">
              <stop offset="0%" stopColor="oklch(0.66 0.22 28)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="oklch(0.66 0.22 28)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heat-high">
              <stop offset="0%" stopColor="oklch(0.78 0.18 60)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="oklch(0.78 0.18 60)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heat-mod">
              <stop offset="0%" stopColor="oklch(0.82 0.16 200)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="oklch(0.82 0.16 200)" stopOpacity="0" />
            </radialGradient>
          </defs>
          {hotspots.map((h, i) => (
            <circle
              key={i} cx={h.x} cy={h.y}
              r={h.severity === "critical" ? 14 : h.severity === "high" ? 11 : 8}
              fill={`url(#heat-${h.severity === "critical" ? "crit" : h.severity === "high" ? "high" : "mod"})`}
            />
          ))}
        </svg>

        {/* Radar sweep — centered on Keonjhar town */}
        <div className="absolute pointer-events-none" style={{ left: "50%", top: "50%", width: 360, height: 360, transform: "translate(-50%, -50%)" }}>
          <div className="absolute inset-0 rounded-full border border-primary/15" />
          <div className="absolute inset-[12%] rounded-full border border-primary/12" />
          <div className="absolute inset-[28%] rounded-full border border-primary/10" />
          <div className="absolute inset-[44%] rounded-full border border-primary/8" />
          <div className="absolute inset-0 radar-sweep" style={{
            background: "conic-gradient(from 0deg, transparent 0deg, oklch(0.82 0.16 200 / 22%) 35deg, transparent 60deg)",
            borderRadius: "50%",
            maskImage: "radial-gradient(circle, black 30%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)",
          }} />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent pointer-events-none" />

        {/* Floating live stats — top left */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          <div className="px-3 py-2 rounded-md bg-background/80 backdrop-blur border border-border min-w-[140px]">
            <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-muted-foreground inline-flex items-center gap-1">
              <Crosshair className="size-2.5 text-primary" /> Live Scan
            </p>
            <p className="font-display text-lg font-semibold mt-0.5">
              13 <span className="text-[10px] text-muted-foreground font-mono">blocks</span>
            </p>
            <p className="text-[10px] font-mono text-muted-foreground">2,141 villages indexed</p>
          </div>
          <div className="px-3 py-2 rounded-md bg-background/80 backdrop-blur border border-border">
            <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-danger inline-flex items-center gap-1">
              <Radio className="size-2.5" /> Critical zones
            </p>
            <p className="font-display text-lg font-semibold mt-0.5 text-danger">1 <span className="text-[10px] text-muted-foreground font-mono">Barbil</span></p>
          </div>
        </div>

        {/* Legend — top right */}
        <div className="absolute top-4 right-4 px-3 py-2 rounded-md bg-background/80 backdrop-blur border border-border">
          <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-1.5">Intensity</p>
          <div className="flex items-center gap-1.5 text-[10px] font-mono">
            <span className="size-2 rounded-full" style={{ background: "var(--danger)", boxShadow: "0 0 8px var(--danger)" }} /> Critical
            <span className="size-2 rounded-full ml-2" style={{ background: "var(--saffron)", boxShadow: "0 0 8px var(--saffron)" }} /> High
            <span className="size-2 rounded-full ml-2" style={{ background: "var(--cyber)", boxShadow: "0 0 8px var(--cyber-glow)" }} /> Moderate
          </div>
          <div className="mt-1.5 pt-1.5 border-t border-border/60 flex items-center gap-3 text-[9px] font-mono uppercase tracking-widest text-muted-foreground">
            <span className="inline-flex items-center gap-1"><span className="size-2 rounded-full border border-accent" /> Direct 0-5km</span>
            <span className="inline-flex items-center gap-1"><span className="size-2 rounded-full border border-primary border-dashed" /> Buffer 5-10km</span>
          </div>
        </div>

        {/* Hotspots */}
        {hotspots.map((h, i) => {
          const color = severityColor[h.severity];
          return (
            <Link
              to="/map"
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={`${h.label} hotspot`}
            >
              {/* expanding ring */}
              <span className="absolute inset-0 -m-3 size-9 rounded-full ring-expand" style={{ border: `1.5px solid ${color}`, opacity: 0.7 }} />
              {/* core dot */}
              <span className="relative block size-3.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 0 5px color-mix(in oklab, ${color} 18%, transparent), 0 0 14px ${color}` }} />
              {/* always-on label */}
              <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono bg-background/85 border border-border text-foreground/90 backdrop-blur-sm">
                {h.label}
              </span>
              {/* hover detail card */}
              <div className="absolute left-5 top-5 z-10 min-w-[180px] px-3 py-2 rounded-md bg-background/95 backdrop-blur border border-border shadow-lg opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition pointer-events-none">
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-border/60">
                  <span className="text-xs font-semibold inline-flex items-center gap-1.5"><MapPin className="size-3 text-primary" />{h.label}</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded"
                    style={{ background: `color-mix(in oklab, ${color} 18%, transparent)`, color }}>
                    {h.severity}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
                  <div>
                    <p className="text-muted-foreground uppercase tracking-widest text-[8px]">Fund</p>
                    <p className="font-semibold text-foreground">₹{h.fund}<span className="text-muted-foreground"> Cr</span></p>
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase tracking-widest text-[8px]">Projects</p>
                    <p className="font-semibold text-foreground">{h.projects}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase tracking-widest text-[8px]">Reach</p>
                    <p className="font-semibold text-foreground">{h.beneficiaries}</p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}

        {/* Bottom strip — block cards */}
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 overflow-x-auto pb-1">
          {blocks.map((b) => {
            const max = Math.max(...blocks.map(x => x.fund));
            const pct = Math.round((b.fund / max) * 100);
            return (
              <Link
                to="/map"
                key={b.name}
                className="shrink-0 min-w-[120px] px-3 py-2 rounded-md bg-background/80 backdrop-blur border border-border hover:border-primary/50 transition group"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground truncate">{b.name}</p>
                  <ArrowUpRight className="size-3 text-muted-foreground group-hover:text-primary transition" />
                </div>
                <p className="text-sm font-semibold mt-0.5">₹{b.fund} <span className="text-[9px] text-muted-foreground font-mono">Cr · {b.projects} prj</span></p>
                <div className="mt-1.5 h-1 rounded-full bg-muted/50 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--gradient-cyber)" }} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Overview() {
  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Title row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">
            District Mineral Foundation · FY 2024-25
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
            Keonjhar <span className="text-primary text-glow-cyber">Command Center</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
            Real-time intelligence over fund inflow, project lifecycle, and welfare outcomes for
            mining-affected communities across 13 blocks · 2,141 villages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-xs font-medium px-3 py-2 rounded-md border border-border bg-panel/60 hover:bg-muted/40 transition">
            Export Audit Pack
          </button>
          <button className="text-xs font-semibold px-3 py-2 rounded-md text-primary-foreground inline-flex items-center gap-1.5"
            style={{ background: "var(--gradient-cyber)", boxShadow: "var(--shadow-glow)" }}>
            <Zap className="size-3.5" /> AI Insights
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Total Fund Receipt" value="₹4,284.5" unit="Cr"
          delta="+12.4% YoY" deltaTone="up" icon={Banknote} accent="cyber"
          footer={<>Opening ₹1,180 Cr · Inflow ₹3,104 Cr</>} />
        <KpiCard label="Utilized" value="₹2,105.2" unit="Cr"
          delta="49.1%" deltaTone="neutral" icon={TrendingUp} accent="success"
          footer={
            <div className="w-full h-1 rounded-full bg-muted/50 overflow-hidden">
              <div className="h-full w-[49%] rounded-full" style={{ background: "var(--gradient-cyber)" }} />
            </div>
          } />
        <KpiCard label="Active Projects" value="1,474" unit="of 1,694"
          delta="+38 this wk" deltaTone="up" icon={FolderKanban} accent="saffron"
          footer={<><span className="text-warning">124 delayed</span> · 412 completed</>} />
        <KpiCard label="Beneficiaries" value="24.8" unit="Lakh"
          delta="+1.2 L MoM" deltaTone="up" icon={Users} accent="cyber"
          footer={<>13 blocks · 2,141 villages mapped</>} />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Fund inflow vs utilization */}
        <div className="col-span-12 xl:col-span-8 panel">
          <PanelHeader
            kicker="Capital Flow"
            title="Fund Inflow vs Utilization · Last 12 months (₹ Cr)"
            right={
              <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-primary" /> Inflow</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm" style={{ background: "var(--saffron)" }} /> Utilized</span>
              </div>
            }
          />
          <div className="p-4 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fundTrend} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="g-in" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="g-ut" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.18 60)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="oklch(0.78 0.18 60)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--grid-line)" vertical={false} />
                <XAxis dataKey="month" stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "var(--cyber)", strokeOpacity: 0.4 }} />
                <Area type="monotone" dataKey="inflow" stroke="oklch(0.82 0.16 200)" strokeWidth={2} fill="url(#g-in)" />
                <Area type="monotone" dataKey="utilized" stroke="oklch(0.78 0.18 60)" strokeWidth={2} fill="url(#g-ut)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project status donut */}
        <div className="col-span-12 xl:col-span-4 panel">
          <PanelHeader kicker="Lifecycle" title="Project Status Mix" />
          <div className="p-4 h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={projectStatus} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} stroke="none" paddingAngle={2}>
                  {projectStatus.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center pointer-events-none">
              <div className="text-center">
                <p className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground">Total</p>
                <p className="font-display text-2xl font-semibold">1,474</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 px-4 pb-4">
            {projectStatus.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-[11px]">
                <span className="size-2 rounded-sm" style={{ background: s.color }} />
                <span className="text-muted-foreground">{s.name}</span>
                <span className="ml-auto font-mono">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sector allocation bars */}
        <div className="col-span-12 xl:col-span-7 panel">
          <PanelHeader kicker="Allocation" title="Sector-wise Fund Deployment (₹ Cr)" />
          <div className="p-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorAllocation} layout="vertical" margin={{ top: 0, right: 24, left: 12, bottom: 0 }}>
                <CartesianGrid stroke="var(--grid-line)" horizontal={false} />
                <XAxis type="number" stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
                <YAxis dataKey="sector" type="category" stroke="oklch(0.7 0.02 245)" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={110} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "oklch(1 0 0 / 4%)" }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {sectorAllocation.map((d, i) => <Cell key={i} fill={d.color as string} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights — clickable highlights */}
        <div className="col-span-12 xl:col-span-5 panel-glow relative overflow-hidden">
          <div className="absolute -top-20 -right-20 size-64 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--gradient-cyber)" }} />
          <PanelHeader
            kicker="AI Co-Pilot"
            title="Priority Highlights"
            right={
              <Link
                to="/ai"
                className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-primary hover:text-primary/80 transition"
              >
                <Sparkles className="size-3" /> Ask AI
              </Link>
            }
          />
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative">
            {highlights.map((h) => {
              const tone = toneMap[h.tone];
              const Icon = iconMap[h.icon];
              return (
                <Link
                  key={h.id}
                  to={h.to as never}
                  search={(h.search ?? {}) as never}
                  className={`group text-left flex flex-col gap-2 p-3 rounded-md border border-border bg-background/50 transition ${tone.ring} hover:bg-background/80 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`size-7 shrink-0 rounded-md grid place-items-center ${tone.bg} ${tone.text}`}>
                      <Icon className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] font-mono tracking-[0.18em] uppercase text-muted-foreground truncate">{h.tag}</p>
                      <p className="text-xs font-medium text-foreground/95 leading-snug mt-0.5 line-clamp-2">{h.title}</p>
                    </div>
                    <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-primary transition shrink-0" />
                  </div>
                  <div className="flex items-end justify-between gap-2 mt-auto pl-9">
                    <p className="text-[10px] font-mono text-muted-foreground truncate">{h.sub}</p>
                    <span className={`font-display text-sm font-semibold ${tone.metric} shrink-0`}>{h.metric}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="px-4 pb-4 pt-1 flex items-center justify-between">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5">
              <Activity className="size-3 text-primary" /> Auto-ranked by ODISHA-LLM v2.1
            </p>
            <Link to="/ai" className="text-[10px] font-mono uppercase tracking-widest text-primary hover:underline">
              View all →
            </Link>
          </div>
        </div>

        {/* Geo map — enhanced */}
        <GeoPanel />

        {/* Block performance */}
        <div className="col-span-12 xl:col-span-5 panel">
          <PanelHeader kicker="Performance" title="Block-wise Beneficiary Reach" />
          <div className="p-4 h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={blocks} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid stroke="var(--grid-line)" vertical={false} />
                <XAxis dataKey="name" stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} interval={0} angle={-15} dy={8} height={50} />
                <YAxis stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "oklch(1 0 0 / 4%)" }} />
                <Bar dataKey="beneficiaries" radius={[4, 4, 0, 0]} fill="url(#bar-grad)" />
                <defs>
                  <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.82 0.16 200)" />
                    <stop offset="100%" stopColor="oklch(0.5 0.14 220)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent project table */}
        <div className="col-span-12 panel">
          <PanelHeader
            kicker="Live Pipeline"
            title="Recent Project Milestones"
            right={
              <div className="flex gap-2 text-[10px] font-mono">
                <span className="px-2 py-1 rounded border border-border bg-background/60">ALL BLOCKS</span>
                <span className="px-2 py-1 rounded border border-border bg-background/60">HIGH PRIORITY</span>
              </div>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  <th className="text-left font-medium px-5 py-3 border-b border-border">Project</th>
                  <th className="text-left font-medium px-5 py-3 border-b border-border">Block / Sector</th>
                  <th className="text-left font-medium px-5 py-3 border-b border-border">Physical</th>
                  <th className="text-left font-medium px-5 py-3 border-b border-border">Financial</th>
                  <th className="text-left font-medium px-5 py-3 border-b border-border">Cost</th>
                  <th className="text-right font-medium px-5 py-3 border-b border-border">Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id} className="border-b border-border/60 hover:bg-muted/20 transition">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-foreground">{p.name}</p>
                      <p className="text-[10px] font-mono text-muted-foreground mt-0.5">{p.id}</p>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      <span className="text-foreground">{p.block}</span>
                      <span className="mx-1.5 text-border">/</span>
                      {p.sector}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1 rounded-full bg-muted/50 overflow-hidden">
                          <div className="h-full rounded-full" style={{
                            width: `${p.physical}%`,
                            background: p.status === "Delayed" ? "var(--warning)" : "var(--gradient-cyber)",
                          }} />
                        </div>
                        <span className="font-mono text-xs">{p.physical}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs">{p.financial}%</td>
                    <td className="px-5 py-3.5 font-mono text-xs">{p.cost}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className={`text-[10px] font-bold font-mono px-2 py-1 rounded ${statusBadge(p.status)}`}>
                        {p.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
