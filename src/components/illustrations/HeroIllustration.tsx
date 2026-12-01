const C = {
  brand: "#6D28D9",
  lav: "#EDE9FE",
  sky: "#DBEAFE",
  mint: "#D1FAE5",
  peach: "#FFEDD5",
  pink: "#FCE7F3",
  ink: "#181622",
  line: "#E7E3EF",
  skyDeep: "#1D4ED8",
  mintDeep: "#047857",
  peachDeep: "#C2410C",
  pinkDeep: "#BE185D",
};

/** Original illustration: layered frontend, analytics, AI, API and database. */
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 470"
      role="img"
      aria-labelledby="hero-ill-title hero-ill-desc"
      className="h-auto w-full"
    >
      <title id="hero-ill-title">Illustration of connected software layers</title>
      <desc id="hero-ill-desc">
        A web interface window, an analytics dashboard, an AI chat panel, an API chip and a database
        connected by lines.
      </desc>

      {/* connectors */}
      <g stroke={C.brand} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M330 150 H430 V110" />
        <path d="M200 260 V300" />
        <path d="M430 215 V330 H350" />
        <path d="M300 395 H280" />
      </g>

      {/* database */}
      <g>
        <ellipse cx="460" cy="58" rx="54" ry="16" fill={C.peach} stroke={C.ink} strokeWidth="2" />
        <path d="M406 58 V118 C406 134 514 134 514 118 V58" fill={C.peach} stroke={C.ink} strokeWidth="2" />
        <path d="M406 88 C406 104 514 104 514 88" fill="none" stroke={C.ink} strokeWidth="2" />
        <ellipse cx="460" cy="58" rx="54" ry="16" fill={C.peach} stroke={C.ink} strokeWidth="2" />
      </g>

      {/* window: web interface */}
      <g>
        <rect x="24" y="40" width="310" height="224" rx="14" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <path d="M24 54 a14 14 0 0 1 14 -14 H320 a14 14 0 0 1 14 14 V74 H24 Z" fill={C.lav} stroke={C.ink} strokeWidth="2" />
        <circle cx="44" cy="57" r="4" fill={C.ink} />
        <circle cx="58" cy="57" r="4" fill={C.ink} />
        <circle cx="72" cy="57" r="4" fill={C.ink} />
        <rect x="44" y="94" width="120" height="14" rx="4" fill={C.ink} />
        <rect x="44" y="118" width="170" height="8" rx="4" fill={C.line} />
        <rect x="44" y="134" width="140" height="8" rx="4" fill={C.line} />
        <rect x="44" y="158" width="76" height="26" rx="8" fill={C.brand} />
        <rect x="128" y="158" width="76" height="26" rx="8" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <rect x="228" y="92" width="86" height="76" rx="10" fill={C.pink} stroke={C.ink} strokeWidth="2" />
        <circle cx="271" cy="120" r="14" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <rect x="244" y="144" width="54" height="8" rx="4" fill={C.pinkDeep} />
        <rect x="44" y="204" width="270" height="36" rx="10" fill={C.mint} stroke={C.ink} strokeWidth="2" />
        <rect x="58" y="218" width="60" height="8" rx="4" fill={C.mintDeep} />
      </g>

      {/* window: analytics */}
      <g>
        <rect x="236" y="196" width="304" height="196" rx="14" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <path d="M236 210 a14 14 0 0 1 14 -14 H526 a14 14 0 0 1 14 14 V228 H236 Z" fill={C.mint} stroke={C.ink} strokeWidth="2" />
        <circle cx="256" cy="212" r="4" fill={C.ink} />
        <circle cx="270" cy="212" r="4" fill={C.ink} />
        <rect x="256" y="246" width="70" height="40" rx="8" fill={C.lav} />
        <rect x="334" y="246" width="70" height="40" rx="8" fill={C.sky} />
        <rect x="412" y="246" width="106" height="40" rx="8" fill={C.peach} />
        <g fill={C.brand}>
          <rect x="262" y="338" width="20" height="38" rx="3" />
          <rect x="292" y="322" width="20" height="54" rx="3" />
          <rect x="322" y="330" width="20" height="46" rx="3" />
        </g>
        <path d="M364 360 L392 336 L420 346 L450 316 L478 326 L508 304" fill="none" stroke={C.mintDeep} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* AI chat */}
      <g>
        <rect x="24" y="300" width="236" height="150" rx="14" fill={C.sky} stroke={C.ink} strokeWidth="2" />
        <rect x="42" y="318" width="132" height="32" rx="12" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <rect x="54" y="330" width="70" height="8" rx="4" fill={C.ink} />
        <rect x="88" y="362" width="154" height="44" rx="12" fill={C.skyDeep} />
        <rect x="102" y="374" width="100" height="7" rx="3.5" fill="#fff" />
        <rect x="102" y="388" width="70" height="7" rx="3.5" fill="#fff" />
        <circle cx="52" cy="428" r="7" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <rect x="68" y="424" width="80" height="8" rx="4" fill="#fff" />
      </g>

      {/* API chip */}
      <g>
        <rect x="290" y="408" width="84" height="42" rx="10" fill={C.pink} stroke={C.ink} strokeWidth="2" />
        <text x="332" y="434" textAnchor="middle" fontFamily="Manrope Variable, system-ui, sans-serif" fontSize="16" fontWeight="800" fill={C.ink}>
          API
        </text>
      </g>
    </svg>
  );
}
