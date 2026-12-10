import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/sections/CatalogPage";
import { getCategory } from "@/data/categories";

export const Route = createFileRoute("/fragancias")({
  head: () => ({
    meta: [
      { title: "Fragancias y perfumes | Freya Beauty" },
      {
        name: "description",
        content:
          "Perfumes árabes, corporales, capilares, mini ONLYOU, splash y colonias Arrurrú en Girardot.",
      },
      { property: "og:title", content: "Fragancias y perfumes | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Perfumes árabes, corporales, capilares, mini ONLYOU, splash y colonias Arrurrú en Girardot.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FraganciasPage,
});

function FraganciasPage() {
  return (
    <CatalogPage
      eyebrow="Aromas que conquistan"
      title="Fragancias"
      text="Perfumes árabes, mini ONLYOU, splash, colonias Arrurrú y perfumes con brillitos."
      image={getCategory("fragancias").image}
      lockedCategory="fragancias"
    />
  );
}
