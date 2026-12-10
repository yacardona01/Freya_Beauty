const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

/** Precio en pesos colombianos, o null si el producto aún no tiene precio confirmado. */
export function formatPrice(price: number | null | undefined): string | null {
  return typeof price === "number" && Number.isFinite(price) && price > 0
    ? cop.format(price)
    : null;
}
