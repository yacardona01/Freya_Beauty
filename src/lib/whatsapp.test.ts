import { describe, expect, it } from "vitest";
import { buildEncargoMessage, buildQuoteMessage, clampQuantity, whatsappUrl } from "./whatsapp";

describe("WhatsApp de Freya Beauty", () => {
  it("abre el chat del número 573123954341", () => {
    expect(whatsappUrl("hola")).toBe("https://wa.me/573123954341?text=hola");
  });

  it("codifica espacios, tildes y saltos de línea", () => {
    const url = whatsappUrl("Cotización ñ & más\nGracias");
    expect(url).toBe(
      "https://wa.me/573123954341?text=Cotizaci%C3%B3n%20%C3%B1%20%26%20m%C3%A1s%0AGracias",
    );
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe("Cotización ñ & más\nGracias");
  });

  it("no escribe precio ni 'Consultar precio' cuando el producto no tiene precio", () => {
    const msg = buildQuoteMessage([{ name: "Gloss", quantity: 2, price: null }]);
    expect(msg).not.toContain("Precio:");
    expect(msg).not.toContain("Consultar precio");
    expect(msg).toContain("Cantidad: 2");
  });

  it("no pide aroma ni presentación a productos que no los tienen", () => {
    const msg = buildQuoteMessage([{ name: "Aros de luz", quantity: 1, price: null }]);
    expect(msg).not.toContain("Aroma");
    expect(msg).not.toContain("Presentación");
  });

  it("incluye cada producto, la opción elegida y observaciones", () => {
    const msg = buildQuoteMessage(
      [
        {
          name: "Mantequillas Yara",
          optionLabel: "Aroma",
          option: "Coco",
          quantity: 1,
          price: null,
        },
        { name: "Perfumes árabes", quantity: 3, price: 25000 },
      ],
      "Entrega en la tarde",
    );
    expect(msg.startsWith("¡Hola, Freya Beauty! Quiero realizar el siguiente pedido:")).toBe(true);
    expect(msg).toContain("• Mantequillas Yara");
    expect(msg).toContain("Aroma: Coco");
    expect(msg).toContain("• Perfumes árabes");
    expect(msg).toMatch(/Cantidad: 3 × \$\s?25\.000 = \$\s?75\.000/);
    expect(msg).not.toContain("Total a pagar:");
    expect(msg).toContain("Observaciones: Entrega en la tarde");
  });

  it("incluye el total a pagar tipo factura cuando todos los productos tienen precio", () => {
    const msg = buildQuoteMessage([
      { name: "Ventiladores recargables", quantity: 2, price: 18000 },
      { name: "Gloss", quantity: 1, price: 15000 },
    ]);
    expect(msg).toContain("*Resumen de compra:*");
    expect(msg).toMatch(/Cantidad: 2 × \$\s?18\.000 = \$\s?36\.000/);
    expect(msg).toMatch(/\*Total a pagar: \$\s?51\.000\*/);
  });

  it("limita las cantidades entre 1 y 99", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(150)).toBe(99);
    expect(clampQuantity(Number.NaN)).toBe(1);
  });

  it("arma el mensaje de encargo con nombre, marca y detalles", () => {
    const msg = buildEncargoMessage({ product: "Sérum X", brand: "Marca Y", details: "30 ml" });
    expect(msg).toContain("Nombre del producto: Sérum X");
    expect(msg).toContain("Marca: Marca Y");
    expect(msg).toContain("Detalles adicionales: 30 ml");
  });
});
