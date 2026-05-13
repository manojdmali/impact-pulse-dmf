import { createFileRoute } from "@tanstack/react-router";
import { PanelHeader } from "@/components/dashboard/PanelHeader";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Wallet, FileCheck2, AlertTriangle, Banknote } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fundTrend } from "@/lib/dmf-data";

export const Route = createFileRoute("/finance")({
  head: () => ({ meta: [{ title: "Finance · DMF Command Center" }] }),
  component: Finance,
});

const ledger = [
  { date: "12 Mar 2025", ref: "DMF/REC/24-1142", desc: "Royalty · Tata Steel Joda West", debit: "—", credit: "₹38.40 Cr", bal: "₹2,179 Cr" },
  { date: "08 Mar 2025", ref: "DMF/EXP/24-0982", desc: "Release · CHC Joda Upgradation", debit: "₹4.20 Cr", credit: "—", bal: "₹2,141 Cr" },
  { date: "04 Mar 2025", ref: "DMF/REC/24-1138", desc: "Royalty · Aditya Aluminium", debit: "—", credit: "₹22.10 Cr", bal: "₹2,145 Cr" },
  { date: "01 Mar 2025", ref: "DMF/EXP/24-0976", desc: "Release · Pipe Water Koida Phase-II", debit: "₹6.80 Cr", credit: "—", bal: "₹2,123 Cr" },
  { date: "26 Feb 2025", ref: "DMF/INT/24-0042", desc: "Interest accrued · Treasury", debit: "—", credit: "₹3.92 Cr", bal: "₹2,130 Cr" },
];

export default function Finance() { return <FinancePage />; }
function FinancePage() {
  const tooltipStyle = { background: "oklch(0.18 0.025 250)", border: "1px solid oklch(1 0 0 / 12%)", borderRadius: 6, fontSize: 11, fontFamily: "var(--font-mono)", color: "oklch(0.96 0.01 240)" };
  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Treasury</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Financial Ledger & Audit Trail</h1>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Available Balance" value="₹2,179.3" unit="Cr" icon={Wallet} accent="cyber" delta="+8.2%" deltaTone="up" />
        <KpiCard label="Sanctioned" value="₹3,102.1" unit="Cr" icon={Banknote} accent="saffron" delta="72%" deltaTone="neutral" />
        <KpiCard label="UC Submitted" value="94.2" unit="%" icon={FileCheck2} accent="success" delta="+2.1pp" deltaTone="up" />
        <KpiCard label="Pending Liabilities" value="₹148.6" unit="Cr" icon={AlertTriangle} accent="warning" delta="-12 wk" deltaTone="down" />
      </div>

      <div className="panel">
        <PanelHeader kicker="Receipts vs Releases" title="12-month Treasury Flow (₹ Cr)" />
        <div className="p-4 h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fundTrend}>
              <defs>
                <linearGradient id="fin-a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--grid-line)" vertical={false} />
              <XAxis dataKey="month" stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.6 0.02 245)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="inflow" stroke="oklch(0.82 0.16 200)" strokeWidth={2} fill="url(#fin-a)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <PanelHeader kicker="Ledger" title="Recent Treasury Transactions" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                <th className="text-left font-medium px-5 py-3 border-b border-border">Date</th>
                <th className="text-left font-medium px-5 py-3 border-b border-border">Reference</th>
                <th className="text-left font-medium px-5 py-3 border-b border-border">Description</th>
                <th className="text-right font-medium px-5 py-3 border-b border-border">Debit</th>
                <th className="text-right font-medium px-5 py-3 border-b border-border">Credit</th>
                <th className="text-right font-medium px-5 py-3 border-b border-border">Balance</th>
              </tr>
            </thead>
            <tbody>
              {ledger.map((l) => (
                <tr key={l.ref} className="border-b border-border/60 hover:bg-muted/20 transition">
                  <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">{l.date}</td>
                  <td className="px-5 py-3.5 font-mono text-xs">{l.ref}</td>
                  <td className="px-5 py-3.5">{l.desc}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-warning">{l.debit}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-success">{l.credit}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold">{l.bal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
