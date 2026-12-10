import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | Freya Beauty" },
      {
        name: "description",
        content:
          "Escríbenos por WhatsApp al 312 395 4341, síguenos en Instagram @freyabeaty. Girardot, Cundinamarca.",
      },
      { property: "og:title", content: "Contacto | Freya Beauty" },
      {
        property: "og:description",
        content:
          "Escríbenos por WhatsApp al 312 395 4341, síguenos en Instagram @freyabeaty. Girardot, Cundinamarca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Estamos para ti"
        title="Contacto"
        text="Atención personalizada por WhatsApp desde Girardot, Cundinamarca."
      />
      <div className="py-14">
        <ContactSection />
      </div>
    </>
  );
}
