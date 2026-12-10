import { createFileRoute } from "@tanstack/react-router";
import { CATEGORIES, type CategoryId } from "@/data/categories";
import { CatalogPage } from "@/components/sections/CatalogPage";
import hero from "@/assets/catalogo-hero.jpg";

export const Route = createFileRoute("/catalogo")({
  validateSearch: (search: Record<string, unknown>): { categoria?: CategoryId | undefined } => {
    const c = search["categoria"];
    return CATEGORIES.some((x) => x.id === c) ? { categoria: c as CategoryId } : {};
  },
  head: () => ({
    meta: [
      { title: "Catálogo de belleza | Freya Beauty" },
      {
        name: "description",
        content:
          "Explora maquillaje, cuidado corporal, facial, capilar, fragancias y accesorios. Agrega al carrito y envía tu pedido por WhatsApp.",
      },
      { property: "og:title", content: "Catálogo de belleza | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Explora maquillaje, cuidado corporal, facial, capilar, fragancias y accesorios. Agrega al carrito y envía tu pedido por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CatalogoPage,
});

function CatalogoPage() {
  const { categoria } = Route.useSearch();
  return (
    <CatalogPage
      eyebrow="Catálogo digital"
      title="Nuestro catálogo"
      text="Busca por categoría y agrega al carrito los productos que te encantan. Envía tu pedido por WhatsApp."
      image={hero}
      initialCategory={categoria}
      showEncargo
    />
  );
}
