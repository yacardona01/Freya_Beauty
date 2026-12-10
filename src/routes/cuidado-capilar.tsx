import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/sections/CatalogPage";
import { getCategory } from "@/data/categories";

export const Route = createFileRoute("/cuidado-capilar")({
  head: () => ({
    meta: [
      { title: "Cuidado capilar | Freya Beauty" },
      {
        name: "description",
        content:
          "Aceites capilares, perfumes para el cabello, shampoo y tratamientos. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "Cuidado capilar | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Aceites capilares, perfumes para el cabello, shampoo y tratamientos. Cotiza por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CuidadoCapilarPage,
});

function CuidadoCapilarPage() {
  return (
    <CatalogPage
      eyebrow="Tu cabello"
      title="Cuidado capilar"
      text="Aceites, perfumes capilares, shampoo y tratamientos para un cabello hermoso."
      image={getCategory("cuidado-capilar").image}
      lockedCategory="cuidado-capilar"
    />
  );
}
