interface Props {
  label: string;
  value: number; // 0-100
  peso?: number;
}

export default function ScoreBar({ label, value, peso }: Props) {
  const color =
    value >= 75 ? 'bg-pine' : value >= 50 ? 'bg-ochre' : 'bg-seal';

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-xs">
        <span className="text-muted">
          {label}
          {peso !== undefined && <span> · peso {peso}%</span>}
        </span>
        <span className="tnum font-mono font-semibold text-ink">
          {value}/100
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-sm bg-line/60">
        <div
          className={`h-full ${color} transition-[width] duration-500 motion-reduce:transition-none`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}
