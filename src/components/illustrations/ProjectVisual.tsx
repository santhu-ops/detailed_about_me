import type { Project } from "../../types";

const ink = "#181622";
const brand = "#6D28D9";

type Visual = Project["visual"];

const fills: Record<Visual, string> = {
  planner: "#EDE9FE",
  dashboard: "#D1FAE5",
  ai: "#DBEAFE",
  retail: "#FFEDD5",
  sales: "#FCE7F3",
  cloud: "#DBEAFE",
};

const bars = (x: number, y: number, vals: number[], color: string) =>
  vals.map((v, i) => <rect key={i} x={x + i * 26} y={y - v} width="16" height={v} rx="3" fill={color} />);

/** Original concept illustrations. They are not screenshots of real products. */
export function ProjectVisual({ kind, label }: { kind: Visual; label: string }) {
  let inner: React.ReactNode;
  switch (kind) {
    case "planner":
      inner = (
        <g>
          <rect x="40" y="34" width="150" height="132" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="56" y={52 + i * 28} width="14" height="14" rx="4" fill={i < 3 ? brand : "#fff"} stroke={ink} strokeWidth="2" />
              <rect x="80" y={55 + i * 28} width={70 + (i % 2) * 24} height="8" rx="4" fill="#E7E3EF" />
            </g>
          ))}
          <rect x="210" y="34" width="150" height="132" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          <rect x="226" y="52" width="80" height="10" rx="5" fill={ink} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="226" y={76 + i * 17} width={118 - (i % 3) * 22} height="7" rx="3.5" fill="#E7E3EF" />
          ))}
        </g>
      );
      break;
    case "dashboard":
      inner = (
        <g>
          <rect x="40" y="30" width="320" height="140" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={56 + i * 100} y="44" width="88" height="34" rx="8" fill={["#EDE9FE", "#DBEAFE", "#FFEDD5"][i]} />
          ))}
          {bars(64, 150, [28, 44, 36, 58, 48, 70], brand)}
          <path d="M240 140 L270 120 L300 128 L330 100" fill="none" stroke="#047857" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
      break;
    case "ai":
      inner = (
        <g>
          {["User", "Agent", "Tool", "Validate"].map((t, i) => (
            <g key={t}>
              <rect x={30 + i * 86} y="72" width="70" height="56" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
              <text x={65 + i * 86} y="105" textAnchor="middle" fontFamily="Manrope Variable, system-ui, sans-serif" fontSize="12" fontWeight="800" fill={ink}>
                {t}
              </text>
              {i < 3 && <path d={`M${100 + i * 86} 100 h16`} stroke={brand} strokeWidth="2.5" strokeLinecap="round" />}
            </g>
          ))}
        </g>
      );
      break;
    case "retail":
      inner = (
        <g>
          <rect x="40" y="30" width="320" height="140" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          {bars(60, 150, [30, 40, 36, 52, 46, 64, 58, 76, 70, 88, 82, 96], "#C2410C").slice(0, 12)}
        </g>
      );
      break;
    case "sales":
      inner = (
        <g>
          <rect x="40" y="30" width="320" height="140" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="56" y={48 + i * 28} width="288" height="20" rx="6" fill={i % 2 ? "#FCE7F3" : "#F6F5FA"} />
              <rect x="64" y={54 + i * 28} width={80 + i * 18} height="8" rx="4" fill={ink} />
              <rect x="300" y={54 + i * 28} width="34" height="8" rx="4" fill="#BE185D" />
            </g>
          ))}
        </g>
      );
      break;
    case "cloud":
      inner = (
        <g>
          <rect x="40" y="30" width="320" height="140" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          {[70, 44, 26].map((w, i) => (
            <g key={i}>
              <rect x="64" y={56 + i * 34} width="70" height="9" rx="4.5" fill={ink} />
              <rect x="150" y={54 + i * 34} width="190" height="14" rx="7" fill="#EDE9FE" />
              <rect x="150" y={54 + i * 34} width={(190 * w) / 100 + 40} height="14" rx="7" fill="#1D4ED8" />
            </g>
          ))}
        </g>
      );
      break;
  }

  return (
    <svg viewBox="0 0 400 200" role="img" aria-label={label} className="h-auto w-full" style={{ background: fills[kind] }}>
      {inner}
    </svg>
  );
}
