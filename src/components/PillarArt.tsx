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

/** Banking: documents arrive, are checked for completeness and routed to the bank. */
export function BankingArt() {
  const docs = [0, 1, 2];
  return (
    <>
      {docs.map((i) => (
        <g key={i} className="sc-in" style={d(i * 1.3)}>
          <rect x="40" y={78 + i * 86} width="132" height="68" rx="10" fill={WHITE} fillOpacity="0.1" stroke={WHITE} strokeOpacity="0.3" strokeWidth="2" />
          <rect x="56" y={94 + i * 86} width="64" height="9" rx="4.5" fill={WHITE} fillOpacity="0.5" />
          <rect x="56" y={112 + i * 86} width="92" height="9" rx="4.5" fill={WHITE} fillOpacity="0.28" />
          <g className="sc-pop" style={d(i * 1.3 + 1)}>
            <circle cx="150" cy={96 + i * 86} r="11" fill={i === 1 ? SPARK : FOAM} />
            {i === 1 ? <path d={`M150 ${90 + i * 86} v7 M150 ${102 + i * 86} v1`} stroke={NAVY} strokeWidth="3" strokeLinecap="round" /> : <path d={`M144 ${96 + i * 86} l4 4 l8 -9`} fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        </g>
      ))}
      <path className="sc-flow" d="M184 164 H262 M184 250 H262 M184 336 H262" fill="none" stroke={FOAM} strokeOpacity="0.8" strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
      <g>
        <path d="M300 150 L420 92 L540 150 Z" fill={AQUA} fillOpacity="0.5" stroke={AQUA} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="420" cy="128" r="11" fill={FOAM} />
        <rect x="292" y="156" width="256" height="14" rx="4" fill={WHITE} fillOpacity="0.5" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={308 + i * 62} y="178" width="28" height="104" rx="5" fill={WHITE} fillOpacity="0.2" stroke={WHITE} strokeOpacity="0.5" strokeWidth="2" />)}
        <rect x="284" y="288" width="272" height="16" rx="4" fill={WHITE} fillOpacity="0.4" />
        <rect x="268" y="308" width="304" height="18" rx="4" fill={WHITE} fillOpacity="0.28" />
      </g>
      <rect className="sc-scan" x="40" y="70" width="132" height="4" rx="2" fill={FOAM} />
      <g className="sc-float"><circle cx="580" cy="76" r="26" fill={SPARK} /><path d="M569 76 l8 8 l14 -16" fill="none" stroke={WHITE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
    </>
  );
}

/** Education: a lesson path that lights up step by step under a floating graduation cap. */
export function EducationArt() {
  return (
    <>
      <path d="M90 330 C 170 330, 200 250, 280 250 S 400 200, 470 160 S 540 110, 560 100" fill="none" stroke={WHITE} strokeOpacity="0.18" strokeWidth="10" strokeLinecap="round" />
      <path className="sc-draw" style={{ strokeDasharray: 400, ...d(0.4) }} d="M90 330 C 170 330, 200 250, 280 250 S 400 200, 470 160 S 540 110, 560 100" fill="none" stroke={AQUA} strokeWidth="10" strokeLinecap="round" />
      {[[110, 330], [280, 250], [420, 190], [560, 100]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="18" fill={NAVY} stroke={AQUA} strokeWidth="3" />
          <g className="sc-pop" style={d(1.2 + i * 1.6)}>
            <circle cx={x} cy={y} r="18" fill={i === 3 ? SPARK : FOAM} />
            <path d={`M${x - 7} ${y} l5 5 l9 -11`} fill="none" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="sc-in" style={d(0.6 + i * 1.5)}>
          <rect x={60 + i * 12} y={70 + i * 52} width="150" height="40" rx="10" fill={WHITE} fillOpacity="0.1" stroke={WHITE} strokeOpacity="0.3" strokeWidth="2" />
          <rect x={78 + i * 12} y={86 + i * 52} width="84" height="9" rx="4.5" fill={WHITE} fillOpacity="0.45" />
        </g>
      ))}
      <g className="sc-float">
        <path d="M470 40 L560 72 L470 104 L380 72 Z" fill={FOAM} />
        <path d="M420 92 v22 c 28 16, 76 16, 100 0 v-22 l-50 18 z" fill={AQUA} />
        <path d="M548 76 v32" stroke={SPARK} strokeWidth="4" strokeLinecap="round" /><circle cx="548" cy="114" r="7" fill={SPARK} />
      </g>
    </>
  );
}

/** Healthcare: appointments move through a clinic, with a live pulse line. */
export function HealthcareArt() {
  return (
    <>
      <rect x="50" y="50" width="250" height="300" rx="20" fill={WHITE} fillOpacity="0.08" stroke={AQUA} strokeWidth="3" />
      <rect x="130" y="34" width="90" height="32" rx="12" fill={AQUA} />
      {[0, 1, 2].map((i) => (
        <g key={i} className="sc-in" style={d(0.3 + i * 1.3)}>
          <rect x="72" y={92 + i * 50} width="206" height="38" rx="10" fill={WHITE} fillOpacity="0.1" />
          <circle cx="96" cy={111 + i * 50} r="10" fill={FOAM} />
          <rect x="118" y={104 + i * 50} width={i === 1 ? 110 : 80} height="11" rx="5.5" fill={WHITE} fillOpacity="0.45" />
          <g className="sc-pop" style={d(0.9 + i * 1.3)}><circle cx="256" cy={111 + i * 50} r="9" fill={i === 2 ? SPARK : AQUA} /></g>
        </g>
      ))}
      <rect x="72" y="262" width="206" height="62" rx="12" fill={WHITE} fillOpacity="0.1" />
      <path className="sc-draw" style={{ strokeDasharray: 400, ...d(0.2) }} d="M84 296 h38 l14 -26 l22 52 l14 -24 h30 h28 l12 -14 l12 14 h14" fill="none" stroke={SPARK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path className="sc-flow" d="M312 200 H396" fill="none" stroke={FOAM} strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
      <circle cx="490" cy="200" r="100" fill={AQUA} fillOpacity="0.18" stroke={AQUA} strokeWidth="3" />
      <g className="sc-pulse-s"><path d="M472 140 h36 v42 h42 v36 h-42 v42 h-36 v-42 h-42 v-36 h42 z" fill={WHITE} /></g>
      <g className="sc-float"><circle cx="590" cy="90" r="14" fill={SPARK} /></g>
    </>
  );
}

/** Government: a citizen's request is checked, completed and protected, without a trip to the office. */
export function GovernmentArt() {
  return (
    <>
      <g className="sc-float">
        <circle cx="96" cy="140" r="30" fill={WHITE} fillOpacity="0.22" stroke={AQUA} strokeWidth="3" />
        <path d="M38 262 c0 -52 26 -68 58 -68 s58 16 58 68 z" fill={WHITE} fillOpacity="0.16" stroke={AQUA} strokeWidth="3" />
      </g>
      <path className="sc-flow" d="M172 190 H236" fill="none" stroke={FOAM} strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
      <rect x="240" y="80" width="160" height="200" rx="14" fill={WHITE} fillOpacity="0.09" stroke={AQUA} strokeWidth="3" />
      <rect x="262" y="104" width="84" height="12" rx="6" fill={WHITE} fillOpacity="0.45" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="262" y={134 + i * 38} width="116" height="28" rx="8" fill={WHITE} fillOpacity="0.07" />
          <circle cx="278" cy={148 + i * 38} r="9" fill={FOAM} fillOpacity="0.18" />
          <g className="sc-pop" style={d(0.8 + i * 1.4)}>
            <circle cx="278" cy={148 + i * 38} r="9" fill={FOAM} />
            <path d={`M273 ${148 + i * 38} l4 4 l7 -9`} fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="296" y={143 + i * 38} width={i === 1 ? 54 : 70} height="10" rx="5" fill={WHITE} fillOpacity="0.35" />
        </g>
      ))}
      <path className="sc-flow" d="M412 190 H452" fill="none" stroke={FOAM} strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
      <path d="M530 70 l66 24 v70 c0 50 -30 82 -66 98 c-36 -16 -66 -48 -66 -98 v-70 z" fill={AQUA} fillOpacity="0.22" stroke={AQUA} strokeWidth="4" strokeLinejoin="round" />
      <path className="sc-shackle" d="M514 156 v-14 a16 16 0 0 1 32 0 v14" fill="none" stroke={SPARK} strokeWidth="6" strokeLinecap="round" />
      <rect x="506" y="156" width="48" height="40" rx="8" fill={SPARK} />
      <circle cx="530" cy="176" r="6" fill={NAVY} />
      {[0, 1, 2].map((i) => <rect key={i} className="sc-gone" style={d(i * 0.9)} x={60 + i * 40} y="322" width="30" height="40" rx="8" fill={WHITE} fillOpacity="0.15" />)}
    </>
  );
}

const DEEPC = "#1c2a40";

/** Use case: a target on the real problem; arrow flies in and the checklist ticks off. */
export function UseCaseArt() {
  return (
    <>
      {[130, 92, 54].map((r, i) => <circle key={r} cx="330" cy="205" r={r} fill={AQUA} fillOpacity={0.06 + i * 0.07} stroke={AQUA} strokeOpacity="0.7" strokeWidth="3" />)}
      <g className="sc-pulse"><circle cx="330" cy="205" r="16" fill={SPARK} /></g>
      <g className="sc-in" style={d(0.5)}>
        <path d="M520 60 L342 196" fill="none" stroke={WHITE} strokeOpacity="0.9" strokeWidth="6" strokeLinecap="round" />
        <path d="M520 60 l-8 -34 M520 60 l-34 8 M508 70 l-8 -30 M508 70 l-30 8" fill="none" stroke={FOAM} strokeWidth="5" strokeLinecap="round" />
      </g>
      {[110, 165, 220].map((y, i) => (
        <g key={y} className="sc-in" style={d(0.2 + i * 1.2)}>
          <rect x="50" y={y} width="150" height="42" rx="10" fill={WHITE} fillOpacity="0.1" stroke={WHITE} strokeOpacity="0.28" strokeWidth="2" />
          <circle cx="75" cy={y + 21} r="11" fill={WHITE} fillOpacity="0.25" />
          <g className="sc-pop" style={d(1 + i * 1.2)}>
            <circle cx="75" cy={y + 21} r="11" fill={FOAM} />
            <path d={`M69 ${y + 21} l4 5 l8 -10`} fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="98" y={y + 15} width={i === 1 ? 80 : 62} height="12" rx="6" fill={WHITE} fillOpacity="0.35" />
        </g>
      ))}
    </>
  );
}

/** Process: a loop of steps with the wasted step crossed out and a gear turning above. */
export function ProcessArt() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 36 + i * 116, skip = i === 2;
        return (
          <g key={i} className="sc-in" style={d(i * 0.6)}>
            <rect x={x} y="220" width="92" height="76" rx="12" fill={skip ? SPARK : WHITE} fillOpacity={skip ? 0.12 : 0.1} stroke={skip ? SPARK : AQUA} strokeWidth="3" strokeDasharray={skip ? "8 7" : undefined} />
            <rect x={x + 16} y="244" width="60" height="10" rx="5" fill={WHITE} fillOpacity="0.4" />
            <rect x={x + 16} y="264" width="38" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
            {i < 4 && <path className="sc-flow" d={`M${x + 96} 258 h16 m-7 -7 l7 7 l-7 7`} fill="none" stroke={WHITE} strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
            {skip && <g className="sc-pop" style={d(2.4)}><path d={`M${x + 26} 232 l40 52 M${x + 66} 232 l-40 52`} stroke={SPARK} strokeWidth="5" strokeLinecap="round" /></g>}
          </g>
        );
      })}
      <path className="sc-flow" d="M82 214 C 82 120, 540 120, 540 214" fill="none" stroke={AQUA} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
      <g className="sc-spin">
        <circle cx="310" cy="100" r="38" fill={DEEPC} stroke={AQUA} strokeWidth="14" strokeDasharray="12 10" />
      </g>
      <circle cx="310" cy="100" r="14" fill={FOAM} />
    </>
  );
}

/** Steps: staircase builds, a climber steps up and a flag waves at the top. */
export function StepsArt() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const h = 50 + i * 48;
        return <rect key={i} className="sc-grow" style={d(i * 0.5)} x={50 + i * 108} y={340 - h} width="100" height={h} rx="8" fill={AQUA} fillOpacity={0.14 + i * 0.12} stroke={AQUA} strokeOpacity="0.8" strokeWidth="2" />;
      })}
      <rect x="30" y="340" width="580" height="6" rx="3" fill={WHITE} fillOpacity="0.25" />
      <g className="sc-climb">
        <circle cx="106" cy="272" r="14" fill={FOAM} />
        <path d="M106 288 v34 M106 302 l-16 14 M106 302 l16 14 M106 322 l-12 18 M106 322 l12 18" fill="none" stroke={FOAM} strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M520 94 v-62" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
      <g className="sc-flag"><path d="M522 32 l56 18 l-56 18 z" fill={SPARK} /></g>
    </>
  );
}

/** Numbers: bars rise, a dashed link flows to the report card, the tick pops. */
export function NumbersArt() {
  return (
    <>
      <path d="M44 340 H300" fill="none" stroke={WHITE} strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
      {[70, 120, 90, 160, 130].map((h, i) => <rect key={i} className="sc-grow" style={d(i * 0.35)} x={56 + i * 48} y={340 - h} width="34" height={h} rx="6" fill={i === 3 ? AQUA : WHITE} fillOpacity={i === 3 ? 1 : 0.2} />)}
      <path className="sc-flow" d="M300 200 C 320 200, 330 190, 350 190" fill="none" stroke={AQUA} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
      <g className="sc-in" style={d(1.6)}>
        <rect x="350" y="70" width="240" height="230" rx="18" fill={WHITE} fillOpacity="0.09" stroke={AQUA} strokeWidth="3" />
        <rect x="376" y="98" width="90" height="12" rx="6" fill={WHITE} fillOpacity="0.4" />
        <rect className="sc-growx" style={d(2.2)} x="376" y="130" width="170" height="46" rx="10" fill={FOAM} />
        <rect x="376" y="196" width="140" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
        <rect x="376" y="216" width="110" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
        <g className="sc-pop" style={d(3.2)}>
          <circle cx="552" cy="262" r="20" fill={SPARK} />
          <path d="M543 262 l7 7 l12 -14" fill="none" stroke={WHITE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </>
  );
}

/** Code: blocks stack into place, a stray piece drops in, brackets glow. */
export function CodeArt() {
  return (
    <>
      <rect className="sc-in" style={d(0)} x="60" y="300" width="300" height="44" rx="10" fill={AQUA} fillOpacity="0.55" />
      <rect className="sc-in" style={d(0.5)} x="60" y="248" width="140" height="44" rx="10" fill={WHITE} fillOpacity="0.2" />
      <rect className="sc-in" style={d(0.9)} x="208" y="248" width="152" height="44" rx="10" fill={AQUA} fillOpacity="0.3" />
      <rect className="sc-in" style={d(1.3)} x="60" y="196" width="190" height="44" rx="10" fill={AQUA} fillOpacity="0.8" />
      <rect x="258" y="196" width="102" height="44" rx="10" fill={WHITE} fillOpacity="0.09" stroke={FOAM} strokeWidth="3" strokeDasharray="8 7" />
      <g className="sc-drop"><rect x="258" y="196" width="102" height="44" rx="10" fill={SPARK} /></g>
      <g className="sc-glow"><path d="M470 140 l-44 44 l44 44 M540 140 l44 44 l-44 44 M518 130 l-30 110" fill="none" stroke={FOAM} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g className="sc-cursor-b"><rect x="470" y="290" width="10" height="26" rx="3" fill={FOAM} /></g>
    </>
  );
}

/** Planning: bars slide in along the timeline while a "today" marker sweeps across. */
export function PlanningArt() {
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const crit = i % 2 === 0, x = 70 + i * 62, w = crit ? 150 : 100;
        return (
          <g key={i}>
            <rect x="30" y={70 + i * 44} width="580" height="34" rx="8" fill={WHITE} fillOpacity={i % 2 ? 0.04 : 0.08} />
            <rect className="sc-growx" style={{ transformOrigin: "0 50%", ...d(i * 0.45) }} x={x} y={78 + i * 44} width={w} height="18" rx="9" fill={crit ? SPARK : AQUA} />
          </g>
        );
      })}
      <g className="sc-sweep">
        <path d="M0 56 V344" stroke={FOAM} strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
        <circle cx="0" cy="50" r="9" fill={FOAM} />
      </g>
    </>
  );
}
