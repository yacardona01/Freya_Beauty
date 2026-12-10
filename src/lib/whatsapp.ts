import { SITE } from "@/config/site";
import { formatPrice } from "./format";

export interface QuoteLine {
  name: string;
  brand?: string | undefined;
  /** Nombre de la opción elegida, p. ej. "Aroma" o "Tono". Solo productos con variantes. */
  optionLabel?: string | undefined;
  option?: string | undefined;
  quantity: number;
  price: number | null;
}

const MAX_FIELD = 120;
const MAX_NOTES = 600;

/** Quita caracteres de control y espacios extra, y limita el largo del texto. */
export function cleanText(value: string | undefined | null, max = MAX_FIELD): string {
  if (!value) return "";
  return Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return !(code <= 8 || (code >= 11 && code <= 31) || code === 127);
    })
    .join("")
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, max);
}

export function clampQuantity(q: number): number {
  if (!Number.isFinite(q)) return 1;
  return Math.min(99, Math.max(1, Math.round(q)));
}

export function whatsappUrl(message: string, number: string = SITE.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildQuoteMessage(lines: QuoteLine[], notes?: string): string {
  const items = lines
    .map((l) => {
      const qty = clampQuantity(l.quantity);
      const name = cleanText(l.name) + (l.brand ? ` (${cleanText(l.brand)})` : "");
      const option = cleanText(l.option);
      const label = cleanText(l.optionLabel) || "Opción";
      const unitPrice = formatPrice(l.price);
      const subtotal =
        unitPrice && typeof l.price === "number" ? formatPrice(l.price * qty) : null;
      return [
        `• ${name}`,
        ...(option ? [`  ${label}: ${option}`] : []),
        unitPrice && subtotal
          ? `  Cantidad: ${qty} × ${unitPrice} = ${subtotal}`
          : `  Cantidad: ${qty}`,
      ].join("\n");
    })
    .join("\n\n");

  const obs = cleanText(notes, MAX_NOTES) || "Ninguna";
  const allPriced =
    lines.length > 0 &&
    lines.every((l) => typeof l.price === "number" && Number.isFinite(l.price) && l.price > 0);
  const total = allPriced
    ? formatPrice(lines.reduce((sum, l) => sum + (l.price ?? 0) * clampQuantity(l.quantity), 0))
    : null;

  return [
    "¡Hola, Freya Beauty! Quiero realizar el siguiente pedido:",
    "",
    "*Resumen de compra:*",
    items,
    ...(total ? ["", `*Total a pagar: ${total}*`] : []),
    "",
    `Observaciones: ${obs}`,
    "",
    total
      ? "Quedo pendiente para confirmar el pago y la entrega. ¡Muchas gracias!"
      : "Quedo pendiente para confirmar disponibilidad, valor total y entrega. ¡Muchas gracias!",
  ].join("\n");
}

export function buildSingleProductMessage(line: QuoteLine): string {
  return buildQuoteMessage([line]);
}

export function buildEncargoMessage(data: {
  product?: string | undefined;
  brand?: string | undefined;
  details?: string | undefined;
}): string {
  return [
    "Hola, Freya Beauty. Estoy buscando un producto que no aparece en el catálogo y quisiera saber si es posible conseguirlo.",
    "",
    `Nombre del producto: ${cleanText(data.product)}`,
    `Marca: ${cleanText(data.brand)}`,
    `Detalles adicionales: ${cleanText(data.details, MAX_NOTES)}`,
    "",
    "Quedo pendiente de la disponibilidad y cotización. ¡Gracias!",
  ].join("\n");
}

export const GENERAL_MESSAGE =
  "¡Hola, Freya Beauty! Vi su catálogo en la página web y quisiera recibir atención personalizada.";

export const PROMO_MESSAGE = "¡Hola, Freya Beauty! Quisiera conocer las promociones vigentes.";

export const COMBOS_MESSAGE =
  "¡Hola, Freya Beauty! Quiero conocer los combos disponibles entre $15.000 y $50.000.";

export const GIFT_BAGS_MESSAGE =
  "¡Hola, Freya Beauty! Quiero ver los colores y diseños de bolsitas de regalo disponibles.";
