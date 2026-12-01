/** Original illustration: a laptop with a code window and a sticky note. Decorative. */
export function AboutIllustration() {
  const ink = "#181622";
  return (
    <svg viewBox="0 0 420 320" aria-hidden="true" focusable="false" className="h-auto w-full">
      <rect x="0" y="0" width="420" height="320" rx="24" fill="#FCE7F3" />
      <rect x="96" y="60" width="228" height="148" rx="12" fill="#fff" stroke={ink} strokeWidth="2" />
      <rect x="108" y="72" width="204" height="124" rx="6" fill="#EDE9FE" />
      <rect x="124" y="90" width="70" height="8" rx="4" fill="#6D28D9" />
      <rect x="138" y="108" width="110" height="8" rx="4" fill={ink} />
      <rect x="138" y="124" width="84" height="8" rx="4" fill={ink} />
      <rect x="124" y="140" width="96" height="8" rx="4" fill="#4C1D95" />
      <rect x="138" y="156" width="124" height="8" rx="4" fill={ink} />
      <path d="M72 208 H348 L332 232 H88 Z" fill="#fff" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <rect x="300" y="244" width="76" height="62" rx="4" fill="#FFEDD5" stroke={ink} strokeWidth="2" />
      <rect x="312" y="260" width="48" height="6" rx="3" fill={ink} />
      <rect x="312" y="274" width="36" height="6" rx="3" fill={ink} />
      <circle cx="56" cy="262" r="26" fill="#D1FAE5" stroke={ink} strokeWidth="2" />
      <path d="M44 262 l8 8 l14 -16" fill="none" stroke="#047857" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="368" cy="44" r="14" fill="#DBEAFE" stroke={ink} strokeWidth="2" />
    </svg>
  );
}
