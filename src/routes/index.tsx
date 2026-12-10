import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gift, Sparkles as SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, type CategoryId } from "@/data/categories";
import { productBelongsToCategory } from "@/data/products";
import { useCatalog } from "@/context/catalog";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EncargoSection } from "@/components/sections/EncargoSection";
import { WhatsAppIcon } from "@/components/site/icons";
import { SectionHeading, Sparkles } from "@/components/site/Sparkles";
import {
  COMBOS_MESSAGE,
  GENERAL_MESSAGE,
  GIFT_BAGS_MESSAGE,
  PROMO_MESSAGE,
  whatsappUrl,
} from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Freya Beauty | Belleza, cuidado y fragancias en Girardot" },
      {
        name: "description",
        content:
          "Bienvenid@ a Freya Beauty: maquillaje, cuidado facial, corporal, capilar y fragancias para hombre y mujer. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "Freya Beauty | Belleza, cuidado y fragancias en Girardot" },
      {
        property: "og:description",
        content:
          "Descubre productos de belleza, cuidado personal y fragancias para resaltar tu esencia. Cotiza por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const DEDICATED: Partial<
  Record<CategoryId, "/fragancias" | "/cuidado-facial" | "/cuidado-capilar">
> = {
  fragancias: "/fragancias",
  "cuidado-facial": "/cuidado-facial",
  "cuidado-capilar": "/cuidado-capilar",
};

function Index() {
  const { products } = useCatalog();
  const featured = products.filter((p) => p.featured);
  const news = products.filter((p) => p.isNew);
  const promos = products.filter((p) => p.promo);

  return (
    <div className="space-y-24 pb-4">
      {/* Portada */}
      <section className="relative overflow-hidden bg-blush-gradient">
        <Sparkles />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div className="animate-rise text-center lg:text-left">
            <p className="font-caps text-xs text-gold">Brillo, aroma y cuidado</p>
            <h1 className="mt-4 text-5xl leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
              Bienvenid@ a <span className="italic text-primary">Freya Beauty</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-lg text-muted-foreground lg:mx-0">
              Descubre productos de belleza, cuidado personal y fragancias para resaltar tu esencia.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild variant="hero" size="xl">
                <Link to="/catalogo">
                  Explorar catálogo <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="whatsapp" size="xl">
                <a href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Atención personalizada
                </a>
              </Button>
              <Button asChild variant="soft" size="xl">
                <a href="#categorias">Conocer nuestros productos</a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-[3rem] bg-blush/60 blur-2xl"
              aria-hidden="true"
            />
            <img
              src="/hero-girardot.jpg"
              alt="Puente férreo de Girardot, Cundinamarca al atardecer"
              width={1600}
              height={1104}
              fetchPriority="high"
              className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-card ring-1 ring-gold-soft/60"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-card backdrop-blur sm:left-8">
              <p className="font-caps text-[0.6rem] text-gold">Girardot · Cundinamarca</p>
              <p className="font-display text-lg font-semibold">Entregas a domicilio</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section id="categorias" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Explora"
          title="Nuestros productos"
          text="Belleza, maquillaje, cuidado facial, corporal, capilar y fragancias para hombres y mujeres."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const dedicated = DEDICATED[c.id];
            const count = products.filter((p) => productBelongsToCategory(p, c.id)).length;
            const inner = (
              <>
                <img
                  src={c.image}
                  alt={c.name}
                  width={720}
                  height={720}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-card/90 p-4 backdrop-blur">
                  <div className="flex items-center justify-between gap-2">
                    <p className="min-w-0 truncate font-display text-2xl font-semibold">{c.name}</p>
                    <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {c.tagline} · {count} líneas
                  </p>
                </div>
              </>
            );
            const cls =
              "group relative block aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-card";
            return dedicated ? (
              <Link key={c.id} to={dedicated} className={cls}>
                {inner}
              </Link>
            ) : (
              <Link key={c.id} to="/catalogo" search={{ categoria: c.id }} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Destacados */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Favoritos" title="Productos destacados" />
          <div className="mt-12">
            <ProductGrid products={featured} />
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="soft" size="xl">
              <Link to="/catalogo">
                Ver todo el catálogo <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Recién llegados" title="Novedades" />
          <div className="mt-12">
            <ProductGrid products={news} />
          </div>
        </section>
      )}

      {/* Promociones */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        {promos.length > 0 ? (
          <>
            <SectionHeading eyebrow="Ofertas" title="Promociones" />
            <div className="mt-12">
              <ProductGrid products={promos} />
            </div>
          </>
        ) : (
          <div className="relative overflow-hidden rounded-[2.5rem] bg-rose-gradient px-6 py-12 text-center text-primary-foreground shadow-card sm:px-12">
            <Gift className="mx-auto h-9 w-9" />
            <h2 className="mt-4 text-4xl sm:text-5xl">Promociones</h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
              Pregúntanos por las promociones y combos vigentes. Te contamos las novedades por
              WhatsApp.
            </p>
            <Button asChild variant="soft" size="xl" className="mt-7 text-primary">
              <a href={whatsappUrl(PROMO_MESSAGE)} target="_blank" rel="noopener noreferrer">
                <SparklesIcon /> Consultar promociones
              </a>
            </Button>
          </div>
        )}
      </section>

      {/* Combos y bolsitas de regalo */}
      <section aria-label="Combos y bolsitas de regalo" className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Detalles especiales" title="Combos y empaques" />
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-5 rounded-[2rem] border border-border bg-card p-7 shadow-card sm:p-9">
            <div className="space-y-4">
              <img
                src="/combos-listos.jpg"
                alt="Combos listos desde $15.000 hasta $50.000 en Freya Beauty"
                loading="lazy"
                className="h-auto w-full rounded-2xl border border-border/60 object-contain"
              />
              <div>
                <h3 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  Combos listos (desde $15.000 hasta $50.000)
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  ¿Buscas un detalle completo o armar tu combo ideal? Tenemos opciones listas desde
                  $15.000 hasta $50.000 y también puedes personalizar tu combo según el presupuesto
                  que necesites.
                </p>
              </div>
            </div>
            <div>
              <Button asChild variant="whatsapp" size="xl" className="w-full sm:w-auto">
                <a href={whatsappUrl(COMBOS_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Pedir combos disponibles
                </a>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-[2rem] border border-border bg-card p-7 shadow-card sm:p-9">
            <div className="space-y-4">
              <img
                src="/bolsas-regalo.jpg"
                alt="Bolsitas de regalo Opción 1 y Opción 2 de Freya Beauty"
                loading="lazy"
                className="h-auto w-full rounded-2xl border border-border/60 object-contain"
              />
              <div>
                <h3 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  Bolsitas de regalo para fechas especiales
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  Empacamos tus productos en bolsitas de regalo para cumpleaños, aniversarios o
                  cualquier ocasión especial. Pregunta por colores y diseños disponibles.
                </p>
              </div>
            </div>
            <div>
              <Button asChild variant="whatsapp" size="xl" className="w-full sm:w-auto">
                <a href={whatsappUrl(GIFT_BAGS_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Consultar bolsitas y colores
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <EncargoSection />
      </div>

      <ContactSection />
    </div>
  );
}
