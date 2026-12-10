import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string | undefined }) {
  return (
    <Link
      to="/"
      className={cn("flex min-w-0 items-center gap-3", className)}
      aria-label="Freya Beauty, ir al inicio"
    >
      <img
        src="/favicon.png"
        alt="Logo de Freya Beauty"
        width={56}
        height={56}
        className="h-12 w-12 shrink-0 rounded-full object-cover shadow-soft ring-1 ring-gold-soft sm:h-14 sm:w-14"
      />
      <span className="min-w-0 leading-none">
        <span className="block truncate font-caps text-lg tracking-[0.18em] text-gold-gradient sm:text-xl">
          Freya
        </span>
        <span className="mt-1 block truncate font-caps text-[0.62rem] tracking-[0.42em] text-primary">
          Beauty
        </span>
      </span>
    </Link>
  );
}
