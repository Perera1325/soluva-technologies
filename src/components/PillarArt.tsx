// Original animated illustrations for Soluva's four lines of work, drawn in the site palette.
// Motion is CSS only and switches off when the visitor prefers reduced motion (see globals.css).
const NAVY = "#111b2e", AQUA = "#22c3c8", FOAM = "#9be7e0", SPARK = "#ff7a59", WHITE = "#ffffff";
const d = (s: number) => ({ animationDelay: `${s}s` });

/** AI solutions: a conversation turns into a working automation and a rising result. */
export function ConsultArt() {
  return (
    <>
      <g className="sc-in" style={d(0)}>
        <path d="M44 70 h230 a20 20 0 0 1 20 20 v78 a20 20 0 0 1 -20 20 h-150 l-42 38 v-38 h-38 a20 20 0 0 1 -20 -20 v-78 a20 20 0 0 1 20 -20 z" fill={AQUA} fillOpacity="0.88" />
        <rect x="70" y="98" width="170" height="12" rx="6" fill={NAVY} fillOpacity="0.55" />
        <rect x="70" y="122" width="128" height="12" rx="6" fill={NAVY} fillOpacity="0.4" />
        <rect x="70" y="146" width="96" height="12" rx="6" fill={NAVY} fillOpacity="0.3" />
      </g>
      <g className="sc-in" style={d(1.1)}>
        <path d="M262 190 h120 a18 18 0 0 1 18 18 v54 a18 18 0 0 1 -18 18 h-48 l-34 32 v-32 h-38 a18 18 0 0 1 -18 -18 v-54 a18 18 0 0 1 18 -18 z" fill={WHITE} fillOpacity="0.13" stroke={WHITE} strokeOpacity="0.5" strokeWidth="3" />
        <rect x="284" y="214" width="96" height="12" rx="6" fill={WHITE} fillOpacity="0.5" />
        <rect x="284" y="238" width="68" height="12" rx="6" fill={WHITE} fillOpacity="0.35" />
      </g>
      <g className="sc-in" style={d(2.2)}>
        <rect x="64" y="262" width="118" height="46" rx="23" fill={WHITE} fillOpacity="0.12" stroke={AQUA} strokeWidth="3" />
        {[0, 1, 2].map((i) => <circle key={i} className="sc-pulse" style={d(i * 0.22)} cx={95 + i * 28} cy="285" r="6" fill={FOAM} />)}
      </g>
      <g className="sc-in" style={d(3)}>
        <rect x="418" y="64" width="192" height="226" rx="16" fill={WHITE} fillOpacity="0.08" stroke={AQUA} strokeWidth="3" />
        <rect x="438" y="84" width="84" height="10" rx="5" fill={WHITE} fillOpacity="0.5" />
        <path d="M434 266 H594" stroke={WHITE} strokeOpacity="0.25" strokeWidth="2" />
        {[40, 70, 52, 104, 132].map((h, i) => <rect key={i} className="sc-grow" style={d(3.4 + i * 0.25)} x={440 + i * 30} y={266 - h} width="20" height={h} rx="5" fill={i === 4 ? SPARK : AQUA} />)}
        <path className="sc-draw" style={{ ...d(3.9), strokeDasharray: 400 }} d="M446 190 L476 172 L506 182 L536 150 L566 120" fill="none" stroke={FOAM} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="sc-float">
        <circle cx="388" cy="64" r="20" fill={SPARK} />
        <path d="M379 64 h18 M388 55 v18" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
      </g>
      <path className="sc-flow" d="M300 150 C 350 150, 360 230, 410 240" fill="none" stroke={FOAM} strokeOpacity="0.8" strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
    </>
  );
}

/** Mentoring: a mentor and learners around one shared task that gets ticked off. */
export function PeopleArt() {
  const row = (y: number, delay: number, w: number) => (
    <g key={y}>
      <rect x="240" y={y} width="160" height="38" rx="10" fill={WHITE} fillOpacity="0.08" />
      <rect x="296" y={y + 13} width={w} height="12" rx="6" fill={WHITE} fillOpacity="0.4" />
      <circle cx="268" cy={y + 19} r="12" fill={FOAM} fillOpacity="0.2" />
      <g className="sc-pop" style={d(delay)}>
        <circle cx="268" cy={y + 19} r="12" fill={FOAM} />
        <path d={`M262 ${y + 19} l5 5 l8 -10`} fill="none" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
  return (
    <>
      <rect x="220" y="54" width="200" height="180" rx="16" fill={WHITE} fillOpacity="0.07" stroke={AQUA} strokeWidth="3" />
      <rect x="240" y="70" width="100" height="10" rx="5" fill={WHITE} fillOpacity="0.5" />
      {row(96, 1.2, 82)}{row(142, 2.6, 60)}{row(188, 4, 94)}
      <rect x="352" y="68" width="48" height="14" rx="7" fill={WHITE} fillOpacity="0.12" />
      <rect className="sc-growx" style={d(1.2)} x="352" y="68" width="48" height="14" rx="7" fill={SPARK} />
      <path className="sc-flow" d="M150 200 C 170 150, 200 130, 220 130 M490 200 C 470 150, 440 130, 420 130" fill="none" stroke={FOAM} strokeWidth="3" strokeDasharray="5 8" strokeLinecap="round" />
      <g className="sc-float">
        <circle cx="130" cy="228" r="30" fill={SPARK} />
        <path d="M70 372 c0 -56 28 -74 60 -74 s60 18 60 74 z" fill={SPARK} fillOpacity="0.9" />
      </g>
      <g className="sc-float" style={d(1.6)}>
        <circle cx="510" cy="228" r="30" fill={WHITE} fillOpacity="0.2" stroke={AQUA} strokeWidth="3" />
        <path d="M450 372 c0 -56 28 -74 60 -74 s60 18 60 74 z" fill={WHITE} fillOpacity="0.14" stroke={AQUA} strokeWidth="3" />
      </g>
      <g className="sc-float" style={d(0.8)}>
        <circle cx="320" cy="300" r="26" fill={WHITE} fillOpacity="0.2" stroke={AQUA} strokeWidth="3" />
        <path d="M268 372 c0 -42 24 -58 52 -58 s52 16 52 58 z" fill={WHITE} fillOpacity="0.14" stroke={AQUA} strokeWidth="3" />
      </g>
    </>
  );
}

/** Personal branding: a profile page that fills in, with a cursor picking out strengths. */
export function BrandingArt() {
  const chips = [270, 336, 402];
  return (
    <>
      <rect x="80" y="50" width="480" height="300" rx="18" fill={WHITE} fillOpacity="0.08" stroke={AQUA} strokeWidth="3" />
      <path d="M80 90 h480" stroke={AQUA} strokeOpacity="0.7" strokeWidth="3" />
      {[0, 1, 2].map((i) => <circle key={i} cx={104 + i * 20} cy="70" r="6" fill={i === 0 ? SPARK : WHITE} fillOpacity={i === 0 ? 1 : 0.4} />)}
      <g className="sc-pop" style={d(0.2)}>
        <circle cx="170" cy="168" r="36" fill={FOAM} />
        <path d="M122 252 c0 -40 22 -52 48 -52 s48 12 48 52 z" fill={FOAM} fillOpacity="0.85" />
      </g>
      <rect className="sc-growx" style={d(0.8)} x="250" y="136" width="210" height="16" rx="8" fill={WHITE} fillOpacity="0.6" />
      <rect className="sc-growx" style={d(1.2)} x="250" y="164" width="170" height="12" rx="6" fill={WHITE} fillOpacity="0.3" />
      <rect className="sc-growx" style={d(1.6)} x="250" y="186" width="190" height="12" rx="6" fill={WHITE} fillOpacity="0.3" />
      {chips.map((x, i) => <rect key={x} className="sc-glow" style={d(i * 1.6)} x={x - 20} y="218" width="58" height="26" rx="13" fill={AQUA} />)}
      {[0, 1, 2].map((i) => (
        <g key={i} className="sc-in" style={d(2.6 + i * 0.5)}>
          <rect x={110 + i * 150} y="264" width="130" height="66" rx="10" fill={WHITE} fillOpacity="0.1" stroke={WHITE} strokeOpacity="0.25" strokeWidth="2" />
          <rect x={122 + i * 150} y="278" width="60" height="8" rx="4" fill={WHITE} fillOpacity="0.45" />
          <rect x={122 + i * 150} y="296" width="96" height="22" rx="5" fill={i === 1 ? SPARK : AQUA} fillOpacity="0.55" />
        </g>
      ))}
      <path className="sc-cursor" d="M246 236 l0 22 l6 -5 l5 11 l5 -2 l-5 -11 l8 0 z" fill={WHITE} stroke={NAVY} strokeWidth="1.5" strokeLinejoin="round" />
      <g className="sc-float">
        <path d="M530 24 l8 18 l20 2 l-15 13 l5 20 l-18 -10 l-18 10 l5 -20 l-15 -13 l20 -2 z" fill={SPARK} />
      </g>
    </>
  );
}

/** Construction and QS: a frame goes up floor by floor while programme bars track it. */
export function ConstructionArt() {
  const cell = (f: number, c: number, delay: number) => (
    <g key={`${f}${c}`}>
      <rect x={110 + c * 76} y={268 - f * 70} width="76" height="70" fill="none" stroke={AQUA} strokeOpacity="0.4" strokeWidth="3" strokeDasharray="7 6" />
      <rect className="sc-fade" style={d(delay)} x={110 + c * 76} y={268 - f * 70} width="76" height="70" fill={WHITE} fillOpacity="0.09" stroke={AQUA} strokeWidth="3" />
    </g>
  );
  return (
    <>
      <rect x="30" y="338" width="580" height="8" rx="4" fill={WHITE} fillOpacity="0.3" />
      {[0, 1, 2, 3].map((c) => cell(0, c, 0.2))}
      {[0, 1, 2, 3].map((c) => cell(1, c, 1.4 + c * 0.9))}
      {[0, 1, 2, 3].map((c) => cell(2, c, 5 + c * 0.6))}
      <rect x="98" y="256" width="12" height="82" fill={AQUA} fillOpacity="0.6" />
      <path d="M492 338 V50 M492 50 H290 M492 50 H572" stroke={WHITE} strokeOpacity="0.85" strokeWidth="7" strokeLinecap="round" />
      <path d="M492 50 L432 20 L552 20 Z" fill="none" stroke={WHITE} strokeOpacity="0.5" strokeWidth="3" strokeLinejoin="round" />
      <rect x="474" y="338" width="36" height="8" fill={SPARK} />
      <g className="sc-load">
        <path d="M340 50 V104" stroke={FOAM} strokeWidth="3" />
        <rect x="318" y="104" width="44" height="26" rx="4" fill={SPARK} />
      </g>
      <g>
        {[[40, 150, 0.4], [70, 110, 1.2], [110, 130, 2.2]].map(([w, , dl], i) => (
          <g key={i}>
            <rect x="30" y={60 + i * 22} width="68" height="14" rx="7" fill={WHITE} fillOpacity="0.08" />
            <rect className="sc-growx" style={d(dl as number)} x="30" y={60 + i * 22} width={w as number} height="14" rx="7" fill={i === 1 ? SPARK : AQUA} />
          </g>
        ))}
      </g>
      <g className="sc-float">
        <circle cx="570" cy="296" r="22" fill={SPARK} fillOpacity="0.9" />
        <path d="M556 296 q14 -20 28 0 z" fill={FOAM} />
      </g>
    </>
  );
}
