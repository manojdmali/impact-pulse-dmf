import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Wallet, FolderKanban, GanttChartSquare, Map as MapIcon,
  HeartPulse, ShieldCheck, Sparkles, Search, Bell, ChevronRight, Activity,
  Sun, Moon, FileBarChart, MessageSquare, Mic, ArrowRight, Bot,
  MapPinned, Calendar, Layers, Filter, Share2, Download,
} from "lucide-react";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/ai", label: "AI Search & Reports", icon: Bot, highlight: true },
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
  "GROUNDWATER ALERT · KOIDA W-12",
  "Q4 FORECAST +9.2% YoY",
];

const quickPrompts = [
  "Generate Q4 fund utilization report",
  "Show delayed projects in Champua block",
  "Compare beneficiary reach across 6 blocks",
  "Forecast next quarter inflow",
];

const ODISHA_DISTRICTS = [
  "Keonjhar", "Sundargarh", "Jharsuguda", "Angul", "Jajpur", "Mayurbhanj",
  "Koraput", "Kalahandi", "Rayagada", "Dhenkanal", "Sambalpur", "Deogarh",
  "Balangir", "Boudh", "Cuttack", "Khordha",
];
const FY_OPTIONS = ["FY 2024-25", "FY 2023-24", "FY 2022-23", "FY 2021-22"];
const SECTOR_OPTIONS = ["All Sectors", "Drinking Water", "Healthcare", "Education", "Roads & Infra", "Skill Dev", "Sanitation", "Livelihood"];
const STATUS_OPTIONS = ["All Status", "On Track", "Delayed", "Completed", "Proposal"];

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("dmf-theme")) as "light" | "dark" | null;
    const initial = saved ?? "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try { localStorage.setItem("dmf-theme", next); } catch {}
  };
  return { theme, toggle };
}

export function AppShell() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("Keonjhar");
  const [fy, setFy] = useState(FY_OPTIONS[0]);
  const [sector, setSector] = useState(SECTOR_OPTIONS[0]);
  const [status, setStatus] = useState(STATUS_OPTIONS[0]);

  const submitSearch = (q?: string) => {
    const value = (q ?? query).trim();
    if (!value) { navigate({ to: "/ai" }); return; }
    navigate({ to: "/ai", search: { q: value } as never });
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-border bg-panel flex flex-col">
        {/* Brand strip — Odisha Gov */}
        <div className="px-4 py-3.5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-md flex items-center justify-center font-display font-bold text-lg shadow-sm"
              style={{ background: "var(--gradient-saffron)", color: "var(--accent-foreground)" }}>
              ଓ
            </div>
            <div className="leading-tight">
              <p className="font-display font-semibold text-sm">DMF Command</p>
              <p className="text-[10px] font-mono text-muted-foreground tracking-[0.18em] uppercase">Govt · Odisha</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success pulse-dot" />
            Live · FY 2024-25
          </div>
        </div>

        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          <p className="px-3 pb-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/70">Monitoring</p>
          {nav.map((item) => {
            const Icon = item.icon;
            const active = path === item.to;
            const isHighlight = "highlight" in item && item.highlight;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors relative ${
                  active
                    ? "bg-primary/10 text-primary font-medium"
                    : isHighlight
                      ? "text-foreground hover:bg-accent/15"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-primary" />
                )}
                <Icon className={`size-4 ${isHighlight && !active ? "text-accent" : ""}`} />
                <span>{item.label}</span>
                {isHighlight && !active && (
                  <span className="ml-auto text-[9px] font-bold font-mono px-1.5 py-0.5 rounded bg-accent/20 text-accent">AI</span>
                )}
                {active && <ChevronRight className="size-3.5 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="m-3 panel-glow p-3.5">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="size-3.5 text-primary" />
            <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-primary font-semibold">AI Co-Pilot</p>
          </div>
          <p className="text-xs text-foreground/80 leading-relaxed">
            4 anomalies detected this week. Open the AI assistant for analysis & report generation.
          </p>
          <button
            onClick={() => navigate({ to: "/ai" })}
            className="mt-3 w-full text-xs font-semibold px-2.5 py-2 rounded-md text-primary-foreground hover:opacity-90 transition inline-flex items-center justify-center gap-1.5"
            style={{ background: "var(--gradient-cyber)" }}
          >
            <MessageSquare className="size-3.5" /> Open Assistant
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="border-b border-border bg-panel/80 backdrop-blur-xl sticky top-0 z-30">
          {/* Row 1 — gov strip */}
          <div className="h-9 px-6 flex items-center justify-between border-b border-border/60 text-[10px] font-mono tracking-[0.18em] uppercase">
            <div className="flex items-center gap-3 text-muted-foreground">
              <span className="hidden sm:inline">Government of Odisha</span>
              <span className="hidden sm:inline text-border">·</span>
              <span>Steel & Mines Department</span>
              <span className="text-border">·</span>
              <span className="text-primary font-semibold">DMF · {district}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="hidden md:inline">Helpline 1800-345-6770</span>
            </div>
          </div>

          {/* Row 2 — main header with hero search */}
          <div className="px-6 py-3.5 flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm shrink-0">
              <span className="text-muted-foreground">{district}</span>
              <ChevronRight className="size-3.5 text-muted-foreground" />
              <span className="font-medium capitalize">
                {path === "/" ? "Overview" : path === "/ai" ? "AI Search & Reports" : path.replace("/", "")}
              </span>
            </div>

            {/* Hero AI Search — Google-style pill */}
            <div className="flex-1 max-w-2xl mx-auto w-full">
              <form
                onSubmit={(e) => { e.preventDefault(); submitSearch(); }}
                className="group relative flex items-center gap-2 h-12 pl-5 pr-2 rounded-full bg-background border border-border hover:border-primary/40 focus-within:border-primary focus-within:shadow-[var(--shadow-glow)] transition-all"
              >
                <Sparkles className="size-4 text-accent shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask AI or generate a report — e.g. 'Q4 fund utilization in Joda'"
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground/70"
                />
                <button type="button" className="size-8 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-muted transition" title="Voice query">
                  <Mic className="size-4" />
                </button>
                <button type="button" onClick={() => navigator.share?.({ title: "DMF AI Search", text: query, url: location.href }).catch(()=>{})} className="hidden sm:grid size-8 rounded-full place-items-center text-muted-foreground hover:text-primary hover:bg-muted transition" title="Share">
                  <Share2 className="size-4" />
                </button>
                <button type="button" onClick={() => submitSearch(query || "Generate full district report")} className="hidden sm:grid size-8 rounded-full place-items-center text-muted-foreground hover:text-primary hover:bg-muted transition" title="Export report">
                  <Download className="size-4" />
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 rounded-full text-xs font-semibold text-primary-foreground inline-flex items-center gap-1.5 hover:opacity-95 transition shrink-0"
                  style={{ background: "var(--gradient-cyber)" }}
                >
                  <Search className="size-3.5" /> Search
                </button>
              </form>
              <div className="mt-1.5 px-2 flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase text-muted-foreground">
                <span className="text-accent font-semibold">AI Search & Report Generation</span>
                <span className="text-border">·</span>
                <span>Powered by ODISHA-LLM v2.1</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={toggle}
                className="size-9 rounded-md border border-border bg-panel grid place-items-center text-muted-foreground hover:text-foreground hover:bg-muted transition"
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
              <button className="size-9 rounded-md border border-border bg-panel grid place-items-center text-muted-foreground hover:text-foreground hover:bg-muted transition relative">
                <Bell className="size-4" />
                <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-accent" />
              </button>
              <div className="hidden lg:flex items-center gap-2 pl-3 ml-1 border-l border-border">
                <div className="size-8 rounded-full grid place-items-center text-[11px] font-bold text-primary-foreground"
                  style={{ background: "var(--gradient-cyber)" }}>
                  AS
                </div>
                <div className="text-xs leading-tight">
                  <p className="font-semibold">A. Singh, IAS</p>
                  <p className="text-muted-foreground text-[10px]">District Collector</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3 — Filters bar */}
          <div className="px-6 pb-2.5 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground shrink-0 inline-flex items-center gap-1">
              <Filter className="size-3" /> Filters:
            </span>
            <FilterSelect icon={MapPinned} value={district} onChange={setDistrict} options={ODISHA_DISTRICTS} label="District" />
            <FilterSelect icon={Calendar} value={fy} onChange={setFy} options={FY_OPTIONS} label="FY" />
            <FilterSelect icon={Layers} value={sector} onChange={setSector} options={SECTOR_OPTIONS} label="Sector" />
            <FilterSelect icon={Activity} value={status} onChange={setStatus} options={STATUS_OPTIONS} label="Status" />
            <button
              onClick={() => { setDistrict("Keonjhar"); setFy(FY_OPTIONS[0]); setSector(SECTOR_OPTIONS[0]); setStatus(STATUS_OPTIONS[0]); }}
              className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded text-muted-foreground hover:text-primary transition"
            >
              Reset
            </button>
            <span className="mx-2 h-4 w-px bg-border shrink-0" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground shrink-0">Try:</span>
            {quickPrompts.slice(0, 2).map((p) => (
              <button
                key={p}
                onClick={() => submitSearch(p)}
                className="shrink-0 text-[11px] px-2.5 py-1 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary text-muted-foreground transition inline-flex items-center gap-1.5"
              >
                <FileBarChart className="size-3" /> {p}
              </button>
            ))}
          </div>
        </header>

        {/* Ticker */}
        <div className="h-7 border-b border-border bg-panel-2 overflow-hidden flex items-center">
          <div className="px-3 h-full flex items-center gap-2 border-r border-border bg-primary/8">
            <Activity className="size-3 text-primary" />
            <span className="text-[10px] font-mono tracking-widest text-primary font-semibold">SIGNAL</span>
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

export { ArrowRight };

function FilterSelect({
  icon: Icon, value, onChange, options, label,
}: {
  icon: typeof MapPinned; value: string; onChange: (v: string) => void; options: readonly string[]; label: string;
}) {
  return (
    <label className="shrink-0 inline-flex items-center gap-1.5 h-7 pl-2 pr-1 rounded-full border border-border bg-background hover:border-primary/40 focus-within:border-primary transition group">
      <Icon className="size-3 text-primary" />
      <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent outline-none text-[11px] font-medium pr-1 py-1 cursor-pointer max-w-[110px]"
        title={label}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-panel text-foreground">{o}</option>
        ))}
      </select>
    </label>
  );
}
