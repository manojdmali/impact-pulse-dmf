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
      text: "I found 124 delayed projects across 6 blocks. The top concentration is in Champua (38 projects, primarily Roads & Infra). Recommended action: escalate 4 road projects to PIU.",
      meta: {
        kind: "alert", title: "Delayed Projects · Snapshot",
        rows: [
          { label: "Champua", value: "38 delayed" },
          { label: "Joda", value: "26 delayed" },
          { label: "Banspal", value: "21 delayed" },
          { label: "Koida", value: "17 delayed" },
        ],
      },
    };
  }
  if (lower.includes("forecast") || lower.includes("inflow")) {
    return {
      role: "assistant",
      text: "Projected Q4 royalty inflow is ₹248 Cr (+9.2% YoY) based on the trend from 14 active mining leases. March 2025 alone contributed ₹81.4 Cr.",
      meta: {
        kind: "chart", title: "Q4 Forecast",
        rows: [
          { label: "Jan", value: "₹67 Cr" },
          { label: "Feb", value: "₹72 Cr" },
          { label: "Mar", value: "₹81 Cr" },
          { label: "Apr (est.)", value: "₹85 Cr" },
        ],
      },
    };
  }
  if (lower.includes("report") || lower.includes("utilization") || lower.includes("q4")) {
    return {
      role: "assistant",
      text: "Drafting the Q4 Fund Utilization Report for Keonjhar. Total receipt ₹4,284.5 Cr · Utilized ₹2,105.2 Cr (49.1%). Click below to download the audit-ready PDF.",
      meta: {
        kind: "report", title: "Q4 Fund Utilization · FY 2024-25",
        rows: [
          { label: "Total Receipt", value: "₹4,284.5 Cr" },
          { label: "Utilized", value: "₹2,105.2 Cr (49.1%)" },
          { label: "Active Projects", value: "1,474" },
          { label: "Beneficiaries", value: "24.8 Lakh" },
        ],
      },
    };
  }
  if (lower.includes("block") || lower.includes("beneficiary")) {
    return {
      role: "assistant",
      text: "Across 6 active blocks, total reach is 24.8 lakh beneficiaries. Barbil leads with 1.98 L (₹510 Cr deployed), followed by Joda 1.84 L.",
      meta: {
        kind: "chart", title: "Block-wise Beneficiary Reach",
        rows: [
          { label: "Barbil", value: "1.98 L" },
          { label: "Joda", value: "1.84 L" },
          { label: "Champua", value: "1.56 L" },
          { label: "Banspal", value: "1.12 L" },
        ],
      },
    };
  }
  return {
    role: "assistant",
    text: `Here's what I found for "${q}". I scanned 1,474 active projects and 13 blocks. Ask me to generate a specific report, surface anomalies, or compare sectors and I'll produce a downloadable brief.`,
  };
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
  const endRef = useRef<HTMLDivElement>(null);

  const send = (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setTimeout(() => {
      setMessages((m) => [...m, generateReply(text)]);
    }, 450);
  };

  // process incoming ?q= from header search
  useEffect(() => {
    if (q) send(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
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
            <button className="text-[11px] font-medium px-3 py-1.5 rounded-md border border-border hover:bg-muted transition inline-flex items-center gap-1.5">
              <Download className="size-3.5" /> Export Chat
            </button>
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
                <div className={`max-w-[78%] ${m.role === "user" ? "items-end" : ""}`}>
                  <div className={`p-3.5 rounded-xl ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-muted/60 border border-border rounded-tl-sm"
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
                  </div>

                  {m.meta && (
                    <div className="mt-2 panel p-3.5">
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-2">
                          {m.meta.kind === "report" && <FileText className="size-3.5 text-primary" />}
                          {m.meta.kind === "chart" && <BarChart3 className="size-3.5 text-primary" />}
                          {m.meta.kind === "alert" && <AlertTriangle className="size-3.5 text-warning" />}
                          <p className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground">{m.meta.title}</p>
                        </div>
                        {m.meta.kind === "report" && (
                          <button className="text-[10px] font-semibold px-2 py-1 rounded text-primary-foreground inline-flex items-center gap-1"
                            style={{ background: "var(--gradient-cyber)" }}>
                            <Download className="size-3" /> PDF
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {m.meta.rows?.map((r) => (
                          <div key={r.label} className="bg-background/60 border border-border rounded-md px-2.5 py-2">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{r.label}</p>
                            <p className="text-sm font-semibold mt-0.5">{r.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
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
            <form
              onSubmit={(e) => { e.preventDefault(); send(); }}
              className="flex items-center gap-2 h-12 pl-4 pr-2 rounded-full bg-background border border-border focus-within:border-primary focus-within:shadow-[var(--shadow-glow)] transition"
            >
              <Sparkles className="size-4 text-accent shrink-0" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about DMF — funds, projects, blocks, audits…"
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
                className="h-9 px-4 rounded-full text-xs font-semibold text-primary-foreground inline-flex items-center gap-1.5 hover:opacity-95 transition"
                style={{ background: "var(--gradient-cyber)" }}
              >
                <Send className="size-3.5" /> Send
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
