import { formatMoney, type Point } from "./logic";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthName = (label: string) => MONTHS[Number(label.slice(5, 7)) - 1] ?? label;

export function TrendChart({ points }: { points: Point[] }) {
  const W = 560;
  const H = 220;
  const pad = { l: 44, r: 12, t: 14, b: 26 };
  const max = Math.max(1, ...points.map((p) => p.value));
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (points.length <= 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / max) * ih;
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(" ");
  const area = points.length > 1 ? `${line} L${x(points.length - 1)} ${pad.t + ih} L${x(0)} ${pad.t + ih} Z` : "";
  const total = points.reduce((s, p) => s + p.value, 0);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Monthly revenue trend, ${points.length} months, total ${formatMoney(total)}`} className="h-auto w-full">
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(max * t)} y2={y(max * t)} stroke="#E7E3EF" />
          <text x={pad.l - 6} y={y(max * t) + 4} textAnchor="end" fontSize="10" fill="#475569">
            {formatMoney(max * t)}
          </text>
        </g>
      ))}
      {area && <path d={area} fill="#EDE9FE" />}
      {points.length > 1 && <path d={line} fill="none" stroke="#6D28D9" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />}
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.value)} r="3.5" fill="#6D28D9" />
          <title>{`${p.label}: ${formatMoney(p.value)}`}</title>
          {(points.length <= 12 || i % 2 === 0) && (
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="#475569">
              {monthName(p.label)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function BarList({ title, points, color }: { title: string; points: Point[]; color: string }) {
  const max = Math.max(1, ...points.map((p) => p.value));
  return (
    <ul aria-label={title} className="space-y-3">
      {points.map((p) => (
        <li key={p.label} className="text-sm">
          <div className="mb-1 flex justify-between font-semibold text-ink">
            <span>{p.label}</span>
            <span>{formatMoney(p.value)}</span>
          </div>
          <div className="h-2.5 rounded-full bg-lavender" aria-hidden="true">
            <div className="h-2.5 rounded-full" style={{ width: `${(p.value / max) * 100}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
