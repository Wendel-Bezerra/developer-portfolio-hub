import { cn } from "@/lib/utils";

export function LuffyDog({ className }: { className?: string }) {
  const BLACK = "#1A1A1A";
  const RIM = "#555555";
  const TAN = "#BDBDBD";
  const TAN_DARK = "#6E6E6E";
  const CREAM = "#E8E8E8";
  const INK = "#000000";

  return (
    <span aria-hidden className={cn("ml-[0.12em] inline-block h-[1em] w-[1em] align-[-0.14em]", className)}>
      <svg viewBox="0 0 64 64" className="dog-tilt h-full w-full overflow-visible">
        <ellipse cx={32} cy={52} rx={10} ry={8} fill={CREAM} />
        <g stroke={RIM} strokeWidth={1.2} strokeLinejoin="round">
          <path d="M19 25 L11 6 Q15 4 19 7 L28 17 Z" fill={BLACK} />
          <path d="M45 25 L53 6 Q49 4 45 7 L36 17 Z" fill={BLACK} />
        </g>
        <path d="M11 6 Q15 4 19 7 L15 11 Z" fill={RIM} />
        <path d="M53 6 Q49 4 45 7 L49 11 Z" fill={RIM} />
        <ellipse cx={32} cy={32} rx={17} ry={16} fill={BLACK} stroke={RIM} strokeWidth={1.2} />
        <ellipse cx={22} cy={39} rx={6} ry={5} fill={TAN} />
        <ellipse cx={42} cy={39} rx={6} ry={5} fill={TAN} />
        <ellipse cx={32} cy={43} rx={10} ry={7} fill={TAN} />
        <path d="M28 22 Q32 20 36 22 L35 40 Q32 42 29 40 Z" fill={BLACK} />
        <ellipse cx={24} cy={23} rx={3.2} ry={2.2} fill={TAN} />
        <ellipse cx={40} cy={23} rx={3.2} ry={2.2} fill={TAN} />
        <circle cx={24.5} cy={29} r={3} fill={INK} />
        <circle cx={39.5} cy={29} r={3} fill={INK} />
        <circle cx={25.6} cy={27.9} r={0.9} fill="#FFFFFF" />
        <circle cx={40.6} cy={27.9} r={0.9} fill="#FFFFFF" />
        <ellipse cx={32} cy={40} rx={4.4} ry={3.2} fill={INK} />
        <ellipse cx={30.8} cy={39} rx={1.2} ry={0.7} fill="#666666" />
        <path d="M32 43 V45.5 M27 46 Q32 50 37 46" fill="none" stroke={TAN_DARK} strokeWidth={1.4} strokeLinecap="round" />
      </svg>
    </span>
  );
}
