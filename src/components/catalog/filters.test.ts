import { describe, expect, it } from "vitest";
import {
  PRODUCTS,
  canAddToCart,
  hasFixedVariants,
  isValidVariant,
  isVariantAvailable,
  productBelongsToCategory,
  variantSelectionPrompt,
  type Product,
} from "@/data/products";
import { filterProducts, productsForGender, type CatalogFilters } from "./CatalogView";

const base: CatalogFilters = { q: "", category: "all" };
const byId = (id: string) => PRODUCTS.find((p) => p.id === id) as Product;
const glossIds = [
  "gloss",
  "gloss-brillos",
  "gloss-tinta",
  "gloss-llavero",
  "kit-labial-magico",
  "serum-gloss-trendy",
];

describe("Filtros del catálogo", () => {
  it("no incluye pestañinas que ya no se venden", () => {
    expect(filterProducts(PRODUCTS, { ...base, q: "pestañina" })).toHaveLength(0);
  });

  it("quita el corrector profesional del catálogo", () => {
    expect(PRODUCTS.some((product) => product.id === "corrector-profesional")).toBe(false);
  });

  it("quita la tinta con llavero y gloss del catálogo", () => {
    expect(PRODUCTS.some((product) => product.id === "tinta-gloss-llavero")).toBe(false);
  });

  it("quita los splash árabes del catálogo", () => {
    expect(PRODUCTS.some((product) => product.id === "splash-arabe")).toBe(false);
  });

  it("quita la ficha genérica de Productos Bioaqua", () => {
    expect(PRODUCTS.some((product) => product.id === "bioaqua")).toBe(false);
  });

  it("quita la ficha genérica de tratamientos capilares", () => {
    expect(PRODUCTS.some((product) => product.id === "tratamientos-capilares")).toBe(false);
  });

  it("quita las fichas solicitadas", () => {
    const removedIds = [
      "serums",
      "productos-cejas",
      "productos-arroz",
      "lapiz-cejas-cepillo",
      "lapicero-multicolor",
      "jabon-bioaqua-barra-lavanda",
      "jabon-bioaqua-barra-rosas",
      "limpiador-bioaqua-vitamina-c",
      "limpiador-bioaqua-retinol",
      "limpiador-bioaqua-frijol-mungo",
      "limpiador-bioaqua-acido-salicilico",
      "perfume-corporal",
      "perfume-brillitos",
    ];
    expect(PRODUCTS.some((product) => removedIds.includes(product.id))).toBe(false);
  });

  it("muestra Splash Yum Yum con su marca y presentación correctas", () => {
    const splash = byId("splash-surtidos");
    expect(splash.name).toBe("Splash Yum Yum");
    expect(splash.brand).toBe("Armaf");
    expect(splash.description).toContain("250 ml");
  });

  it("muestra el exfoliante de arroz de Bioaqua con su marca", () => {
    const exfoliant = byId("exfoliantes");
    expect(exfoliant.name).toBe("Exfoliante de arroz de Bioaqua");
    expect(exfoliant.brand).toBe("Bioaqua");
  });

  it("muestra los pomos de hidratación de Bioaqua con su marca", () => {
    const pads = byId("pomos-hidratantes");
    expect(pads.name).toBe("Pomos de hidratación de Bioaqua");
    expect(pads.brand).toBe("Bioaqua");
  });

  it("mantiene separados el espejo de orejitas y el aceite de óleo", () => {
    expect(byId("oleo-capilar-romero").name).toBe("Aceite de Óleo");
    expect(byId("espejos").name).toBe("Espejo de orejitas");
    expect(byId("espejos").images).toHaveLength(1);
  });

  it("muestra Primer Kiss Beauty de 10 ml junto al primer", () => {
    const catalog = filterProducts(PRODUCTS, { ...base, category: "maquillaje" });
    const primerIndex = catalog.findIndex((product) => product.id === "primer");
    const kissBeautyPrimer = byId("primer-kiss-beauty-10ml");
    expect(kissBeautyPrimer.brand).toBe("Kiss Beauty");
    expect(kissBeautyPrimer.description).toContain("10 ml");
    expect(kissBeautyPrimer.images).toHaveLength(1);
    expect(catalog[primerIndex + 1]?.id).toBe(kissBeautyPrimer.id);
  });

  it("deja agotado el espejo rosa y disponible el blanco", () => {
    const mirror = byId("espejos");
    expect(mirror.variants).toEqual(["Rosa", "Blanco"]);
    expect(isVariantAvailable(mirror, "Rosa")).toBe(false);
    expect(isVariantAvailable(mirror, "Blanco")).toBe(true);
  });

  it("deja agotado el monedero lila y disponible el azul", () => {
    const wallets = byId("monederos");
    expect(wallets.variants).toEqual(["Lila", "Azul"]);
    expect(isVariantAvailable(wallets, "Lila")).toBe(false);
    expect(isVariantAvailable(wallets, "Azul")).toBe(true);
  });

  it("deja agotado Oro rosa en el perfume Hello Kitty", () => {
    const perfume = byId("polvo-hadas-hello-kitty");
    expect(perfume.variants).toEqual(["Oro rosa", "Dorado", "Plateado"]);
    expect(isVariantAvailable(perfume, "Oro rosa")).toBe(false);
    expect(isVariantAvailable(perfume, "Dorado")).toBe(true);
    expect(isVariantAvailable(perfume, "Plateado")).toBe(true);
  });

  it("distingue los pañitos húmedos mini de las brochas x3", () => {
    expect(byId("panitos-faciales").name).toBe("Pañitos húmedos mini x8");
    expect(byId("panitos-faciales").description).toContain("8 unidades");
    expect(byId("panitos-faciales").variants).toEqual(["Zorra", "Oso", "Delfín", "Conejo"]);
    expect(byId("brochas-x3-borlitas").name).toBe("Brochas x3 y borlitas");
    expect(byId("brochas-x3-borlitas").variants).toEqual(["Fucsia", "Rosa", "Lila"]);
  });

  it("permite elegir el color de las balacas de skincare", () => {
    expect(byId("balacas-skincare").variants).toEqual(["Azul", "Gris", "Lila", "Rosa"]);
  });

  it("permite elegir el color del molde de hielo facial", () => {
    expect(byId("molde-hielo-facial").variants).toEqual(["Azul", "Verde"]);
  });

  it("muestra las dos presentaciones de polvos sueltos", () => {
    expect(byId("polvos-sueltos").variants).toEqual(["Nude Rosa", "Mocmalluere Banana"]);
  });

  it("incluye el rubor Hello Kitty claro y el kit Truly Barbie", () => {
    expect(byId("rubor-hello-kitty").variants).toEqual(["Claro"]);
    expect(byId("kit-truly-barbie").description).toContain("mantequilla corporal con brillos");
  });

  it("incluye la mantequilla Yum Yum con su imagen en el catálogo", () => {
    const butter = byId("mantequilla-yum-yum");
    expect(butter.name).toBe("Mantequillas Yum Yum");
    expect(butter.brand).toBe("Yum Yum");
    expect(butter.images).toHaveLength(1);
    expect(filterProducts(PRODUCTS, base).map((product) => product.id)).toContain(
      "mantequilla-yum-yum",
    );
  });

  it("muestra las sombras de 40 tonos y las de calculadora juntas", () => {
    const shadows = byId("sombras");
    const calculatorShadows = byId("sombras-calculadora");
    expect(shadows.name).toBe("Sombras de 40 tonos");
    expect(shadows.variantLabel).toBeUndefined();
    expect(shadows.variants).toBeUndefined();
    expect(calculatorShadows.variants).toEqual(["Rosa", "Tierra"]);
    expect(calculatorShadows.images).toHaveLength(1);
    const catalog = filterProducts(PRODUCTS, { ...base, category: "maquillaje" });
    const shadowsIndex = catalog.findIndex((product) => product.id === shadows.id);
    expect(catalog[shadowsIndex + 1]?.id).toBe(calculatorShadows.id);
  });

  it("muestra la imagen de fijadores del catálogo", () => {
    expect(byId("fijadores").images).toHaveLength(1);
    expect(byId("fijadores").variants).toEqual(["100 ml", "50 ml"]);
  });

  it("permite elegir el color del jabón en pétalos", () => {
    expect(byId("jabon-petalos").variants).toEqual([
      "Rosa",
      "Verde",
      "Blanco",
      "Azul",
      "Lila",
      "Amarillo",
    ]);
  });

  it("muestra las presentaciones disponibles de los glosses", () => {
    expect(byId("gloss").name).toBe("Glosses");
    expect(byId("gloss").variants).toEqual([
      "Paleta con brillos",
      "Fresa con pH",
      "Brillos con llavero",
    ]);
  });

  it("marca Sandía agotado y deja Uva disponible en el sérum Trendy", () => {
    const serum = byId("serum-gloss-trendy");
    expect(serum.variants).toEqual(["Sandía", "Uva"]);
    expect(isVariantAvailable(serum, "Sandía")).toBe(false);
    expect(isVariantAvailable(serum, "Uva")).toBe(true);
    expect(serum.description).toContain("Sandía está agotado");
  });

  it("muestra la opción 2 del kit de labial mágico como agotada", () => {
    const kit = byId("kit-labial-magico");
    expect(kit.variants).toEqual(["Opción 1", "Opción 2"]);
    expect(isVariantAvailable(kit, "Opción 1")).toBe(true);
    expect(isVariantAvailable(kit, "Opción 2")).toBe(false);
  });

  it("identifica BIOAQUA en el removedor de maquillaje de arroz", () => {
    const remover = byId("removedor-maquillaje-arroz");
    expect(remover.name).toBe("Removedor de maquillaje con extracto de arroz Bioaqua");
    expect(remover.brand).toBe("BIOAQUA");
  });

  it("muestra las opciones actualizadas del gloss con llavero", () => {
    expect(byId("gloss-llavero").variants).toEqual(["Oso rosa", "Lila", "Fucsia"]);
  });

  it("muestra los tonos del gloss de uva con brillos", () => {
    expect(byId("gloss-brillos").variants).toEqual(["Uva", "Lila", "Rosa con brillos"]);
  });

  it("encuentra productos por nombre sin importar tildes", () => {
    const r = filterProducts(PRODUCTS, { ...base, q: "arabes" });
    expect(r.map((p) => p.id)).toContain("perfume-arabe");
  });

  it("filtra por categoría", () => {
    const r = filterProducts(PRODUCTS, { ...base, category: "fragancias" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => productBelongsToCategory(p, "fragancias"))).toBe(true);
    expect(r.map((product) => product.id)).not.toContain("polvo-hadas-hello-kitty");
    expect(r.map((product) => product.id)).not.toContain("polvo-hadas-bolita");
  });

  it("encuentra por nombre de categoría, incluyendo sus productos", () => {
    const makeupSearch = filterProducts(PRODUCTS, { ...base, q: "maquillaje" }).map(
      (product) => product.id,
    );
    const makeupCategory = filterProducts(PRODUCTS, { ...base, category: "maquillaje" }).map(
      (product) => product.id,
    );
    const fragranceSearch = filterProducts(PRODUCTS, { ...base, q: "fragancias" }).map(
      (product) => product.id,
    );
    const fragranceCategory = filterProducts(PRODUCTS, { ...base, category: "fragancias" }).map(
      (product) => product.id,
    );

    expect(makeupSearch).toEqual(expect.arrayContaining(makeupCategory));
    expect(fragranceSearch).toEqual(expect.arrayContaining(fragranceCategory));
  });

  it("mantiene juntos los glosses en el catálogo de maquillaje", () => {
    const makeup = filterProducts(PRODUCTS, { ...base, category: "maquillaje" });
    const positions = glossIds.map((id) => makeup.findIndex((product) => product.id === id));

    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(Math.max(...positions) - Math.min(...positions)).toBe(glossIds.length - 1);
  });

  it("prioriza al inicio del catálogo los destacados solicitados", () => {
    const catalog = filterProducts(PRODUCTS, base);
    const openingIds = catalog.slice(0, 7).map((product) => product.id);
    const isCatalogFeatured = (product: Product) =>
      product.featured && !glossIds.includes(product.id);
    const lastFeaturedIndex = catalog.reduce(
      (last, product, index) => (isCatalogFeatured(product) ? index : last),
      -1,
    );
    const firstUnfeaturedIndex = catalog.findIndex(
      (product) => !product.featured && !glossIds.includes(product.id),
    );
    const featuredIds = catalog
      .filter((product) => isCatalogFeatured(product))
      .map((product) => product.id);

    expect(lastFeaturedIndex).toBeGreaterThanOrEqual(0);
    expect(firstUnfeaturedIndex).toBeGreaterThan(lastFeaturedIndex);
    expect(featuredIds).toEqual(
      expect.arrayContaining([
        "truly-cuidado-intimo",
        "ventiladores-recargables",
        "mantequilla-chicas-superpoderosas",
        "mantequilla-victorias-secret",
        "mantequilla-yara",
        "mantequilla-yum-yum",
        "mantequilla-hombre",
        "mantequillas-arrurru",
        "perfume-capilar",
        "perfume-capilar-hair",
      ]),
    );
    expect(openingIds).toEqual([
      "truly-cuidado-intimo",
      "mantequilla-chicas-superpoderosas",
      "mantequilla-victorias-secret",
      "mantequilla-yara",
      "mantequilla-yum-yum",
      "mantequilla-hombre",
      "mantequillas-arrurru",
    ]);
  });

  it("muestra las dos referencias de perfumes capilares en Fragancias y Cuidado capilar", () => {
    const perfumes = [byId("perfume-capilar"), byId("perfume-capilar-hair")];
    const catalog = filterProducts(PRODUCTS, base);
    const hairCare = filterProducts(PRODUCTS, { ...base, category: "cuidado-capilar" });
    const fragrances = filterProducts(PRODUCTS, { ...base, category: "fragancias" });
    for (const perfume of perfumes) {
      expect(perfume.category).toBe("cuidado-capilar");
      expect(perfume.additionalCategories).toContain("fragancias");
      expect(perfume.featured).toBe(true);
      expect(catalog.map((product) => product.id)).toContain(perfume.id);
      expect(hairCare.map((product) => product.id)).toContain(perfume.id);
      expect(fragrances.map((product) => product.id)).toContain(perfume.id);
    }
    expect(perfumes[1]?.variants).toEqual([
      "Endless Starry Night",
      "Fancy Coconut",
      "Millions shinning",
      "Tender Seduction",
      "Love Illusion",
    ]);
  });

  it("muestra los Polvos de hadas en Maquillaje, no en Fragancias", () => {
    const makeup = filterProducts(PRODUCTS, { ...base, category: "maquillaje" });
    const fragrances = filterProducts(PRODUCTS, { ...base, category: "fragancias" });
    expect(makeup.map((product) => product.id)).toContain("polvo-hadas-hello-kitty");
    expect(makeup.map((product) => product.id)).toContain("polvo-hadas-bolita");
    expect(fragrances.map((product) => product.id)).not.toContain("polvo-hadas-hello-kitty");
    expect(fragrances.map((product) => product.id)).not.toContain("polvo-hadas-bolita");
  });

  it("muestra Mantequillas Arrurrú junto a las otras y en destacadas", () => {
    const catalog = filterProducts(PRODUCTS, base);
    const butters = catalog.filter((product) => product.category === "cuidado-corporal");
    const arrurruIndex = butters.findIndex((product) => product.id === "mantequillas-arrurru");
    const arrurru = byId("mantequillas-arrurru");
    expect(arrurru.variants).toEqual(["Azul", "Rosa"]);
    expect(arrurru.featured).toBe(true);
    expect(arrurru.images).toHaveLength(1);
    expect(butters[arrurruIndex - 1]?.id).toBe("mantequilla-hombre");
  });

  it("muestra las mantequillas tanto en Fragancias como en Cuidado corporal", () => {
    const butterIds = [
      "mantequilla-chicas-superpoderosas",
      "mantequilla-victorias-secret",
      "mantequilla-yara",
      "mantequilla-yum-yum",
      "mantequilla-hombre",
      "mantequillas-arrurru",
    ];
    const catalog = filterProducts(PRODUCTS, base);
    const fragrances = filterProducts(PRODUCTS, { ...base, category: "fragancias" });
    const bodyCare = filterProducts(PRODUCTS, { ...base, category: "cuidado-corporal" });

    for (const id of butterIds) {
      expect(fragrances.map((product) => product.id)).toContain(id);
      expect(bodyCare.map((product) => product.id)).toContain(id);
      expect(catalog.filter((product) => product.id === id)).toHaveLength(1);
    }
  });

  it("mantiene juntos el shampoo MATTIZZE y su dúo", () => {
    const catalog = filterProducts(PRODUCTS, base);
    const shampooIndex = catalog.findIndex((product) => product.id === "shampoo");

    expect(catalog[shampooIndex + 1]?.id).toBe("duo-shampoo-tratamiento-mattizze");
  });

  it("pone Truly entre los primeros productos y antes de los perfumes árabes", () => {
    const catalog = filterProducts(PRODUCTS, base);
    const trulyIndex = catalog.findIndex((product) => product.id === "truly-cuidado-intimo");
    const arabPerfumesIndex = catalog.findIndex((product) => product.id === "perfume-arabe");
    const firstFeaturedId = PRODUCTS.find((product) => product.featured)?.id;

    expect(trulyIndex).toBe(0);
    expect(arabPerfumesIndex).toBeGreaterThan(trulyIndex);
    expect(firstFeaturedId).toBe("truly-cuidado-intimo");
    expect(byId("truly-cuidado-intimo").featured).toBe(true);
  });

  it("incluye la pomada de cejas 3 en 1 en maquillaje", () => {
    const makeupIds = filterProducts(PRODUCTS, { ...base, category: "maquillaje" }).map(
      (product) => product.id,
    );
    expect(makeupIds).toContain("pomada-cejas-3-en-1");
    expect(byId("pomada-cejas-3-en-1").images).toHaveLength(1);
    expect(makeupIds).toContain("brochas-x3-borlitas");
    expect(byId("brochas-x3-borlitas").images).toHaveLength(1);
  });

  it("la página Hombre muestra productos para hombre y todos los unisex, y no productos solo de mujer", () => {
    const ids = productsForGender(PRODUCTS, "hombre").map((p) => p.id);
    expect(ids).toContain("mantequilla-hombre");
    expect(ids).toContain("perfume-arabe");
    expect(ids).toContain("perfume-mini-onlyou");
    expect(ids).toContain("aros-de-luz");
    expect(ids).not.toContain("gloss");
    expect(ids).not.toContain("serums");
    expect(ids).not.toContain("removedor-maquillaje-arroz");
    expect(ids).not.toContain("productos-colageno");
    expect(productsForGender(PRODUCTS, "hombre").every((p) => p.gender !== "mujer")).toBe(true);
  });

  it("en la página Hombre los productos solo de hombre salen primero", () => {
    const r = filterProducts(productsForGender(PRODUCTS, "hombre"), base, "hombre");
    expect(r[0]?.id).toBe("mantequilla-hombre");
  });

  it("la página Mujer no muestra productos solo de hombre", () => {
    expect(productsForGender(PRODUCTS, "mujer").map((p) => p.id)).not.toContain(
      "mantequilla-hombre",
    );
    expect(productsForGender(PRODUCTS, "mujer").map((p) => p.id)).toContain("productos-colageno");
  });
});

describe("Estados de inventario", () => {
  it("solo los productos disponibles se pueden agregar al carrito", () => {
    const p = byId("gloss");
    expect(canAddToCart({ ...p, availability: "disponible" })).toBe(true);
    expect(canAddToCart({ ...p, availability: "agotado" })).toBe(false);
    expect(canAddToCart({ ...p, availability: "vuelve-pronto" })).toBe(false);
  });

  it("marca Aceite de Óleo como agotado y bloquea agregarlo al carrito", () => {
    const oil = byId("oleo-capilar-romero");
    expect(oil.availability).toBe("agotado");
    expect(canAddToCart(oil)).toBe(false);
  });

  it("deja Retinol disponible y marca Rosas agotado en el colágeno Bioaqua", () => {
    const collagen = byId("colageno-ojeras-bioqua-80");
    expect(collagen.variants).toEqual(["Rosas", "Retinol"]);
    expect(isVariantAvailable(collagen, "Rosas")).toBe(false);
    expect(isVariantAvailable(collagen, "Retinol")).toBe(true);
    expect(collagen.description).toContain("Rosas está agotada");
  });

  it("deja agotada la opción 2 de los perfumes árabes", () => {
    const arabPerfumes = byId("perfume-arabe");
    expect(arabPerfumes.variantLabel).toBe("Opción");
    expect(arabPerfumes.variants).toEqual(["Opción 1", "Opción 2"]);
    expect(isVariantAvailable(arabPerfumes, "Opción 1")).toBe(true);
    expect(isVariantAvailable(arabPerfumes, "Opción 2")).toBe(false);
  });

  it("los accesorios no piden aroma ni presentación", () => {
    expect(byId("aros-de-luz").variantLabel).toBeUndefined();
  });

  it("agrupa los aromas del catálogo y solo acepta opciones incluidas", () => {
    const p = byId("perfume-capilar");
    expect(p.category).toBe("cuidado-capilar");
    expect(p.variants).toHaveLength(10);
    expect(hasFixedVariants(p)).toBe(true);
    expect(isValidVariant(p, "Coco amor")).toBe(true);
    expect(isValidVariant(p, "")).toBe(false);
    expect(isValidVariant(p, "Aroma inventado")).toBe(false);
  });

  it("ubica Truly en cuidado corporal con sus aromas e imágenes", () => {
    const p = byId("truly-cuidado-intimo");
    expect(p.category).toBe("cuidado-corporal");
    expect(p.variants).toHaveLength(9);
    expect(p.images).toHaveLength(2);
    expect(p.featured).toBe(true);
    expect(isValidVariant(p, "Coco miel")).toBe(true);
  });

  it("agrupa los aromas confirmados de mantequillas y asocia sus fotos", () => {
    const superpower = byId("mantequilla-chicas-superpoderosas");
    const victoria = byId("mantequilla-victorias-secret");
    const men = byId("mantequilla-hombre");

    expect(superpower.variants).toHaveLength(11);
    expect(superpower.variants).toContain("Arrurrú azul");
    expect(superpower.variants).toContain("Arrurrú rosada");
    expect(superpower.featured).toBe(true);
    expect(superpower.description).toContain("Arrurrú azul y Arrurrú rosada");
    expect(superpower.images).toHaveLength(2);
    expect(victoria.variants).toHaveLength(11);
    expect(victoria.images).toHaveLength(1);
    expect(byId("mantequilla-yara").images).toHaveLength(1);
    expect(men.variants).toHaveLength(7);
    expect(men.images).toHaveLength(1);
  });

  it("mantiene separados los tres aceites capilares del catálogo", () => {
    const oils = [
      byId("oleo-capilar-romero"),
      byId("aceite-capilar-arroz"),
      byId("aceite-capilar-aguacate"),
    ];
    expect(new Set(oils.map((product) => product.id)).size).toBe(3);
    expect(oils.every((product) => product.category === "cuidado-capilar")).toBe(true);
    expect(oils.every((product) => product.images?.length === 1)).toBe(true);
  });

  it("permite elegir shampoo MATTIZZE de coco o cebolla", () => {
    expect(byId("shampoo").variants).toEqual(["Coco", "Cebolla"]);
    expect(byId("duo-shampoo-tratamiento-mattizze").description).toContain("cebolla");
  });

  it("permite elegir la fórmula de la crema facial Bioaqua", () => {
    expect(byId("crema-facial-bioaqua").variants).toEqual([
      "Vitamina C",
      "Rosas",
      "Arroz",
      "Centella",
    ]);
  });

  it("muestra fórmulas Bioaqua y agrupa los jabones en barra por opción", () => {
    const soaps = byId("jabones-faciales");
    const barSoap = byId("jabon-bioaqua-barra-aloe");
    const gels = byId("hidratantes");
    const soapIds = [
      "jabones-faciales",
      "jabon-bioaqua-barra-arroz",
      "jabon-bioaqua-barra-aloe",
      "jabon-bioaqua-bruma",
    ];
    const soapsByPresentation = soapIds.map(byId);
    expect(new Set(soapIds).size).toBe(soapIds.length);
    expect(soapsByPresentation.every((product) => product.images?.length === 1)).toBe(true);
    expect(soaps.name).toBe("Jabón facial Bioaqua");
    expect(soaps.variants).toEqual(["Retinol", "Vitamina C"]);
    expect(byId("jabon-bioaqua-barra-arroz").variants).toBeUndefined();
    expect(barSoap.variants).toEqual(["Lavanda", "Aloe vera", "Rosas"]);
    expect(isVariantAvailable(barSoap, "Rosas")).toBe(false);
    expect(isVariantAvailable(barSoap, "Lavanda")).toBe(true);
    expect(isVariantAvailable(barSoap, "Aloe vera")).toBe(true);
    expect(byId("jabon-bioaqua-bruma").variants).toEqual(["Vitamina C", "Arroz"]);
    expect(byId("colageno-ojeras-bioqua-80").variants).toEqual(["Rosas", "Retinol"]);
    expect(gels.variants).toEqual(["Gel de arroz", "Gel de aloe vera"]);
    expect(gels.images).toHaveLength(2);
    expect(variantSelectionPrompt("Fórmula")).toBe("Elige una fórmula");
  });

  it("incluye iluminadores en polvo y líquidos, ventiladores y colonias Arrurrú", () => {
    const powderHighlighters = byId("iluminadores");
    const compactHighlighters = byId("iluminadores-polvo-compactos");
    const highlighters = byId("iluminadores-liquidos");
    const fans = byId("ventiladores-recargables");
    const colognes = byId("colonia-arrurru");
    expect(powderHighlighters.variantLabel).toBe("Tono");
    expect(powderHighlighters.variants).toEqual(["Oro rosa", "Dorado", "Plateado"]);
    expect(isValidVariant(powderHighlighters, "Oro rosa")).toBe(true);
    expect(compactHighlighters.variants).toEqual(["Plateado", "4 tonos"]);
    expect(compactHighlighters.images).toHaveLength(1);
    const makeup = filterProducts(PRODUCTS, { ...base, category: "maquillaje" });
    const powderPosition = makeup.findIndex((product) => product.id === powderHighlighters.id);
    expect(makeup[powderPosition + 1]?.id).toBe(compactHighlighters.id);
    expect(highlighters.variants).toEqual(["Rosa oro", "Plateado", "Dorado"]);
    expect(highlighters.images).toHaveLength(1);
    expect(fans.variants).toEqual(["Zanahoria", "Piña"]);
    expect(fans.images).toHaveLength(1);
    expect(colognes.images).toHaveLength(1);
    expect(colognes.description).toContain("espesa y con muchos brillos");
    const glitterCologne = byId("colonia-arrurru-brillitos");
    expect(glitterCologne.variants).toEqual(["Azul", "Rosado"]);
    expect(isVariantAvailable(glitterCologne, "Rosado")).toBe(false);
    expect(isVariantAvailable(glitterCologne, "Azul")).toBe(true);
    expect(glitterCologne.description).toContain("250 ml");
    expect(glitterCologne.images).toHaveLength(1);
    expect(byId("splash-yala-llavero").name).toBe("Splash en llavero");
    expect(byId("splash-yala-llavero").variants).toEqual(["Candy", "Clásica", "Stitch"]);
  });

  it("mantiene separados los dos sets de brochas y pide seleccionar color", () => {
    const mermaid = byId("brochas");
    const regular = byId("brochas-x10-unidades");
    expect(mermaid.name).toBe("Brochas x10 Sirenita");
    expect(mermaid.variants).toEqual(["Rosado", "Fucsia", "Azul"]);
    expect(regular.name).toBe("Brochas Kabuki x10 unidades");
    expect(regular.variants).toEqual(["Vinotinto", "Azul claro", "Azul oscuro", "Negro", "Rosado"]);
    expect(mermaid.images).toHaveLength(1);
    expect(regular.images).toHaveLength(1);
    expect(variantSelectionPrompt("Color")).toBe("Elige un color");
  });

  it("mantiene identificadores únicos en todas las fichas del catálogo", () => {
    expect(new Set(PRODUCTS.map((product) => product.id)).size).toBe(PRODUCTS.length);
  });
});
