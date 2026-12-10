import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/sections/CatalogPage";
import { getCategory } from "@/data/categories";

export const Route = createFileRoute("/mujer")({
  head: () => ({
    meta: [
      { title: "Productos para mujer | Freya Beauty" },
      {
        name: "description",
        content:
          "Maquillaje, fragancias, cuidado facial y accesorios para mujer en Girardot. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "Productos para mujer | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Maquillaje, fragancias, cuidado facial y accesorios para mujer en Girardot. Cotiza por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MujerPage,
});

function MujerPage() {
  return (
    <CatalogPage
      eyebrow="Para ella"
      title="Mujer"
      text="Maquillaje, fragancias, skincare y accesorios para resaltar tu belleza natural."
      image={getCategory("maquillaje").image}
      lockedGender="mujer"
    />
  );
}
