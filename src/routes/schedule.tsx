import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/schedule")({
  head: () => ({ meta: [{ title: "Schedule · DMF Command Center" }] }),
  component: () => (
    <div className="p-6 max-w-[1600px] mx-auto">
      <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-primary mb-1.5">Timeline</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight mb-4">Master Schedule</h1>
      <p className="text-sm text-muted-foreground">
        Full Gantt visualization is integrated within the <Link to="/projects" className="text-primary underline underline-offset-2">Projects</Link> module.
      </p>
    </div>
  ),
});
