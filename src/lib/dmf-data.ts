export const fundTrend = [
  { month: "Apr", inflow: 28, utilized: 22 },
  { month: "May", inflow: 35, utilized: 26 },
  { month: "Jun", inflow: 42, utilized: 31 },
  { month: "Jul", inflow: 38, utilized: 34 },
  { month: "Aug", inflow: 51, utilized: 39 },
  { month: "Sep", inflow: 47, utilized: 42 },
  { month: "Oct", inflow: 58, utilized: 44 },
  { month: "Nov", inflow: 62, utilized: 49 },
  { month: "Dec", inflow: 55, utilized: 53 },
  { month: "Jan", inflow: 67, utilized: 58 },
  { month: "Feb", inflow: 72, utilized: 61 },
  { month: "Mar", inflow: 81, utilized: 64 },
];

export const sectorAllocation = [
  { sector: "Drinking Water", value: 842, pct: 28, color: "var(--cyber)" },
  { sector: "Education & Skill", value: 610, pct: 20, color: "oklch(0.78 0.16 175)" },
  { sector: "Healthcare", value: 556, pct: 18, color: "oklch(0.7 0.18 240)" },
  { sector: "Livelihood", value: 412, pct: 14, color: "var(--saffron)" },
  { sector: "Roads & Infra", value: 358, pct: 12, color: "oklch(0.7 0.2 30)" },
  { sector: "Environment", value: 247, pct: 8, color: "oklch(0.65 0.18 300)" },
];

export const projectStatus = [
  { name: "Completed", value: 412, color: "var(--success)" },
  { name: "Ongoing", value: 842, color: "var(--cyber)" },
  { name: "Delayed", value: 124, color: "var(--warning)" },
  { name: "Pending", value: 96, color: "oklch(0.55 0.04 250)" },
];

export const projects = [
  { id: "DMF/24/HL/092", name: "Upgrade of CHC Joda Block", block: "Joda", sector: "Healthcare", physical: 85, financial: 72, status: "On Track", cost: "₹14.5 Cr" },
  { id: "DMF/24/ED/114", name: "Solar Electrification of 42 Schools", block: "Banspal", sector: "Education", physical: 100, financial: 98, status: "Completed", cost: "₹6.2 Cr" },
  { id: "DMF/24/RD/042", name: "Keonjhar–Rimuli Road Expansion", block: "Champua", sector: "Roads", physical: 34, financial: 45, status: "Delayed", cost: "₹38.4 Cr" },
  { id: "DMF/24/WS/201", name: "Pipe Water Supply Scheme – Koida", block: "Koida", sector: "Water", physical: 67, financial: 60, status: "On Track", cost: "₹22.1 Cr" },
  { id: "DMF/24/LV/318", name: "Tribal Skill Centre & Livelihood Hub", block: "Harichandanpur", sector: "Livelihood", physical: 22, financial: 30, status: "Delayed", cost: "₹9.8 Cr" },
  { id: "DMF/24/EN/450", name: "Mine-Pit Restoration & Plantation", block: "Barbil", sector: "Environment", physical: 58, financial: 55, status: "On Track", cost: "₹18.0 Cr" },
];

export const blocks = [
  { name: "Joda", projects: 142, fund: 482, beneficiaries: 184_000 },
  { name: "Champua", projects: 128, fund: 392, beneficiaries: 156_000 },
  { name: "Banspal", projects: 96, fund: 268, beneficiaries: 112_000 },
  { name: "Barbil", projects: 154, fund: 510, beneficiaries: 198_000 },
  { name: "Koida", projects: 87, fund: 224, beneficiaries: 98_000 },
  { name: "Harichandanpur", projects: 73, fund: 196, beneficiaries: 78_000 },
];

export const insights = [
  { tag: "ANOMALY", level: "high", text: "Champua block: 4 road projects breached 30-day delay threshold. Recommend escalation to PIU." },
  { tag: "OPPORTUNITY", level: "med", text: "Koida ward-12 shows 38% drop in groundwater. Reallocate ₹12 Cr from surplus livelihood pool." },
  { tag: "COMPLIANCE", level: "low", text: "94% of FY24 utilization certificates submitted. 6 contractors pending — auto-reminders dispatched." },
  { tag: "FORECAST", level: "med", text: "Projected Q4 inflow ₹248 Cr (+9.2% YoY) based on royalty trend from 14 active leases." },
];

export type HighlightTone = "danger" | "warning" | "success" | "primary" | "accent";

export const highlights: Array<{
  id: string;
  tag: string;
  title: string;
  metric: string;
  sub: string;
  tone: HighlightTone;
  icon: "cost" | "complete" | "started" | "grievance" | "anomaly" | "forecast";
  to: string;
  search?: Record<string, string>;
}> = [
  {
    id: "hl-cost-high",
    tag: "HIGH-COST · STARTED",
    title: "Keonjhar–Rimuli Road Expansion",
    metric: "₹38.4 Cr",
    sub: "Champua · Roads · started this quarter",
    tone: "accent",
    icon: "cost",
    to: "/projects",
    search: { id: "DMF/24/RD/042" },
  },
  {
    id: "hl-recent-complete",
    tag: "RECENTLY COMPLETED",
    title: "Solar Electrification of 42 Schools",
    metric: "100%",
    sub: "Banspal · ₹6.2 Cr · handover on 12 May",
    tone: "success",
    icon: "complete",
    to: "/projects",
    search: { status: "Completed" },
  },
  {
    id: "hl-grievance",
    tag: "HIGH PRIORITY · GRIEVANCE",
    title: "Water supply disruption · Koida GP",
    metric: "27 open",
    sub: "+9 in last 48h · SLA breach risk",
    tone: "danger",
    icon: "grievance",
    to: "/compliance",
    search: { type: "grievance" },
  },
  {
    id: "hl-anomaly",
    tag: "ANOMALY · DELAY CLUSTER",
    title: "Champua road projects",
    metric: "4 projects",
    sub: "Breached 30-day delay threshold",
    tone: "warning",
    icon: "anomaly",
    to: "/projects",
    search: { block: "Champua", status: "Delayed" },
  },
  {
    id: "hl-started",
    tag: "NEWLY SANCTIONED",
    title: "Tribal Skill Centre & Livelihood Hub",
    metric: "₹9.8 Cr",
    sub: "Harichandanpur · admin approval granted",
    tone: "primary",
    icon: "started",
    to: "/projects",
    search: { id: "DMF/24/LV/318" },
  },
  {
    id: "hl-forecast",
    tag: "REVENUE FORECAST",
    title: "Q4 royalty inflow projection",
    metric: "₹248 Cr",
    sub: "+9.2% YoY · 14 active leases",
    tone: "primary",
    icon: "forecast",
    to: "/finance",
  },
];
