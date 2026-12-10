import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/sections/CatalogPage";
import { getCategory } from "@/data/categories";

export const Route = createFileRoute("/cuidado-facial")({
  head: () => ({
    meta: [
      { title: "Cuidado facial | Freya Beauty" },
      {
        name: "description",
        content:
          "Productos Bioaqua, protectores solares, mascarillas, sérums e hidratantes. Cotiza por WhatsApp.",
      },
      { property: "og:title", content: "Cuidado facial | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Productos Bioaqua, protectores solares, mascarillas, sérums e hidratantes. Cotiza por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CuidadoFacialPage,
});

function CuidadoFacialPage() {
  return (
    <CatalogPage
      eyebrow="Skincare"
      title="Cuidado facial"
      text="Bioaqua, protectores solares, mascarillas, sérums, exfoliantes y más para tu rutina."
      image={getCategory("cuidado-facial").image}
      lockedCategory="cuidado-facial"
    />
  );
}
