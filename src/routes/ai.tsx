import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Sparkles, Send, FileBarChart, FileText, Download, BarChart3,
  TrendingUp, AlertTriangle, MapPin, Mic, Paperclip, Bot, User2, Wand2,
  Share2, ExternalLink, Loader2, Copy, Printer,
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  AreaChart, Area,
} from "recharts";

type SearchSchema = { q?: string };

export const Route = createFileRoute("/ai")({
  validateSearch: (search: Record<string, unknown>): SearchSchema => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "AI Search & Report Generation · DMF Command Center" },
      { name: "description", content: "Conversational AI assistant for the DMF fund — ask questions, surface anomalies, and auto-generate audit-ready reports for Keonjhar district." },
    ],
  }),
  component: AiAssistant,
});

type Msg = {
  role: "user" | "assistant";
  text: string;
  meta?: {
    kind: "report" | "chart" | "alert";
    title?: string;
    rows?: { label: string; value: string }[];
    chart?: { type: "bar" | "area"; data: { label: string; value: number }[]; unit?: string };
    table?: { columns: string[]; rows: (string | number)[][] };
    kpis?: { label: string; value: string; delta?: string }[];
    reportLink?: string;
  };
};

const suggestions = [
  { icon: FileBarChart, label: "Generate Q4 fund utilization report" },
  { icon: AlertTriangle, label: "List all delayed projects across blocks" },
  { icon: TrendingUp, label: "Forecast next quarter royalty inflow" },
  { icon: MapPin, label: "Block-wise beneficiary reach summary" },
  { icon: BarChart3, label: "Compare sector spend vs allocation" },
  { icon: FileText, label: "Draft executive briefing for collector" },
];

const reportTemplates = [
  { title: "Quarterly Utilization Report", desc: "Fund inflow, releases, UCs", time: "~12s" },
  { title: "Project Status Brief", desc: "Physical & financial progress", time: "~8s" },
  { title: "Block Performance Card", desc: "Beneficiaries, projects, issues", time: "~10s" },
  { title: "Audit Compliance Pack", desc: "AG observations & responses", time: "~18s" },
];

function generateReply(q: string): Msg {
  const lower = q.toLowerCase();
  if (lower.includes("delay")) {
    return {
      role: "assistant",
      text: "I found **124 delayed projects** across 6 blocks. The top concentration is in **Champua (38)**, primarily Roads & Infra. Recommended: escalate 4 road projects to PIU.",
      meta: {
        kind: "alert", title: "Delayed Projects · Snapshot",
        kpis: [
          { label: "Total Delayed", value: "124", delta: "-3 WoW" },
          { label: "Critical (>180d)", value: "27", delta: "+2" },
          { label: "Avg Slippage", value: "47 d" },
          { label: "Cost Overrun", value: "₹38.2 Cr" },
        ],
        chart: { type: "bar", unit: "projects", data: [
          { label: "Champua", value: 38 }, { label: "Joda", value: 26 },
          { label: "Banspal", value: 21 }, { label: "Koida", value: 17 },
          { label: "Barbil", value: 12 }, { label: "Patna", value: 10 },
        ]},
        table: { columns: ["Project ID", "Block", "Sector", "Delay (d)", "Status"], rows: [
          ["KJR-RD-2241", "Champua", "Roads", 187, "Critical"],
          ["KJR-WS-1908", "Joda", "Water", 142, "Critical"],
          ["KJR-ED-3304", "Banspal", "Education", 98, "High"],
          ["KJR-HL-2612", "Koida", "Health", 76, "Med"],
        ]},
        reportLink: "/projects",
      },
    };
  }
  if (lower.includes("forecast") || lower.includes("inflow")) {
    return {
      role: "assistant",
      text: "Projected **Q4 royalty inflow ₹248 Cr (+9.2% YoY)** based on the trend from 14 active mining leases. March 2025 alone contributed ₹81.4 Cr.",
      meta: {
        kind: "chart", title: "Q4 Forecast · Royalty Inflow",
        kpis: [
          { label: "Q4 Forecast", value: "₹248 Cr", delta: "+9.2% YoY" },
          { label: "Confidence", value: "92%" },
          { label: "Active Leases", value: "14" },
          { label: "Mar Actual", value: "₹81.4 Cr" },
        ],
        chart: { type: "area", unit: "₹ Cr", data: [
          { label: "Oct", value: 58 }, { label: "Nov", value: 64 },
          { label: "Dec", value: 70 }, { label: "Jan", value: 67 },
          { label: "Feb", value: 72 }, { label: "Mar", value: 81 },
          { label: "Apr*", value: 85 },
        ]},
        reportLink: "/finance",
      },
    };
  }
  if (lower.includes("report") || lower.includes("utilization") || lower.includes("q4")) {
    return {
      role: "assistant",
      text: "Drafted the **Q4 Fund Utilization Report** for Keonjhar. Total receipt **₹4,284.5 Cr** · Utilized **₹2,105.2 Cr (49.1%)**.",
      meta: {
        kind: "report", title: "Q4 Fund Utilization · FY 2024-25",
        kpis: [
          { label: "Total Receipt", value: "₹4,284.5 Cr", delta: "+7.8%" },
          { label: "Utilized", value: "₹2,105.2 Cr", delta: "49.1%" },
          { label: "Projects", value: "1,474", delta: "+86" },
          { label: "Beneficiaries", value: "24.8 L", delta: "+1.2 L" },
        ],
        chart: { type: "bar", unit: "₹ Cr", data: [
          { label: "Water", value: 412 }, { label: "Health", value: 386 },
          { label: "Education", value: 348 }, { label: "Roads", value: 298 },
          { label: "Skill", value: 184 }, { label: "Sanitation", value: 142 },
        ]},
        table: { columns: ["Sector", "Allocated", "Released", "Utilized", "% Util."], rows: [
          ["Drinking Water", "₹680 Cr", "₹540 Cr", "₹412 Cr", "60.6%"],
          ["Healthcare", "₹620 Cr", "₹495 Cr", "₹386 Cr", "62.3%"],
          ["Education", "₹580 Cr", "₹460 Cr", "₹348 Cr", "60.0%"],
          ["Roads & Infra", "₹540 Cr", "₹390 Cr", "₹298 Cr", "55.2%"],
        ]},
        reportLink: "/finance",
      },
    };
  }
  if (lower.includes("block") || lower.includes("beneficiary")) {
    return {
      role: "assistant",
      text: "Across 6 active blocks, **total reach is 24.8 lakh beneficiaries**. **Barbil leads with 1.98 L** (₹510 Cr deployed).",
      meta: {
        kind: "chart", title: "Block-wise Beneficiary Reach",
        kpis: [
          { label: "Total Reach", value: "24.8 L" },
          { label: "Top Block", value: "Barbil" },
          { label: "Avg / Block", value: "1.42 L" },
          { label: "Coverage", value: "78%" },
        ],
        chart: { type: "bar", unit: "Lakh", data: [
          { label: "Barbil", value: 1.98 }, { label: "Joda", value: 1.84 },
          { label: "Champua", value: 1.56 }, { label: "Banspal", value: 1.12 },
          { label: "Koida", value: 0.94 }, { label: "Patna", value: 0.78 },
        ]},
        reportLink: "/impact",
      },
    };
  }
  return {
    role: "assistant",
    text: `Here's what I found for **"${q}"**. I scanned 1,474 active projects and 13 blocks. Ask me to generate a specific report, surface anomalies, or compare sectors.`,
    meta: {
      kind: "chart", title: "District Snapshot",
      kpis: [
        { label: "Projects", value: "1,474" }, { label: "Blocks", value: "13" },
        { label: "Funds", value: "₹4,284 Cr" }, { label: "Beneficiaries", value: "24.8 L" },
      ],
      reportLink: "/",
    },
  };
}

function formatBold(s: string) {
  const escaped = s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));
  return escaped.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
}

function ThinkingBubble() {
  return (
    <div className="flex gap-3 fade-up">
      <div className="size-8 rounded-full grid place-items-center shrink-0" style={{ background: "var(--gradient-cyber)" }}>
        <Bot className="size-4 text-primary-foreground" />
      </div>
      <div className="bg-muted/60 border border-border rounded-xl rounded-tl-sm px-4 py-3 inline-flex items-center gap-2.5">
        <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">Analyzing</span>
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-primary typing-dot" style={{ animationDelay: "0s" }} />
          <span className="size-1.5 rounded-full bg-primary typing-dot" style={{ animationDelay: "0.2s" }} />
          <span className="size-1.5 rounded-full bg-primary typing-dot" style={{ animationDelay: "0.4s" }} />
        </span>
      </div>
    </div>
  );
}

function ResponseCard({ meta }: { meta: NonNullable<Msg["meta"]> }) {
  const tooltipStyle = {
    background: "var(--panel)", border: "1px solid var(--border)",
    borderRadius: 8, fontSize: 11, color: "var(--foreground)",
  };
  return (
    <div className="mt-2 panel p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {meta.kind === "report" && <FileText className="size-3.5 text-primary shrink-0" />}
          {meta.kind === "chart" && <BarChart3 className="size-3.5 text-primary shrink-0" />}
          {meta.kind === "alert" && <AlertTriangle className="size-3.5 text-warning shrink-0" />}
          <p className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground truncate">{meta.title}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button onClick={() => navigator.clipboard.writeText(meta.title || "")} title="Copy"
            className="size-7 grid place-items-center rounded text-muted-foreground hover:text-primary hover:bg-muted transition">
            <Copy className="size-3" />
          </button>
          <button title="Share"
            onClick={() => { navigator.share?.({ title: meta.title, text: meta.title }).catch(() => {}); }}
            className="size-7 grid place-items-center rounded text-muted-foreground hover:text-primary hover:bg-muted transition">
            <Share2 className="size-3" />
          </button>
          {(meta.kind === "report" || meta.reportLink) && (
            <button className="text-[10px] font-semibold px-2 py-1 rounded text-primary-foreground inline-flex items-center gap-1"
              style={{ background: "var(--gradient-cyber)" }}>
              <Download className="size-3" /> PDF
            </button>
          )}
        </div>
      </div>

      {meta.kpis && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {meta.kpis.map((k) => (
            <div key={k.label} className="bg-background/60 border border-border rounded-md px-2.5 py-2">
              <p className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground">{k.label}</p>
              <p className="text-base font-display font-semibold mt-0.5 leading-tight">{k.value}</p>
              {k.delta && <p className="text-[10px] text-success font-mono mt-0.5">{k.delta}</p>}
            </div>
          ))}
        </div>
      )}

      {meta.chart && (
        <div className="h-44 -mx-1">
          <ResponsiveContainer width="100%" height="100%">
            {meta.chart.type === "bar" ? (
              <BarChart data={meta.chart.data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "color-mix(in oklab, var(--primary) 8%, transparent)" }} />
                <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <AreaChart data={meta.chart.data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="ai-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2} fill="url(#ai-area)" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      {meta.table && (
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full text-xs">
            <thead className="bg-muted/50">
              <tr>
                {meta.table.columns.map((c) => (
                  <th key={c} className="text-left px-2.5 py-1.5 font-mono uppercase tracking-wider text-[9px] text-muted-foreground">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {meta.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-border hover:bg-muted/30 transition">
                  {row.map((cell, j) => (
                    <td key={j} className="px-2.5 py-1.5 font-mono">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {meta.rows && !meta.kpis && (
        <div className="grid grid-cols-2 gap-2">
          {meta.rows.map((r) => (
            <div key={r.label} className="bg-background/60 border border-border rounded-md px-2.5 py-2">
              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{r.label}</p>
              <p className="text-sm font-semibold mt-0.5">{r.value}</p>
            </div>
          ))}
        </div>
      )}

      {meta.reportLink && (
        <a href={meta.reportLink}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline">
          View detailed report <ExternalLink className="size-3" />
        </a>
      )}
    </div>
  );
}


function AiAssistant() {
  const { q } = Route.useSearch();
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Namaskar 🙏 I'm the DMF AI Assistant for Keonjhar. Ask me about funds, projects, blocks, beneficiaries — or pick a template to auto-generate a report.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const send = (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || thinking) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, generateReply(text)]);
      setThinking(false);
    }, 1400);
  };

  // process incoming ?q= from header search
  useEffect(() => {
    if (q) send(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const exportChat = () => {
    const text = messages.map((m) => `[${m.role.toUpperCase()}]\n${m.text}\n`).join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `dmf-ai-chat-${Date.now()}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };
  const shareChat = async () => {
    const text = messages.map((m) => `${m.role}: ${m.text}`).join("\n\n");
    try {
      if (navigator.share) await navigator.share({ title: "DMF AI Chat", text });
      else await navigator.clipboard.writeText(text);
    } catch {}
  };

  const headerHelpers = useMemo(() => suggestions.slice(0, 3), []);

  return (
    <div className="grid grid-cols-12 gap-6 p-6 max-w-[1500px] mx-auto">
      {/* Templates rail */}
      <aside className="col-span-12 lg:col-span-3 space-y-4">
        <div className="panel p-4">
          <div className="flex items-center gap-2 mb-3">
            <Wand2 className="size-4 text-accent" />
            <h2 className="font-display font-semibold text-sm">Report Templates</h2>
          </div>
          <div className="space-y-2">
            {reportTemplates.map((t) => (
              <button
                key={t.title}
                onClick={() => send(`Generate ${t.title}`)}
                className="w-full text-left p-3 rounded-md border border-border hover:border-primary/40 hover:bg-muted/50 transition group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium">{t.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{t.desc}</p>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground shrink-0 mt-0.5">{t.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="panel-glow p-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold mb-2">AI Capabilities</p>
          <ul className="space-y-1.5 text-xs text-foreground/80">
            <li className="flex gap-2"><span className="text-accent">•</span> Natural language queries on 1,474 projects</li>
            <li className="flex gap-2"><span className="text-accent">•</span> Auto-generate audit-ready PDF reports</li>
            <li className="flex gap-2"><span className="text-accent">•</span> Anomaly detection & escalation routing</li>
            <li className="flex gap-2"><span className="text-accent">•</span> Multi-lingual: English, ଓଡ଼ିଆ, हिंदी</li>
          </ul>
        </div>
      </aside>

      {/* Chat */}
      <section className="col-span-12 lg:col-span-9">
        <div className="panel flex flex-col h-[calc(100vh-14rem)] min-h-[600px]">
          {/* Chat header */}
          <div className="px-5 py-4 border-b border-border flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full grid place-items-center shrink-0"
                style={{ background: "var(--gradient-cyber)" }}>
                <Bot className="size-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-lg font-semibold leading-none">DMF AI Assistant</h1>
                <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-success pulse-dot" />
                  Online · ODISHA-LLM v2.1 · Connected to live DMF data
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={shareChat} className="text-[11px] font-medium px-3 py-1.5 rounded-md border border-border hover:border-primary/40 hover:text-primary transition inline-flex items-center gap-1.5">
                <Share2 className="size-3.5" /> Share
              </button>
              <button onClick={() => window.print()} className="text-[11px] font-medium px-3 py-1.5 rounded-md border border-border hover:border-primary/40 hover:text-primary transition inline-flex items-center gap-1.5">
                <Printer className="size-3.5" /> Print
              </button>
              <button onClick={exportChat} className="text-[11px] font-semibold px-3 py-1.5 rounded-md text-primary-foreground inline-flex items-center gap-1.5"
                style={{ background: "var(--gradient-cyber)" }}>
                <Download className="size-3.5" /> Export
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 fade-up ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`size-8 rounded-full grid place-items-center shrink-0 ${
                  m.role === "user" ? "bg-accent/15 text-accent" : ""
                }`}
                  style={m.role === "assistant" ? { background: "var(--gradient-cyber)" } : undefined}>
                  {m.role === "user" ? <User2 className="size-4" /> : <Bot className="size-4 text-primary-foreground" />}
                </div>
                <div className={`max-w-[82%] flex-1 ${m.role === "user" ? "items-end" : ""}`}>
                  <div className={`p-3.5 rounded-xl ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-muted/60 border border-border rounded-tl-sm"
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: formatBold(m.text) }} />
                  </div>

                  {m.meta && (
                    <ResponseCard meta={m.meta} />
                  )}
                </div>
              </div>
            ))}
            {thinking && <ThinkingBubble />}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-5 pb-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Suggested prompts</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {headerHelpers.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.label}
                      onClick={() => send(s.label)}
                      className="text-left p-3 rounded-md border border-border bg-background hover:border-primary/40 hover:bg-muted/40 transition flex items-start gap-2"
                    >
                      <Icon className="size-3.5 text-primary mt-0.5 shrink-0" />
                      <span className="text-xs">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Composer */}
          <div className="p-4 border-t border-border bg-panel-2/50">
            {thinking && <div className="mb-2 h-0.5 rounded-full bg-muted shimmer-bar" />}
            <form
              onSubmit={(e) => { e.preventDefault(); send(); }}
              className={`flex items-center gap-2 h-12 pl-4 pr-2 rounded-full bg-background border transition ${
                thinking ? "border-primary/60 shadow-[var(--shadow-glow)]" : "border-border focus-within:border-primary focus-within:shadow-[var(--shadow-glow)]"
              }`}
            >
              {thinking
                ? <Loader2 className="size-4 text-primary shrink-0 spin-slow" />
                : <Sparkles className="size-4 text-accent shrink-0" />}
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={thinking ? "AI is generating your response…" : "Ask anything about DMF — funds, projects, blocks, audits…"}
                disabled={thinking}
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground/70"
              />
              <button type="button" className="size-8 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-muted transition" title="Attach">
                <Paperclip className="size-4" />
              </button>
              <button type="button" className="size-8 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-muted transition" title="Voice">
                <Mic className="size-4" />
              </button>
              <button
                type="submit"
                disabled={thinking}
                className="h-9 px-4 rounded-full text-xs font-semibold text-primary-foreground inline-flex items-center gap-1.5 hover:opacity-95 transition disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: "var(--gradient-cyber)" }}
              >
                {thinking ? <><Loader2 className="size-3.5 spin-slow" /> Thinking</> : <><Send className="size-3.5" /> Send</>}
              </button>
            </form>
            <p className="text-[10px] font-mono text-muted-foreground mt-2 px-2 tracking-wider">
              AI may produce indicative outputs. Cross-verify financial figures with treasury records before publication.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
