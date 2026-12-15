/* eslint-disable @next/next/no-img-element */
export type RobotName = "solu" | "data" | "logi" | "hr" | "support";

const alt: Record<RobotName, string> = {
  solu: "SOLU, the white Soluva robot mascot with glowing green eyes",
  data: "Data Bot holding a small bar chart",
  logi: "Logi Bot in a green cap carrying a parcel",
  hr: "HR Bot smiling and holding a staff profile card",
  support: "Support Bot wearing a headset",
};

export function Robot({ name, className = "", float = true, priority = false }: { name: RobotName; className?: string; float?: boolean; priority?: boolean }) {
  return (
    <img
      src={`/robots/${name}.webp`}
      alt={alt[name]}
      width={640}
      height={773}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`h-auto select-none ${float ? "float" : ""} ${className}`}
    />
  );
}
