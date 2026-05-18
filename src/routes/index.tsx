import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  Banknote, TrendingUp, FolderKanban, Users, AlertTriangle, Sparkles,
  ArrowUpRight, Zap, CheckCircle2, Rocket, MessageSquareWarning, IndianRupee, Activity, LineChart as LineChartIcon,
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

        {/* Geo map */}
        <div className="col-span-12 xl:col-span-7 panel overflow-hidden">
          <PanelHeader
            kicker="Geo-Spatial"
            title="Mining-Affected Zones · Live Project Density"
            right={
              <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-accent shadow-[0_0_8px_var(--saffron)]" /> Direct (0-5km)</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary shadow-[0_0_8px_var(--cyber-glow)]" /> Buffer (5-10km)</span>
              </div>
            }
          />
          <div className="relative h-[360px] grid-bg">
            <img
              src={districtMap}
              alt="Keonjhar district mining-affected zones"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none" />
            {[
              { x: "32%", y: "38%", label: "Joda", val: "₹482 Cr" },
              { x: "58%", y: "30%", label: "Barbil", val: "₹510 Cr" },
              { x: "44%", y: "58%", label: "Champua", val: "₹392 Cr" },
              { x: "68%", y: "62%", label: "Banspal", val: "₹268 Cr" },
              { x: "26%", y: "70%", label: "Koida", val: "₹224 Cr" },
            ].map((p, i) => (
              <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2 group" style={{ left: p.x, top: p.y }}>
                <div className="size-3 rounded-full bg-primary pulse-dot" style={{ boxShadow: "0 0 0 4px oklch(0.82 0.16 200 / 15%)" }} />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-background/90 border border-border text-[10px] font-mono opacity-0 group-hover:opacity-100 transition">
                  <span className="text-foreground">{p.label}</span> · <span className="text-primary">{p.val}</span>
                </div>
              </div>
            ))}
            <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 md:grid-cols-6 gap-2">
              {blocks.map((b) => (
                <div key={b.name} className="px-2.5 py-2 rounded-md bg-background/70 backdrop-blur border border-border">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground truncate">{b.name}</p>
                  <p className="text-xs font-semibold mt-0.5">₹{b.fund} <span className="text-[10px] text-muted-foreground font-mono">Cr</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>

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
