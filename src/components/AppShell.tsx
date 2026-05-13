import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Wallet, FolderKanban, GanttChartSquare, Map as MapIcon,
  HeartPulse, ShieldCheck, Sparkles, Search, Bell, ChevronRight, Activity,
} from "lucide-react";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/finance", label: "Finance", icon: Wallet },
  { to: "/schedule", label: "Schedule", icon: GanttChartSquare },
  { to: "/map", label: "Geo-Spatial", icon: MapIcon },
  { to: "/impact", label: "Impact", icon: HeartPulse },
  { to: "/compliance", label: "Compliance", icon: ShieldCheck },
] as const;

const tickers = [
  "ROYALTY INFLOW ₹81.4 Cr · MAR 2025",
  "PROJECTS ONLINE 1,474",
  "DELAYED 124 (-3 WoW)",
  "BENEFICIARIES 24.8 L",
  "AUDIT CLEAR 94.2%",
  "CHAMPUA BLOCK ALERT",
  "GROUNDWATER -38% KOIDA W-12",
  "Q4 FORECAST +9.2% YoY",
];

export function AppShell() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen flex w-full grid-bg">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-border bg-panel/60 backdrop-blur-xl flex flex-col">
        <div className="px-5 py-5 border-b border-border flex items-center gap-3">
          <div className="size-9 rounded-md flex items-center justify-center font-display font-bold text-base"
            style={{ background: "var(--gradient-cyber)", color: "var(--primary-foreground)" }}>
            ओ
          </div>
          <div className="leading-tight">
            <p className="font-display font-semibold text-sm">DMF Command</p>
            <p className="text-[10px] font-mono text-muted-foreground tracking-widest">GOVT · ODISHA</p>
          </div>
        </div>

        <div className="px-3 py-3 border-b border-border">
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-background/60 border border-border text-xs text-muted-foreground">
            <Search className="size-3.5" />
            <span>Search projects, blocks…</span>
            <span className="ml-auto font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted/70">⌘K</span>
          </div>
        </div>

        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          <p className="px-3 pb-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/70">Monitoring</p>
          {nav.map((item) => {
            const Icon = item.icon;
            const active = path === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors relative ${
                  active
                    ? "bg-primary/10 text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r bg-primary shadow-[0_0_12px_var(--cyber-glow)]" />
                )}
                <Icon className="size-4" />
                <span className="font-medium">{item.label}</span>
                {active && <ChevronRight className="size-3.5 ml-auto text-primary" />}
              </Link>
            );
          })}
        </nav>

        <div className="m-3 panel-glow p-3">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="size-3.5 text-primary" />
            <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-primary">AI Co-Pilot</p>
          </div>
          <p className="text-xs text-foreground/80 leading-relaxed">
            4 anomalies detected this week. Open the briefing for routing & escalations.
          </p>
          <button className="mt-3 w-full text-xs font-medium px-2.5 py-1.5 rounded bg-primary text-primary-foreground hover:opacity-90 transition">
            Open Briefing
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-border bg-background/70 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">Keonjhar District</span>
            <ChevronRight className="size-3.5 text-muted-foreground" />
            <span className="font-medium capitalize">
              {path === "/" ? "Overview" : path.replace("/", "")}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-md border border-border bg-panel/60">
              <span className="size-1.5 rounded-full bg-success pulse-dot" />
              <span className="text-[10px] font-mono tracking-widest text-muted-foreground">LIVE · FY 2024-25</span>
            </div>
            <button className="size-8 rounded-md border border-border bg-panel/60 grid place-items-center text-muted-foreground hover:text-foreground transition relative">
              <Bell className="size-3.5" />
              <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-accent" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-border">
              <div className="size-7 rounded-full grid place-items-center text-[10px] font-bold"
                style={{ background: "var(--gradient-saffron)" }}>
                AS
              </div>
              <div className="hidden md:block text-xs leading-tight">
                <p className="font-medium">A. Singh, IAS</p>
                <p className="text-muted-foreground text-[10px]">District Collector</p>
              </div>
            </div>
          </div>
        </header>

        {/* Ticker */}
        <div className="h-7 border-b border-border bg-panel/40 overflow-hidden flex items-center">
          <div className="px-3 h-full flex items-center gap-2 border-r border-border bg-primary/10">
            <Activity className="size-3 text-primary" />
            <span className="text-[10px] font-mono tracking-widest text-primary">SIGNAL</span>
          </div>
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <div className="inline-flex gap-8 ticker-anim text-[10px] font-mono tracking-widest text-muted-foreground">
              {[...tickers, ...tickers, ...tickers].map((t, i) => (
                <span key={i} className="inline-flex items-center gap-2">
                  <span className="size-1 rounded-full bg-primary/60" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
