import { Sparkle } from "lucide-react";
import { cn } from "@/lib/utils";

const POINTS = [
  { top: "8%", left: "6%", size: 14, delay: "0s" },
  { top: "18%", left: "88%", size: 18, delay: "0.8s" },
  { top: "62%", left: "4%", size: 12, delay: "1.4s" },
  { top: "78%", left: "92%", size: 16, delay: "0.4s" },
  { top: "40%", left: "50%", size: 10, delay: "2s" },
];

export function Sparkles({ className }: { className?: string | undefined }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {POINTS.map((p, i) => (
        <Sparkle
          key={i}
          className="absolute animate-sparkle fill-gold-soft text-gold"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

/** Lazo delicado usado como separador de secciones. */
export function RibbonDivider({ className }: { className?: string | undefined }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="ribbon-divider w-16 sm:w-24" />
      <svg
        viewBox="0 0 40 20"
        className="h-4 w-8 text-gold"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M20 10c-4-6-12-8-14-4s6 6 14 4zM20 10c4-6 12-8 14-4s-6 6-14 4z" />
        <path d="M20 10l-5 8M20 10l5 8" strokeLinecap="round" />
        <circle cx="20" cy="10" r="1.8" fill="currentColor" />
      </svg>
      <span className="ribbon-divider w-16 sm:w-24" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
}: {
  eyebrow?: string | undefined;
  title: string;
  text?: string | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow && <p className="font-caps text-xs text-gold">{eyebrow}</p>}
      <h2 className="mt-3 text-4xl text-foreground sm:text-5xl">{title}</h2>
      <RibbonDivider className="mt-4" />
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}
