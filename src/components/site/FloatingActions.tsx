import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Regresar al inicio de la página"
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary shadow-card transition-all hover:-translate-y-0.5",
          showTop ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      <a
        href={whatsappUrl(GENERAL_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir a Freya Beauty por WhatsApp"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card transition-transform hover:scale-105"
      >
        <span
          className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-20"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
