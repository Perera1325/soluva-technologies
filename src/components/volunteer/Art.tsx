/** Original illustrations for the volunteer initiative. No photographs of real people are used. */
export function HeroArt({ className }: { className?: string }) {
  const nodes: [number, number][] = [[300, 150], [235, 190], [365, 190], [195, 245], [300, 235], [405, 245], [265, 295], [340, 295]];
  const links: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [4, 6], [4, 7], [3, 6], [5, 7]];
  return (
    <svg viewBox="0 0 600 560" role="img" aria-label="Illustration of a tree growing from rolling green hills under a golden moon, its branches joined like a network" className={className}>
      <defs>
        <linearGradient id="va-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06130e" />
          <stop offset="0.65" stopColor="#0e3b2c" />
          <stop offset="1" stopColor="#1c6b46" />
        </linearGradient>
        <radialGradient id="va-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6d88a" />
          <stop offset="0.45" stopColor="#e3ad3f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e3ad3f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="va-hill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8a55" /><stop offset="1" stopColor="#0e3b2c" /></linearGradient>
        <linearGradient id="va-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6b43" /><stop offset="1" stopColor="#06130e" /></linearGradient>
      </defs>
      <rect width="600" height="560" rx="20" fill="url(#va-sky)" />
      <circle cx="470" cy="120" r="120" fill="url(#va-moon)" />
      <circle cx="470" cy="120" r="34" fill="#f6d88a" />
      {[[70, 70], [130, 130], [520, 230], [90, 210], [560, 60], [40, 150], [330, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.6} fill="#f6d88a" opacity="0.8" />)}
      <path d="M0 400 C110 340 200 360 300 390 C400 420 500 350 600 380 V560 H0Z" fill="url(#va-hill2)" />
      <path d="M0 450 C120 400 230 430 320 455 C420 480 520 430 600 450 V560 H0Z" fill="url(#va-hill1)" />
      <path d="M0 505 C150 475 260 500 380 510 C470 518 540 495 600 500 V560 H0Z" fill="#06130e" opacity="0.85" />
      <path d="M300 470 C296 420 298 370 300 320 M300 400 C270 380 250 350 235 320 M300 385 C335 365 355 340 372 312" stroke="#8a5a2b" strokeWidth="11" strokeLinecap="round" fill="none" />
      <g fill="#2f8a55">
        <circle cx="300" cy="210" r="95" opacity="0.95" />
        <circle cx="228" cy="258" r="62" opacity="0.95" />
        <circle cx="372" cy="258" r="62" opacity="0.95" />
        <circle cx="300" cy="290" r="62" fill="#3f9d5f" opacity="0.9" />
      </g>
      <circle cx="285" cy="185" r="60" fill="#3f9d5f" opacity="0.55" />
      <g stroke="#6aa2ff" strokeWidth="1.4" opacity="0.75" fill="none">{links.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}</g>
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill="#6aa2ff" stroke="#06130e" strokeWidth="1.5" />)}
      <g fill="#f6d88a">{[[250, 230], [330, 240], [290, 270], [210, 280], [388, 285]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" />)}</g>
      <g fill="none" stroke="#f6d88a" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
        <path d="M120 470 q0 -18 10 -26 q10 8 10 26z" fill="#3f9d5f" stroke="none" />
        <path d="M470 482 q0 -22 12 -32 q12 10 12 32z" fill="#3f9d5f" stroke="none" />
        <path d="M130 470 v14 M482 482 v14" stroke="#3f9d5f" />
      </g>
    </svg>
  );
}
