export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-semibold">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#17233B" />
        <path d="M6 10c9 0 3 12 12 12h8" fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        <path d="M6 22c9 0 3-12 12-12h8" fill="none" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" />
      </svg>
      Soluva
    </span>
  );
}
