export function PanelHeader({
  title, kicker, right,
}: { title: string; kicker?: string; right?: React.ReactNode }) {
  return (
    <div className="px-5 py-4 border-b border-border flex items-center justify-between">
      <div>
        {kicker && <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-primary/80 mb-0.5">{kicker}</p>}
        <h3 className="font-display text-sm font-semibold">{title}</h3>
      </div>
      {right}
    </div>
  );
}
