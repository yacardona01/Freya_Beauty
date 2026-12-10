/**
 * Datos de contacto y redes de Freya Beauty.
 * Cambia aquí cualquier enlace y se actualiza en toda la página.
 */
export const SITE = {
  name: "Freya Beauty",
  slogan: "Brillo, aroma y cuidado.",
  location: "Girardot, Cundinamarca, Colombia",
  locationShort: "Girardot, Cundinamarca",
  /** Número en formato internacional, solo dígitos (57 = Colombia). */
  whatsappNumber: "573123954341",
  whatsappDisplay: "312 395 4341",
  instagram: {
    handle: "@freyabeaty",
    url: "https://www.instagram.com/freyabeaty",
  },
  facebook: {
    name: "Freya Beauty",
    /**
     * Pega aquí la URL oficial de la página de Facebook (ej. https://www.facebook.com/tu-pagina).
     * Mientras esté vacía, el botón abre la búsqueda de "Freya Beauty Girardot" en Facebook.
     */
    url: "",
  },
} as const;

export function facebookHref(): string {
  if (SITE.facebook.url) return SITE.facebook.url;
  return `https://www.facebook.com/search/top?q=${encodeURIComponent("Freya Beauty Girardot")}`;
}
