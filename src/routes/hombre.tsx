import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/sections/CatalogPage";
import { MEN_IMAGE } from "@/data/categories";

export const Route = createFileRoute("/hombre")({
  head: () => ({
    meta: [
      { title: "Productos para hombre | Freya Beauty" },
      {
        name: "description",
        content:
          "Mantequillas, perfumes y cuidado personal para hombre en Girardot. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "Productos para hombre | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Mantequillas, perfumes y cuidado personal para hombre en Girardot. Cotiza por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HombrePage,
});

function HombrePage() {
  return (
    <CatalogPage
      eyebrow="Para él"
      title="Hombre"
      text="Mantequillas, perfumes y cuidado facial pensados para hombre."
      image={MEN_IMAGE}
      lockedGender="hombre"
    />
  );
}
