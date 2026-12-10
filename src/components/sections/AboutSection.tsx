import { Gem, Heart, Truck } from "lucide-react";
import { SectionHeading } from "@/components/site/Sparkles";

const VALUES = [
  {
    icon: Truck,
    title: "Hasta tu puerta",
    text: "Llevamos nuestros productos a tu casa para que los conozcas y disfrutes.",
  },
  {
    icon: Gem,
    title: "Tendencias y novedades",
    text: "Productos que no siempre se encuentran fácilmente en Girardot.",
  },
  {
    icon: Heart,
    title: "Atención cercana",
    text: "Te asesoramos de forma personalizada por WhatsApp.",
  },
];

export function AboutSection() {
  return (
    <section id="quienes-somos" className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading eyebrow="Nuestra esencia" title="¿Quiénes somos?" />
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-3xl bg-blush blur-3xl" aria-hidden="true" />
          <img
            src="/quienes-somos.jpg"
            alt="Freya Beauty — Quiénes somos"
            width={1024}
            height={768}
            loading="lazy"
            className="relative h-auto w-full animate-float-soft rounded-3xl border border-border/60 object-contain shadow-card"
          />
        </div>
        <div className="space-y-4 text-base leading-relaxed text-foreground/85">
          <p>
            Somos un emprendimiento virtual ubicado en{" "}
            <strong className="font-medium text-primary">Girardot, Cundinamarca</strong>,
            especializado en productos innovadores de maquillaje, cuidado facial y fragancias.
          </p>
          <p>
            No somos solamente una tienda virtual. Buscamos brindar una experiencia cercana,
            llevando nuestros productos hasta la puerta de tu casa para que puedas conocer y
            disfrutar nuestras fragancias.
          </p>
          <p>
            Freya Beauty nació con el sueño de ofrecer productos de calidad, resaltar tu belleza
            natural y recordarte que{" "}
            <em className="font-display text-xl text-primary">eres única</em>.
          </p>
          <p>
            Nuestra diferencia está en las tendencias, las novedades y los productos que no siempre
            se encuentran fácilmente en Girardot.
          </p>
          <div className="grid gap-3 pt-4 sm:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <Icon className="h-5 w-5 text-gold" />
                <p className="mt-2 font-display text-lg font-semibold">{title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
