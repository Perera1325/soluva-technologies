/** The Soluva robot. Its eyes look left and right, and blink (see globals.css). */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="logo-bot size-11" aria-hidden>
      <path d="M24 11V6" stroke="#2B313C" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="4.5" r="3.2" fill="#22C3C8" />
      <rect x="1.5" y="21" width="7" height="13" rx="3.5" fill="#3A404B" />
      <rect x="39.5" y="21" width="7" height="13" rx="3.5" fill="#3A404B" />
      <rect x="5" y="10" width="38" height="35" rx="16" fill="#535A66" stroke="#2B313C" strokeWidth="2" />
      <rect x="9.5" y="17" width="29" height="22" rx="10.5" fill="#0E1116" />
      <circle cx="13.6" cy="32.5" r="1.9" fill="#22C3C8" opacity="0.75" />
      <circle cx="34.4" cy="32.5" r="1.9" fill="#22C3C8" opacity="0.75" />
      <g className="logo-look">
        <g className="logo-blink">
          <ellipse cx="18.3" cy="26.5" rx="3.7" ry="4.6" fill="#EAFEFC" />
          <circle cx="19.5" cy="24.6" r="1.4" fill="#8FE3E0" />
        </g>
        <g className="logo-blink">
          <ellipse cx="29.7" cy="26.5" rx="3.7" ry="4.6" fill="#EAFEFC" />
          <circle cx="30.9" cy="24.6" r="1.4" fill="#8FE3E0" />
        </g>
        <path d="M21.6 33.2q2.4 2.2 4.8 0" fill="none" stroke="#EAFEFC" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      </svg>
      <span aria-hidden className={`h-9 w-px ${light ? "bg-white/25" : "bg-slate-300"}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/wordmark-light.png" : "/wordmark.png"} alt="Soluva Technologies" width={620} height={145} className="h-8 w-auto sm:h-9" />
    </span>
  );
}
