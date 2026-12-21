import { CodeArt, NumbersArt, PlanningArt, ProcessArt, StepsArt, UseCaseArt, BankingArt, BrandingArt, ConstructionArt, ConsultArt, EducationArt, GovernmentArt, HealthcareArt, PeopleArt } from "./PillarArt";

// Original illustrations drawn for Soluva in the site palette (no stock or third-party artwork).
export type SceneName =
  | "use-case" | "process" | "steps" | "numbers" | "code"
  | "construction" | "banking" | "education"
  | "people" | "consult" | "planning" | "public" | "branding" | "healthcare" | "government" | "professional";

export const articleScenes: Record<string, SceneName> = {
  "public-services-without-the-queue": "public",
  "choosing-a-first-ai-use-case": "use-case",
  "before-you-automate": "process",
  "transformation-in-small-steps": "steps",
  "one-version-of-a-number": "numbers",
  "software-that-is-easy-to-change": "code",
};

const NAVY = "#111b2e", DEEP = "#1c2a40", AQUA = "#22c3c8", FOAM = "#9be7e0", SPARK = "#ff7a59", WHITE = "#ffffff";
const soft = { fill: WHITE, fillOpacity: 0.09 } as const;
const line = { stroke: WHITE, strokeOpacity: 0.35, strokeWidth: 3, strokeLinecap: "round" } as const;

function Bg() {
  return (
    <>
      <rect width="640" height="400" fill={NAVY} />
      <rect y="200" width="640" height="200" fill={DEEP} fillOpacity="0.55" />
      <circle cx="540" cy="70" r="150" fill={AQUA} fillOpacity="0.1" />
      <circle cx="90" cy="350" r="110" fill={SPARK} fillOpacity="0.07" />
    </>
  );
}

function Art({ name }: { name: SceneName }) {
  switch (name) {
    case "consult": return <ConsultArt />;
    case "people": return <PeopleArt />;
    case "branding": return <BrandingArt />;
    case "construction": return <ConstructionArt />;
    case "banking": return <BankingArt />;
    case "use-case": return <UseCaseArt />;
    case "process": return <ProcessArt />;
    case "steps": return <StepsArt />;
    case "numbers": return <NumbersArt />;
    case "code": return <CodeArt />;
    case "planning":
    case "professional": return <PlanningArt />;
    case "education": return <EducationArt />;
    case "healthcare": return <HealthcareArt />;
    case "public":
    case "government": return <GovernmentArt />;
    case "use-case":
      return (
        <>
          {[130, 92, 54].map((r, i) => <circle key={r} cx="330" cy="205" r={r} fill={AQUA} fillOpacity={0.06 + i * 0.07} stroke={AQUA} strokeOpacity="0.7" strokeWidth="3" />)}
          <circle cx="330" cy="205" r="16" fill={SPARK} />
          <path d="M520 60 L342 196" {...line} stroke={WHITE} strokeOpacity="0.9" strokeWidth="6" />
          <path d="M520 60 l-8 -34 M520 60 l-34 8 M508 70 l-8 -30 M508 70 l-30 8" {...line} stroke={FOAM} strokeOpacity="1" strokeWidth="5" />
          {[110, 165, 220].map((y, i) => (
            <g key={y}>
              <rect x="50" y={y} width="150" height="42" rx="10" {...soft} />
              <circle cx="75" cy={y + 21} r="11" fill={i === 1 ? FOAM : WHITE} fillOpacity={i === 1 ? 1 : 0.25} />
              {i === 1 && <path d="M69 221 l5 5 l9 -10" fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 -50)" />}
              <rect x="98" y={y + 15} width={i === 1 ? 80 : 62} height="12" rx="6" fill={WHITE} fillOpacity="0.35" />
            </g>
          ))}
        </>
      );
    case "process":
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 36 + i * 116, skip = i === 2;
            return (
              <g key={i}>
                <rect x={x} y="220" width="92" height="76" rx="12" fill={skip ? SPARK : WHITE} fillOpacity={skip ? 0.12 : 0.1} stroke={skip ? SPARK : AQUA} strokeWidth="3" strokeDasharray={skip ? "8 7" : undefined} />
                <rect x={x + 16} y="244" width="60" height="10" rx="5" fill={WHITE} fillOpacity="0.4" />
                <rect x={x + 16} y="264" width="38" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
                {i < 4 && <path d={`M${x + 96} 258 h16 m-7 -7 l7 7 l-7 7`} fill="none" stroke={WHITE} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
                {skip && <path d={`M${x + 26} 232 l40 52 M${x + 66} 232 l-40 52`} stroke={SPARK} strokeWidth="5" strokeLinecap="round" />}
              </g>
            );
          })}
          <path d="M82 214 C 82 120, 540 120, 540 214" fill="none" stroke={AQUA} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
          <circle cx="310" cy="100" r="38" fill={DEEP} stroke={AQUA} strokeWidth="14" strokeDasharray="12 10" />
          <circle cx="310" cy="100" r="14" fill={FOAM} />
        </>
      );
    case "steps":
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 50 + i * 48;
            return <rect key={i} x={50 + i * 108} y={340 - h} width="100" height={h} rx="8" fill={AQUA} fillOpacity={0.14 + i * 0.12} stroke={AQUA} strokeOpacity="0.8" strokeWidth="2" />;
          })}
          <rect x="30" y="340" width="580" height="6" rx="3" fill={WHITE} fillOpacity="0.25" />
          <circle cx="368" cy="146" r="14" fill={FOAM} />
          <path d="M368 162 v34 M368 176 l-16 14 M368 176 l16 14 M368 196 l-12 26 M368 196 l12 26" fill="none" stroke={FOAM} strokeWidth="5" strokeLinecap="round" />
          <path d="M520 94 v-62" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
          <path d="M522 32 l56 18 l-56 18 z" fill={SPARK} />
        </>
      );
    case "numbers":
      return (
        <>
          <path d="M44 340 H300" {...line} />
          {[70, 120, 90, 160, 130].map((h, i) => <rect key={i} x={56 + i * 48} y={340 - h} width="34" height={h} rx="6" fill={i === 3 ? AQUA : WHITE} fillOpacity={i === 3 ? 1 : 0.2} />)}
          <rect x="350" y="70" width="240" height="230" rx="18" {...soft} stroke={AQUA} strokeWidth="3" />
          <rect x="376" y="98" width="90" height="12" rx="6" fill={WHITE} fillOpacity="0.4" />
          <rect x="376" y="130" width="170" height="46" rx="10" fill={FOAM} />
          <rect x="376" y="196" width="140" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
          <rect x="376" y="216" width="110" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
          <circle cx="552" cy="262" r="20" fill={SPARK} />
          <path d="M543 262 l7 7 l12 -14" fill="none" stroke={WHITE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M300 200 C 320 200, 330 190, 350 190" fill="none" stroke={AQUA} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
        </>
      );
    case "code":
      return (
        <>
          <rect x="60" y="300" width="300" height="44" rx="10" fill={AQUA} fillOpacity="0.55" />
          <rect x="60" y="248" width="140" height="44" rx="10" fill={WHITE} fillOpacity="0.2" />
          <rect x="208" y="248" width="152" height="44" rx="10" fill={AQUA} fillOpacity="0.3" />
          <rect x="60" y="196" width="190" height="44" rx="10" fill={AQUA} fillOpacity="0.8" />
          <rect x="258" y="196" width="102" height="44" rx="10" {...soft} stroke={FOAM} strokeWidth="3" strokeDasharray="8 7" />
          <rect x="300" y="96" width="120" height="44" rx="10" fill={SPARK} transform="rotate(-8 360 118)" />
          <path d="M386 150 C 400 175, 380 185, 330 200" fill="none" stroke={SPARK} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 9" />
          <path d="M490 160 l-44 44 l44 44 M560 160 l44 44 l-44 44 M538 150 l-30 110" transform="translate(-20 -20)" fill="none" stroke={FOAM} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "construction":
      return (
        <>
          <rect x="30" y="338" width="580" height="8" rx="4" fill={WHITE} fillOpacity="0.3" />
          {[0, 1, 2].map((f) => [0, 1, 2, 3].map((c) => <rect key={`${f}${c}`} x={120 + c * 76} y={268 - f * 70} width="76" height="70" fill={f === 2 ? "none" : WHITE} fillOpacity="0.07" stroke={AQUA} strokeOpacity={f === 2 ? 0.45 : 0.9} strokeWidth="3" strokeDasharray={f === 2 ? "7 6" : undefined} />))}
          <rect x="108" y="256" width="12" height="82" fill={AQUA} fillOpacity="0.6" />
          <path d="M480 338 V54 M480 54 H300 M480 54 H560" stroke={WHITE} strokeOpacity="0.85" strokeWidth="7" strokeLinecap="round" />
          <path d="M480 54 L420 24 L540 24 Z" fill="none" stroke={WHITE} strokeOpacity="0.5" strokeWidth="3" strokeLinejoin="round" />
          <path d="M340 54 V150" stroke={FOAM} strokeWidth="3" />
          <rect x="316" y="150" width="48" height="26" rx="4" fill={SPARK} />
          <rect x="462" y="338" width="36" height="8" fill={SPARK} />
          <circle cx="560" cy="300" r="22" fill={SPARK} fillOpacity="0.9" />
          <path d="M546 300 q14 -20 28 0 z" fill={FOAM} />
        </>
      );
    case "banking":
      return (
        <>
          <path d="M170 150 L320 74 L470 150 Z" fill={AQUA} fillOpacity="0.5" stroke={AQUA} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="320" cy="118" r="12" fill={FOAM} />
          <rect x="160" y="158" width="320" height="16" rx="4" fill={WHITE} fillOpacity="0.5" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={180 + i * 60} y="182" width="30" height="110" rx="5" fill={WHITE} fillOpacity="0.2" stroke={WHITE} strokeOpacity="0.5" strokeWidth="2" />)}
          <rect x="150" y="298" width="340" height="16" rx="4" fill={WHITE} fillOpacity="0.4" />
          <rect x="130" y="318" width="380" height="20" rx="4" fill={WHITE} fillOpacity="0.28" />
          <circle cx="552" cy="104" r="34" fill={SPARK} />
          <circle cx="552" cy="104" r="22" fill="none" stroke={WHITE} strokeWidth="3" strokeOpacity="0.9" />
          <path d="M542 104 l8 8 l14 -16" fill="none" stroke={WHITE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "education":
      return (
        <>
          <path d="M320 318 C 260 286, 176 284, 100 306 V160 C 176 138, 260 140, 320 172 Z" fill={WHITE} fillOpacity="0.14" stroke={AQUA} strokeWidth="3" strokeLinejoin="round" />
          <path d="M320 318 C 380 286, 464 284, 540 306 V160 C 464 138, 380 140, 320 172 Z" fill={WHITE} fillOpacity="0.2" stroke={AQUA} strokeWidth="3" strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path d={`M138 ${196 + i * 26} C 190 ${184 + i * 26}, 240 ${190 + i * 26}, 290 ${208 + i * 26}`} fill="none" stroke={WHITE} strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
              <path d={`M350 ${208 + i * 26} C 400 ${190 + i * 26}, 450 ${184 + i * 26}, 502 ${196 + i * 26}`} fill="none" stroke={WHITE} strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
          <path d="M320 46 L452 94 L320 142 L188 94 Z" fill={FOAM} />
          <path d="M246 126 v32 c 40 22, 108 22, 148 0 v-32 l-74 26 z" fill={AQUA} />
          <path d="M440 100 v52" stroke={SPARK} strokeWidth="4" strokeLinecap="round" />
          <circle cx="440" cy="158" r="8" fill={SPARK} />
        </>
      );
    case "people":
      return (
        <>
          <path d="M170 190 L320 130 L470 190 M170 190 H470" fill="none" stroke={AQUA} strokeOpacity="0.55" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
          {[[170, 190, WHITE], [320, 130, SPARK], [470, 190, WHITE]].map(([x, y, c], i) => (
            <g key={i}>
              <circle cx={x as number} cy={y as number} r="34" fill={c as string} fillOpacity={c === SPARK ? 1 : 0.22} stroke={c === SPARK ? SPARK : AQUA} strokeWidth="3" />
              <path d={`M${(x as number) - 64} ${(y as number) + 130} c0 -56 30 -74 64 -74 s64 18 64 74 z`} fill={c as string} fillOpacity={c === SPARK ? 0.9 : 0.16} stroke={c === SPARK ? SPARK : AQUA} strokeWidth="3" />
            </g>
          ))}
          <circle cx="248" cy="160" r="7" fill={FOAM} /><circle cx="396" cy="160" r="7" fill={FOAM} /><circle cx="320" cy="190" r="7" fill={FOAM} />
        </>
      );
    case "consult":
      return (
        <>
          <path d="M70 90 h280 a24 24 0 0 1 24 24 v100 a24 24 0 0 1 -24 24 h-190 l-50 46 v-46 h-40 a24 24 0 0 1 -24 -24 v-100 a24 24 0 0 1 24 -24 z" fill={AQUA} fillOpacity="0.85" />
          <rect x="104" y="126" width="210" height="14" rx="7" fill={NAVY} fillOpacity="0.55" />
          <rect x="104" y="156" width="160" height="14" rx="7" fill={NAVY} fillOpacity="0.4" />
          <rect x="104" y="186" width="120" height="14" rx="7" fill={NAVY} fillOpacity="0.3" />
          <path d="M570 170 h-190 a24 24 0 0 0 -24 24 v90 a24 24 0 0 0 24 24 h60 v44 l50 -44 h80 a24 24 0 0 0 24 -24 v-90 a24 24 0 0 0 -24 -24 z" fill={WHITE} fillOpacity="0.14" stroke={WHITE} strokeOpacity="0.5" strokeWidth="3" />
          <rect x="388" y="204" width="150" height="14" rx="7" fill={WHITE} fillOpacity="0.5" />
          <rect x="388" y="234" width="110" height="14" rx="7" fill={WHITE} fillOpacity="0.35" />
          <circle cx="560" cy="86" r="22" fill={SPARK} />
          <path d="M551 86 h18 M560 77 v18" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "public":
    case "government":
      return (
        <>
          <circle cx="110" cy="150" r="30" fill={WHITE} fillOpacity="0.22" stroke={AQUA} strokeWidth="3" />
          <path d="M52 270 c0 -52 26 -68 58 -68 s58 16 58 68 z" fill={WHITE} fillOpacity="0.16" stroke={AQUA} strokeWidth="3" />
          <path d="M184 190 h50 m-9 -9 l9 9 l-9 9" fill="none" stroke={WHITE} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="250" y="90" width="150" height="190" rx="14" {...soft} stroke={AQUA} strokeWidth="3" />
          <rect x="272" y="116" width="80" height="12" rx="6" fill={WHITE} fillOpacity="0.45" />
          <rect x="272" y="144" width="104" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
          <rect x="272" y="164" width="90" height="10" rx="5" fill={WHITE} fillOpacity="0.25" />
          <circle cx="294" cy="226" r="17" fill={FOAM} />
          <path d="M286 226 l6 6 l11 -13" fill="none" stroke={NAVY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="324" y="220" width="52" height="12" rx="6" fill={WHITE} fillOpacity="0.35" />
          <path d="M420 190 h40 m-9 -9 l9 9 l-9 9" fill="none" stroke={WHITE} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M530 80 l66 24 v70 c0 50 -30 82 -66 98 c-36 -16 -66 -48 -66 -98 v-70 z" fill={AQUA} fillOpacity="0.22" stroke={AQUA} strokeWidth="4" strokeLinejoin="round" />
          <rect x="506" y="164" width="48" height="40" rx="8" fill={SPARK} />
          <path d="M514 164 v-14 a16 16 0 0 1 32 0 v14" fill="none" stroke={SPARK} strokeWidth="6" strokeLinecap="round" transform="translate(0 0)" />
          <circle cx="530" cy="184" r="6" fill={NAVY} />
        </>
      );
    case "branding":
      return (
        <>
          <rect x="90" y="60" width="460" height="290" rx="18" {...soft} stroke={AQUA} strokeWidth="3" />
          <path d="M90 100 h460" stroke={AQUA} strokeOpacity="0.7" strokeWidth="3" />
          {[116, 140, 164].map((x, i) => <circle key={x} cx={x - 14} cy="80" r="6" fill={i === 0 ? SPARK : WHITE} fillOpacity={i === 0 ? 1 : 0.4} />)}
          <circle cx="190" cy="188" r="38" fill={FOAM} />
          <path d="M140 276 c0 -42 22 -54 50 -54 s50 12 50 54 z" fill={FOAM} fillOpacity="0.85" />
          <rect x="270" y="150" width="200" height="16" rx="8" fill={WHITE} fillOpacity="0.6" />
          <rect x="270" y="182" width="160" height="12" rx="6" fill={WHITE} fillOpacity="0.3" />
          <rect x="270" y="206" width="180" height="12" rx="6" fill={WHITE} fillOpacity="0.3" />
          {[0, 1, 2].map((i) => <rect key={i} x={270 + i * 66} y="246" width="56" height="26" rx="13" fill={i === 0 ? AQUA : WHITE} fillOpacity={i === 0 ? 0.9 : 0.2} />)}
          <path d="M520 40 l8 18 l20 2 l-15 13 l5 20 l-18 -10 l-18 10 l5 -20 l-15 -13 l20 -2 z" fill={SPARK} />
        </>
      );
    case "healthcare":
      return (
        <>
          <rect x="120" y="60" width="230" height="290" rx="20" {...soft} stroke={AQUA} strokeWidth="3" />
          <rect x="190" y="44" width="90" height="34" rx="12" fill={AQUA} />
          {[130, 170, 210].map((y) => <g key={y}><circle cx="156" cy={y + 8} r="9" fill={FOAM} fillOpacity="0.9" /><rect x="180" y={y} width="140" height="12" rx="6" fill={WHITE} fillOpacity="0.4" /></g>)}
          <rect x="146" y="262" width="176" height="52" rx="12" fill={WHITE} fillOpacity="0.1" />
          <path d="M156 288 h30 l12 -22 l18 40 l12 -18 h24 h46" fill="none" stroke={SPARK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="470" cy="190" r="100" fill={AQUA} fillOpacity="0.18" stroke={AQUA} strokeWidth="3" />
          <path d="M452 130 h36 v42 h42 v36 h-42 v42 h-36 v-42 h-42 v-36 h42 z" fill={WHITE} />
          <circle cx="560" cy="86" r="14" fill={SPARK} />
        </>
      );
    case "planning":
    case "professional":
      return (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const crit = i % 2 === 0, x = 70 + i * 62, w = crit ? 150 : 100;
            return (
              <g key={i}>
                <rect x="30" y={70 + i * 44} width="580" height="34" rx="8" fill={WHITE} fillOpacity={i % 2 ? 0.04 : 0.08} />
                <rect x={x} y={78 + i * 44} width={w} height="18" rx="9" fill={crit ? SPARK : AQUA} />
              </g>
            );
          })}
          <path d="M385 56 V344" stroke={FOAM} strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
          <circle cx="385" cy="50" r="9" fill={FOAM} />
        </>
      );
  }
}

export function Scene({ name, className = "", label }: { name: SceneName; className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <Bg />
      <Art name={name} />
    </svg>
  );
}
