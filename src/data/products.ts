import { MEN_IMAGE, type CategoryId, getCategory } from "./categories";
import superpowerHairPerfumes from "@/assets/perfumes-capilares-chicas-superpoderosas.webp";
import glitterHairPerfumes from "@/assets/perfumes-capilares-brillitos.webp";
import trulyIntimate from "@/assets/truly-cuidado-intimo.webp";
import trulyNewScents from "@/assets/truly-nuevos-aromas.webp";
import superpowerButtersOne from "@/assets/mantequillas-chicas-superpoderosas-1.webp";
import superpowerButtersTwo from "@/assets/mantequillas-chicas-superpoderosas-2.webp";
import victoriaButters from "@/assets/mantequillas-victorias-secret.webp";
import yaraButter from "@/assets/mantequilla-yara.webp";
import menButters from "@/assets/mantequillas-hombre.webp";
import arrurruButters from "@/assets/mantequillas-arrurru.webp";
import rosemaryOil from "@/assets/oleo-capilar-romero.webp";
import bioaquaRiceOil from "@/assets/aceite-capilar-bioaqua-arroz.webp";
import avocadoOil from "@/assets/aceite-capilar-aguacate.webp";
import bioaquaRiceGel from "@/assets/gel-bioaqua-arroz.webp";
import bioaquaAloeGel from "@/assets/gel-bioaqua-aloe-vera.webp";
import mermaidBrushes from "@/assets/brochas-x10-sirenita.webp";
import brushSets from "@/assets/brochas-x10-unidades.webp";
import butterYumYum from "@/assets/mantequilla-yum-yum-catalogo.webp";
import splashArab from "@/assets/splash-arabe.webp";
import onlyouMiniPerfumes from "@/assets/perfumes-mini-onlyou.webp";
import arrurruCologne from "@/assets/colonia-arrurru-250ml.webp";
import arrurruGlitterCologne from "@/assets/colonia-arrurru-brillitos.webp";
import rechargeableFan from "@/assets/ventilador-recargable.webp";
import helloKittyFairyPowder from "@/assets/polvo-hadas-hello-kitty.webp";
import ballFairyPowder from "@/assets/polvo-hadas-bolita.webp";
import wallets from "@/assets/monederos.webp";
import mattizzeShampoo from "@/assets/shampoo-mattizze.webp";
import mattizzeDuo from "@/assets/duo-shampoo-tratamiento-mattizze.webp";
import magicLipKit from "@/assets/kit-labial-magico-gloss.webp";
import powderBlush from "@/assets/rubor-polvo.webp";
import helloKittyBlush from "@/assets/rubor-hello-kitty.webp";
import superStayConcealers from "@/assets/correctores-super-stay.webp";
import eyeshadows from "@/assets/sombras.webp";
import calculatorEyeshadows from "@/assets/sombras-calculadora.webp";
import powderHighlighters from "@/assets/iluminadores-polvo.webp";
import powderHighlighterPalette from "@/assets/iluminadores-polvo-compactos.webp";
import liquidHighlighter from "@/assets/iluminador-liquido.webp";
import grapeGlitterGloss from "@/assets/gloss-uva-brillos.webp";
import lipHydrator from "@/assets/hidratante-labios.webp";
import trendySerumGloss from "@/assets/serum-gloss-trendy.webp";
import keychainSunscreen from "@/assets/protector-solar-llavero.webp";
import karitePrimer from "@/assets/primer-karite.webp";
import genericPrimer from "@/assets/primer.webp";
import kissBeautyPrimer from "@/assets/primer-kiss-beauty-10ml.webp";
import fixingSprays from "@/assets/fijadores-catalogo.webp";
import primerFixerSet from "@/assets/duo-primer-fijador.webp";
import yalaKeychainSplash from "@/assets/splash-yala-llavero.webp";
import assortedSplash from "@/assets/splash-surtidos.webp";
import yaraSplash from "@/assets/splash-yara.webp";
import arabicPerfumesPhoto from "@/assets/perfumes-arabes-catalogo.webp";
import eyebrowPomadeKit from "@/assets/pomada-cejas-3-en-1.webp";
import miniSunscreen from "@/assets/protector-solar-mini.webp";
import bioaquaRiceSunscreen from "@/assets/protector-solar-bioaqua-arroz.webp";
import helloKittySunscreen from "@/assets/protector-solar-hello-kitty.webp";
import miniWetWipes from "@/assets/panitos-humedos-mini-8.webp";
import threeBrushesAndPuffs from "@/assets/brochas-x3-borlitas.webp";
import earMirror from "@/assets/espejo-orejitas-catalogo.webp";
import petalSoap from "@/assets/jabon-petalos.webp";
import hydratingCottonPads from "@/assets/pomos-hidratantes.webp";
import riceMakeupRemover from "@/assets/removedor-maquillaje-arroz.webp";
import loosePowder from "@/assets/polvos-sueltos.webp";
import skincareHeadband from "@/assets/balaca-skincare.webp";
import iceMold from "@/assets/molde-hielo-facial.webp";
import keychainGloss from "@/assets/gloss-llavero-perlas.webp";
import lipVolumizers from "@/assets/voluminizadores.webp";
import keychainTintGloss from "@/assets/gloss-llavero-con-tinta.webp";
import lipTints from "@/assets/tintas-labiales.webp";
import glossOptionsPhoto from "@/assets/glosses-opciones.webp";
import kevinCocoLiquidLipsticks from "@/assets/labiales-liquidos-kevin-coco.webp";
import riceExfoliant from "@/assets/exfoliante-arroz.webp";
import trulyBarbieCollagen from "@/assets/colageno-barbie-truly.webp";
import trulyBarbieKit from "@/assets/kit-truly-barbie.webp";
import bioaquaCollagenKit from "@/assets/kit-colageno-labios-ojeras.webp";
import bioaquaFaceSoap from "@/assets/jabon-facial-bioaqua.webp";
import bioaquaFaceCream from "@/assets/crema-facial-bioaqua.webp";
import bioaquaUnderEyeCollagen from "@/assets/colageno-ojeras-80.webp";
import bioaquaFaceMist from "@/assets/jabon-bruma-bioaqua.webp";
import bioaquaRiceBarSoap from "@/assets/jabon-barra-arroz.webp";
import bioaquaBarSoaps from "@/assets/jabones-barras-bioaqua.webp";
import faceMasks from "@/assets/mascarillas-faciales.webp";
import kevinCocoBarLipstick from "@/assets/labial-barra-kevin-coco.webp";
import koreanLipstick from "@/assets/labial-coreano.webp";
import ringLight from "@/assets/aro-luz-led.webp";

/**
 * CATÁLOGO DE FREYA BEAUTY
 * ------------------------------------------------------------------
 * Para actualizar un producto edita solo su línea:
 *  - price: número en pesos (ej. 25000) o null → no se muestra precio hasta confirmarlo.
 *  - availability: "disponible" (se puede agregar al carrito) | "agotado" | "vuelve-pronto".
 *  - variantLabel: solo en productos que se eligen por aroma, tono, presentación, fórmula, color u opción.
 *  - variants: lista de aromas o presentaciones confirmadas (ej. ["Coco", "Vainilla"]).
 *  - images: fotos reales del producto. Si está vacío se usa la imagen de referencia de la categoría.
 *  - featured: aparece en Destacados y se prioriza al inicio del catálogo.
 *  - isNew / promo: activan las secciones Novedades y Promociones.
 * No agregues precios, aromas ni marcas que no estén confirmados en el catálogo.
 */

export type Gender = "mujer" | "hombre" | "unisex";
export type Availability = "disponible" | "agotado" | "vuelve-pronto";

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  additionalCategories?: CategoryId[] | undefined;
  line: string;
  brand?: string | undefined;
  description: string;
  gender: Gender;
  price: number | null;
  /** Precio anterior cuando el producto está en promoción (se muestra tachado). */
  originalPrice?: number | null | undefined;
  availability: Availability;
  variants?: string[] | undefined;
  unavailableVariants?: string[] | undefined;
  variantLabel?: "Aroma" | "Presentación" | "Tono" | "Fórmula" | "Color" | "Opción" | undefined;
  images?: string[] | undefined;
  featured?: boolean | undefined;
  isNew?: boolean | undefined;
  promo?: string | undefined;
  /** Posición personalizada por sección (clave: id de categoría, 'hombre', 'mujer' o 'all'). */
  sectionOrders?: Record<string, number> | undefined;
}

type Seed = Omit<Product, "price" | "availability"> &
  Partial<Pick<Product, "price" | "availability">>;

const seeds: Seed[] = [
  // 1. Cuidado corporal
  {
    id: "truly-cuidado-intimo",
    name: "Truly de 50 ml",
    line: "Cuidado íntimo externo",
    category: "cuidado-corporal",
    brand: "Truly",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: [
      "Chicle",
      "Vainilla",
      "Uva",
      "Arrurrú",
      "Sandía",
      "Fresa",
      "Coco",
      "Masmelo",
      "Coco miel",
    ],
    description:
      "Para el cuidado externo de la piel de la zona V, axilas, entrepierna, codos y rodillas. Elige un aroma y sigue las instrucciones del empaque.",
    images: [trulyIntimate, trulyNewScents],
    featured: true,
  },
  {
    id: "mantequilla-chicas-superpoderosas",
    name: "Mantequillas Las Chicas Superpoderosas",
    line: "Mantequillas corporales",
    category: "cuidado-corporal",
    additionalCategories: ["fragancias"],
    brand: "Las Chicas Superpoderosas",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: [
      "Coco amor",
      "Capuchino",
      "Sandía",
      "More sexy",
      "Arrurrú azul",
      "Arrurrú rosada",
      "Maracuyá",
      "Agua marina",
      "Masmelo",
      "Bom bom",
      "Mango biche",
    ],
    description:
      "Mantequillas corporales de Las Chicas Superpoderosas, con aromas Arrurrú azul y Arrurrú rosada. Elige un aroma y consulta su disponibilidad.",
    images: [superpowerButtersOne, superpowerButtersTwo],
    featured: true,
  },
  {
    id: "mantequilla-victorias-secret",
    name: "Mantequillas Victoria's Secret",
    line: "Mantequillas corporales",
    category: "cuidado-corporal",
    additionalCategories: ["fragancias"],
    brand: "Victoria's Secret",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: [
      "Vainilla",
      "Sandía",
      "Chiffon",
      "Total Attraction",
      "Juiced Berry",
      "Aqua Kiss",
      "Mango Temptation",
      "Pure Seduction",
      "Bombshell",
      "Love Spell",
      "Coconut",
    ],
    description:
      "Mantequillas corporales de Victoria's Secret. Elige un aroma y consulta su disponibilidad.",
    images: [victoriaButters],
    featured: true,
  },
  {
    id: "mantequilla-yara",
    name: "Mantequillas Yara",
    line: "Mantequillas corporales",
    category: "cuidado-corporal",
    additionalCategories: ["fragancias"],
    brand: "Yara",
    gender: "mujer",
    variantLabel: "Aroma",
    description: "Mantequillas corporales de la línea Yara.",
    images: [yaraButter],
    featured: true,
  },
  {
    id: "mantequilla-yum-yum",
    name: "Mantequillas Yum Yum",
    line: "Mantequillas corporales",
    category: "cuidado-corporal",
    additionalCategories: ["fragancias"],
    brand: "Yum Yum",
    gender: "mujer",
    description: "Mantequillas corporales de la línea Yum Yum.",
    images: [butterYumYum],
    featured: true,
  },
  {
    id: "mantequilla-hombre",
    name: "Mantequillas para hombre",
    line: "Mantequillas corporales",
    category: "cuidado-corporal",
    additionalCategories: ["fragancias"],
    gender: "hombre",
    variantLabel: "Aroma",
    variants: [
      "212",
      "212 VIP Men",
      "Asad",
      "Armaf Club de Nuit",
      "Khamrah",
      "Emeer",
      "Club de Nuit Intense",
    ],
    description:
      "Mantequillas corporales para hombre. Los aromas pueden variar según disponibilidad.",
    images: [menButters],
    featured: true,
  },
  {
    id: "mantequillas-arrurru",
    name: "Mantequillas Arrurrú",
    line: "Mantequillas corporales",
    category: "cuidado-corporal",
    additionalCategories: ["fragancias"],
    brand: "Arrurrú",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Azul", "Rosa"],
    description: "Mantequillas corporales Arrurrú en color azul o rosa.",
    images: [arrurruButters],
    featured: true,
  },
  // 2. Fragancias
  {
    id: "perfume-capilar",
    name: "Perfumes capilares Las Chicas Superpoderosas",
    line: "Perfume capilar y corporal con brillitos",
    category: "cuidado-capilar",
    brand: "Las Chicas Superpoderosas",
    gender: "mujer",
    additionalCategories: ["fragancias"],
    variantLabel: "Aroma",
    variants: [
      "Coco amor",
      "Capuchino",
      "Sandía",
      "More sexy",
      "Arrurrú",
      "Maracuyá",
      "Agua marina",
      "Masmelo",
      "Bom bom",
      "Mango biche",
    ],
    description:
      "Perfumes capilares y corporales con brillitos. Elige tu aroma favorito y consulta su disponibilidad.",
    images: [superpowerHairPerfumes],
    featured: true,
  },
  {
    id: "perfume-arabe",
    name: "Perfumes árabes",
    line: "Perfumes",
    category: "fragancias",
    gender: "unisex",
    variantLabel: "Opción",
    variants: ["Opción 1", "Opción 2"],
    unavailableVariants: ["Opción 2"],
    description:
      "Perfumes árabes para hombre y mujer. La opción 2 está agotada; consulta disponibilidad de la opción 1.",
    images: [arabicPerfumesPhoto],
    featured: true,
  },
  {
    id: "perfume-mini-onlyou",
    name: "Perfumes mini de hombre ONLYOU",
    line: "Perfumes para hombre",
    category: "fragancias",
    brand: "ONLYOU",
    gender: "hombre",
    variantLabel: "Aroma",
    variants: ["ONLYOU N.º 807", "ONLYOU N.º 313", "ONLYOU N.º 314", "ONLYOU N.º 878"],
    description: "Perfumes ONLYOU en tamaño mini para hombre. Consulta los aromas disponibles.",
    images: [onlyouMiniPerfumes],
  },
  {
    id: "splash-acrilico",
    name: "Splash acrílico para hombre",
    line: "Splash",
    category: "fragancias",
    gender: "hombre",
    description: "Splash corporal para hombre en envase acrílico.",
    images: [splashArab],
  },
  {
    id: "colonia-arrurru",
    name: "Colonias Arrurrú",
    line: "Colonias",
    category: "fragancias",
    brand: "Arrurrú",
    gender: "unisex",
    variantLabel: "Color",
    variants: ["Rosado", "Azul"],
    description: "Colonia Arrurrú espesa y con muchos brillos, en presentación de 250 ml.",
    images: [arrurruCologne],
  },
  {
    id: "colonia-arrurru-brillitos",
    name: "Colonia Arrurrú con brillitos",
    line: "Colonias",
    category: "fragancias",
    brand: "Arrurrú",
    gender: "unisex",
    variantLabel: "Color",
    variants: ["Azul", "Rosado"],
    unavailableVariants: ["Rosado"],
    description:
      "Colonia Arrurrú con brillitos en presentación de 250 ml. El color rosado está agotado.",
    images: [arrurruGlitterCologne],
  },
  {
    id: "splash-yala-llavero",
    name: "Splash en llavero",
    line: "Splash",
    category: "fragancias",
    brand: "Yala",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: ["Candy", "Clásica", "Stitch"],
    description: "Splash Yala en presentación de llavero.",
    images: [yalaKeychainSplash],
  },
  {
    id: "splash-surtidos",
    name: "Splash Yum Yum",
    line: "Splash",
    category: "fragancias",
    brand: "Armaf",
    gender: "mujer",
    description: "Splash corporal Armaf Yum Yum de 250 ml.",
    images: [assortedSplash],
  },
  {
    id: "splash-yara",
    name: "Splash Yara",
    line: "Splash",
    category: "fragancias",
    brand: "Yara",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: ["Candy", "Clásica"],
    description: "Splash Yara disponible en las presentaciones Candy y Clásica.",
    images: [yaraSplash],
  },
  // 3. Maquillaje
  {
    id: "polvo-hadas-hello-kitty",
    name: "Polvo de hadas en perfume Hello Kitty",
    line: "Maquillaje con brillitos",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Oro rosa", "Dorado", "Plateado"],
    unavailableVariants: ["Oro rosa"],
    description:
      "Polvo de hadas de Hello Kitty. Oro rosa está agotado; dorado y plateado disponibles.",
    images: [helloKittyFairyPowder],
  },
  {
    id: "polvo-hadas-bolita",
    name: "Polvo de hadas en perfume de bolita",
    line: "Maquillaje con brillitos",
    category: "maquillaje",
    gender: "mujer",
    description: "Polvo de hadas en envase de bolita.",
    images: [ballFairyPowder],
  },
  {
    id: "gloss",
    name: "Glosses",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Presentación",
    variants: ["Paleta con brillos", "Fresa con pH", "Brillos con llavero"],
    description: "Elige entre paleta con brillos, fresa con pH o brillos con llavero.",
    images: [glossOptionsPhoto],
    featured: true,
  },
  {
    id: "labiales",
    name: "Labiales líquidos Kevin y Coco",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    description: "Labiales líquidos Kevin y Coco; se venden desde una unidad.",
    images: [kevinCocoLiquidLipsticks],
  },
  {
    id: "tintas",
    name: "Tintas",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    description: "Tintas para labios y mejillas.",
    images: [lipTints],
  },
  {
    id: "rubores",
    name: "Rubor en polvo",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    description: "Rubor facial en polvo.",
    images: [powderBlush],
  },
  {
    id: "rubor-hello-kitty",
    name: "Rubor Hello Kitty",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    variants: ["Claro"],
    description: "Rubor de Hello Kitty en tono claro.",
    images: [helloKittyBlush],
  },
  {
    id: "sombras",
    name: "Sombras de 40 tonos",
    line: "Ojos",
    category: "maquillaje",
    gender: "mujer",
    description: "Paleta de sombras de 40 tonos.",
    images: [eyeshadows],
  },
  {
    id: "sombras-calculadora",
    name: "Sombras de calculadora",
    line: "Ojos",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    variants: ["Rosa", "Tierra"],
    description: "Paleta de sombras con empaque de calculadora, en tonos rosa y tierra.",
    images: [calculatorEyeshadows],
  },
  {
    id: "iluminadores",
    name: "Iluminadores en polvo",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    variants: ["Oro rosa", "Dorado", "Plateado"],
    description: "Iluminadores faciales en polvo. Elige el tono que prefieres.",
    images: [powderHighlighters],
  },
  {
    id: "iluminadores-polvo-compactos",
    name: "Iluminadores en polvo compactos",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Presentación",
    variants: ["Plateado", "4 tonos"],
    description: "Iluminadores compactos en presentación plateada o paleta de 4 tonos.",
    images: [powderHighlighterPalette],
  },
  {
    id: "iluminadores-liquidos",
    name: "Iluminadores líquidos",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    variants: ["Rosa oro", "Plateado", "Dorado"],
    description: "Iluminadores faciales líquidos. Elige el tono que prefieres.",
    images: [liquidHighlighter],
  },
  {
    id: "correctores",
    name: "Correctores Super Stay",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Tono",
    description: "Correctores Super Stay en diferentes tonos.",
    images: [superStayConcealers],
  },
  {
    id: "primer",
    name: "Primer",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    description: "Primer para preparar la piel antes del maquillaje.",
    images: [genericPrimer],
  },
  {
    id: "primer-kiss-beauty-10ml",
    name: "Primer Kiss Beauty 10 ml",
    line: "Rostro",
    category: "maquillaje",
    brand: "Kiss Beauty",
    gender: "mujer",
    description: "Primer hidratante de frutas Kiss Beauty, 10 ml.",
    images: [kissBeautyPrimer],
  },
  {
    id: "fijadores",
    name: "Fijadores",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Presentación",
    variants: ["100 ml", "50 ml"],
    description: "Fijadores para que tu maquillaje dure más. Presentaciones de 100 ml y 50 ml.",
    images: [fixingSprays],
  },
  {
    id: "brochas",
    name: "Brochas x10 Sirenita",
    line: "Herramientas de maquillaje",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Rosado", "Fucsia", "Azul"],
    description: "Set de 10 brochas con diseño Sirenita. Elige el color que prefieres.",
    images: [mermaidBrushes],
  },
  {
    id: "brochas-x10-unidades",
    name: "Brochas Kabuki x10 unidades",
    line: "Herramientas de maquillaje",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Vinotinto", "Azul claro", "Azul oscuro", "Negro", "Rosado"],
    description: "Set de 10 brochas. Elige el color que prefieres.",
    images: [brushSets],
  },
  {
    id: "kit-labial-magico",
    name: "Kit de labial mágico y gloss",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Opción",
    variants: ["Opción 1", "Opción 2"],
    unavailableVariants: ["Opción 2"],
    description: "Kit de labial mágico y gloss. La opción 2 está agotada.",
    images: [magicLipKit],
  },
  {
    id: "hidratante-labios",
    name: "Hidratante de labios",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    description: "Producto hidratante para los labios.",
    images: [lipHydrator],
  },
  {
    id: "serum-gloss-trendy",
    name: "Sérum + gloss Trendy",
    line: "Labios",
    category: "maquillaje",
    brand: "Trendy",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: ["Sandía", "Uva"],
    unavailableVariants: ["Sandía"],
    description: "Set de sérum y gloss Trendy en aromas Sandía y Uva. Sandía está agotado.",
    images: [trendySerumGloss],
  },
  {
    id: "primer-karite",
    name: "Primer Karité",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Aroma",
    variants: ["Pastel", "Fresa"],
    description: "Primer Karité disponible en aromas pastel y fresa.",
    images: [karitePrimer],
  },
  {
    id: "duo-primer-fijador",
    name: "Dúo de primer + fijador",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    description: "Set de primer y fijador con ácido hialurónico.",
    images: [primerFixerSet],
  },
  {
    id: "pomada-cejas-3-en-1",
    name: "Pomada, sombra y brocha para cejas: 3 en 1",
    line: "Cejas",
    category: "maquillaje",
    gender: "mujer",
    description: "Producto 3 en 1 para cejas: pomada, sombra y brocha.",
    images: [eyebrowPomadeKit],
  },
  {
    id: "gloss-brillos",
    name: "Gloss de uva con brillos",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Uva", "Lila", "Rosa con brillos"],
    description: "Gloss con aplicador de uvas, disponible en uva, lila y rosa con brillos.",
    images: [grapeGlitterGloss],
  },
  {
    id: "voluminizadores",
    name: "Voluminizadores de labios",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    description: "Productos voluminizadores para los labios.",
    images: [lipVolumizers],
  },
  {
    id: "gloss-tinta",
    name: "Gloss de llavero con tinta",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    description: "Gloss labial con tinta y accesorio de llavero.",
    images: [keychainTintGloss],
  },
  {
    id: "gloss-llavero",
    name: "Gloss con llavero",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Oso rosa", "Lila", "Fucsia"],
    description: "Gloss labial en presentación de llavero. Disponible en Oso rosa, lila y fucsia.",
    images: [keychainGloss],
  },
  {
    id: "labial-barra-kevin-coco",
    name: "Labial en barra Kevin y Coco",
    line: "Labios",
    category: "maquillaje",
    brand: "Kevin y Coco",
    gender: "mujer",
    description: "Labial en barra de Kevin y Coco.",
    images: [kevinCocoBarLipstick],
  },
  {
    id: "labial-coreano",
    name: "Labial coreano",
    line: "Labios",
    category: "maquillaje",
    gender: "mujer",
    description: "Labial coreano.",
    images: [koreanLipstick],
  },
  {
    id: "polvos-sueltos",
    name: "Polvos sueltos",
    line: "Rostro",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Presentación",
    variants: ["Nude Rosa", "Mocmalluere Banana"],
    description: "Polvos sueltos en presentación Nude Rosa o Mocmalluere Banana.",
    images: [loosePowder],
  },
  {
    id: "brochas-x3-borlitas",
    name: "Brochas x3 y borlitas",
    line: "Herramientas de maquillaje",
    category: "maquillaje",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Fucsia", "Rosa", "Lila"],
    description: "Set de tres brochas y borlitas.",
    images: [threeBrushesAndPuffs],
  },
  // 4. Cuidado facial
  {
    id: "protector-solar",
    name: "Protector solar Bioaqua de arroz",
    line: "Protección",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    description: "Protector solar Bioaqua de arroz.",
    images: [bioaquaRiceSunscreen],
  },
  {
    id: "protector-solar-hello-kitty",
    name: "Protector solar Hello Kitty",
    line: "Protección",
    category: "cuidado-facial",
    gender: "mujer",
    description: "Protector solar de Hello Kitty.",
    images: [helloKittySunscreen],
  },
  {
    id: "protector-solar-mini",
    name: "Protector solar mini",
    line: "Protección",
    category: "cuidado-facial",
    gender: "unisex",
    description: "Protector solar en presentación mini.",
    images: [miniSunscreen],
  },
  {
    id: "protector-solar-llavero",
    name: "Protector solar de llavero",
    line: "Protección",
    category: "cuidado-facial",
    gender: "unisex",
    description: "Protector solar en presentación de llavero.",
    images: [keychainSunscreen],
  },
  {
    id: "mascarillas",
    name: "Mascarillas",
    line: "Tratamiento",
    category: "cuidado-facial",
    gender: "unisex",
    variantLabel: "Presentación",
    description: "Mascarillas faciales.",
    images: [faceMasks],
  },
  {
    id: "jabones-faciales",
    name: "Jabón facial Bioaqua",
    line: "Limpieza",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    variantLabel: "Fórmula",
    variants: ["Retinol", "Vitamina C"],
    description: "Jabón facial Bioaqua disponible en fórmulas Retinol y Vitamina C.",
    images: [bioaquaFaceSoap],
  },
  {
    id: "jabon-bioaqua-barra-arroz",
    name: "Jabón facial Bioaqua en barra de arroz",
    line: "Limpieza facial",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    description: "Jabón facial Bioaqua en barra de arroz.",
    images: [bioaquaRiceBarSoap],
  },
  {
    id: "jabon-bioaqua-barra-aloe",
    name: "Jabón facial Bioaqua en barra",
    line: "Limpieza facial",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    variantLabel: "Fórmula",
    variants: ["Lavanda", "Aloe vera", "Rosas"],
    unavailableVariants: ["Rosas"],
    description:
      "Jabón facial Bioaqua en barra. Rosas está agotado; Lavanda y Aloe vera están disponibles.",
    images: [bioaquaBarSoaps],
  },
  {
    id: "jabon-bioaqua-bruma",
    name: "Jabón en bruma Bioaqua",
    line: "Limpieza facial",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    variantLabel: "Fórmula",
    variants: ["Vitamina C", "Arroz"],
    description: "Jabón facial en bruma. Elige la fórmula de vitamina C o arroz.",
    images: [bioaquaFaceMist],
  },
  {
    id: "exfoliantes",
    name: "Exfoliante de arroz de Bioaqua",
    line: "Limpieza",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    description: "Exfoliante de arroz Bioaqua para rostro y cuerpo.",
    images: [riceExfoliant],
  },
  {
    id: "productos-colageno",
    name: "Colágeno de Barbie de Truly",
    line: "Skincare",
    category: "cuidado-facial",
    gender: "mujer",
    brand: "Truly",
    description: "Colágeno de Barbie de Truly.",
    images: [trulyBarbieCollagen],
  },
  {
    id: "kit-truly-barbie",
    name: "Kit Truly Barbie",
    line: "Cuidado corporal",
    category: "cuidado-corporal",
    gender: "mujer",
    brand: "Truly",
    description:
      "Set Truly Barbie con splash shimmer corporal, sérum para la zona V, aceite aclarante comestible, colágeno corporal y mantequilla corporal con brillos.",
    images: [trulyBarbieKit],
  },
  {
    id: "hidratantes",
    name: "Geles hidratantes Bioaqua",
    line: "Hidratación",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    variantLabel: "Fórmula",
    variants: ["Gel de arroz", "Gel de aloe vera"],
    description: "Geles hidratantes Bioaqua de arroz y aloe vera.",
    images: [bioaquaRiceGel, bioaquaAloeGel],
  },
  {
    id: "crema-facial-bioaqua",
    name: "Crema facial Bioaqua",
    line: "Hidratación",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    variantLabel: "Fórmula",
    variants: ["Vitamina C", "Rosas", "Arroz", "Centella"],
    description: "Crema facial Bioaqua. Elige la fórmula que prefieres.",
    images: [bioaquaFaceCream],
  },
  {
    id: "kit-colageno-labios-ojeras",
    name: "Kit de colágeno para labios y ojeras Bioaqua",
    line: "Tratamiento",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    description: "Kit de colágeno para labios y ojeras de Bioaqua.",
    images: [bioaquaCollagenKit],
  },
  {
    id: "colageno-ojeras-bioqua-80",
    name: "Colágeno de ojeras Bioaqua x80",
    line: "Tratamiento",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    variantLabel: "Fórmula",
    variants: ["Rosas", "Retinol"],
    unavailableVariants: ["Rosas"],
    description:
      "Parches para el contorno de ojos Bioaqua, 80 unidades. Solo queda disponible la fórmula Retinol; Rosas está agotada.",
    images: [bioaquaUnderEyeCollagen],
  },
  {
    id: "jabon-petalos",
    name: "Jabón en pétalos",
    line: "Limpieza",
    category: "cuidado-facial",
    gender: "unisex",
    variantLabel: "Color",
    variants: ["Rosa", "Verde", "Blanco", "Azul", "Lila", "Amarillo"],
    description: "Jabón en presentación de pétalos.",
    images: [petalSoap],
  },
  {
    id: "pomos-hidratantes",
    name: "Pomos de hidratación de Bioaqua",
    line: "Limpieza",
    category: "cuidado-facial",
    gender: "unisex",
    brand: "Bioaqua",
    description: "Discos faciales de algodón hidratantes.",
    images: [hydratingCottonPads],
  },
  {
    id: "removedor-maquillaje-arroz",
    name: "Removedor de maquillaje con extracto de arroz Bioaqua",
    line: "Limpieza",
    category: "cuidado-facial",
    brand: "BIOAQUA",
    gender: "mujer",
    description: "Removedor de maquillaje con extracto de arroz.",
    images: [riceMakeupRemover],
  },
  {
    id: "panitos-faciales",
    name: "Pañitos húmedos mini x8",
    line: "Limpieza",
    category: "cuidado-facial",
    gender: "unisex",
    variantLabel: "Opción",
    variants: ["Zorra", "Oso", "Delfín", "Conejo"],
    description: "Pañitos húmedos minis de 8 unidades.",
    images: [miniWetWipes],
  },
  {
    id: "molde-hielo-facial",
    name: "Molde de hielo facial",
    line: "Accesorios de skincare",
    category: "cuidado-facial",
    gender: "unisex",
    variantLabel: "Color",
    variants: ["Azul", "Verde"],
    description: "Molde reutilizable para preparar hielo facial.",
    images: [iceMold],
  },

  // 5. Cuidado capilar
  {
    id: "oleo-capilar-romero",
    name: "Aceite de Óleo",
    line: "Tratamiento capilar",
    category: "cuidado-capilar",
    gender: "unisex",
    description:
      "Aceite de óleo de romero para el cuero cabelludo. Sigue las instrucciones del empaque.",
    images: [rosemaryOil],
    availability: "agotado",
  },
  {
    id: "aceite-capilar-arroz",
    name: "Aceite capilar Bioaqua de arroz",
    line: "Tratamiento capilar",
    category: "cuidado-capilar",
    brand: "Bioaqua",
    gender: "unisex",
    description: "Aceite de arroz Bioaqua para las puntas del cabello.",
    images: [bioaquaRiceOil],
  },
  {
    id: "aceite-capilar-aguacate",
    name: "Aceite capilar de aguacate",
    line: "Tratamiento capilar",
    category: "cuidado-capilar",
    gender: "unisex",
    description: "Aceite de aguacate para las puntas del cabello.",
    images: [avocadoOil],
  },
  {
    id: "perfume-capilar-hair",
    name: "Perfumes capilares con brillitos",
    line: "Perfume capilar y corporal con brillitos",
    category: "cuidado-capilar",
    gender: "mujer",
    additionalCategories: ["fragancias"],
    variantLabel: "Aroma",
    variants: [
      "Endless Starry Night",
      "Fancy Coconut",
      "Millions shinning",
      "Tender Seduction",
      "Love Illusion",
    ],
    description:
      "Perfumes capilares y corporales con brillitos. Elige tu aroma favorito y consulta su disponibilidad.",
    images: [glitterHairPerfumes],
    featured: true,
  },
  {
    id: "shampoo",
    name: "Shampoo MATTIZZE",
    line: "Limpieza",
    category: "cuidado-capilar",
    brand: "MATTIZZE",
    gender: "unisex",
    variantLabel: "Fórmula",
    variants: ["Coco", "Cebolla"],
    description: "Shampoo MATTIZZE sin sal. Elige la fórmula de coco o cebolla.",
    images: [mattizzeShampoo],
  },
  {
    id: "duo-shampoo-tratamiento-mattizze",
    name: "Dúo de shampoo y tratamiento MATTIZZE",
    line: "Tratamiento",
    category: "cuidado-capilar",
    brand: "MATTIZZE",
    gender: "unisex",
    description: "Dúo de shampoo y tratamiento MATTIZZE de cebolla.",
    images: [mattizzeDuo],
  },
  // 6. Accesorios y otros
  {
    id: "monederos",
    name: "Monederos",
    line: "Accesorios",
    category: "accesorios",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Lila", "Azul"],
    unavailableVariants: ["Lila"],
    description: "Monederos para llevar lo esencial. Lila está agotado; azul está disponible.",
    images: [wallets],
  },
  {
    id: "espejos",
    name: "Espejo de orejitas",
    line: "Accesorios",
    category: "accesorios",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Rosa", "Blanco"],
    unavailableVariants: ["Rosa"],
    description: "Espejo compacto con orejitas. Rosa está agotado; blanco está disponible.",
    images: [earMirror],
  },
  {
    id: "balacas-skincare",
    name: "Balacas de skincare",
    line: "Accesorios",
    category: "accesorios",
    gender: "mujer",
    variantLabel: "Color",
    variants: ["Azul", "Gris", "Lila", "Rosa"],
    description: "Set de skincare con balaca y muñequeras absorbentes. Elige el color.",
    images: [skincareHeadband],
  },
  {
    id: "ventiladores-recargables",
    name: "Ventiladores recargables",
    line: "Accesorios",
    category: "accesorios",
    gender: "unisex",
    variantLabel: "Presentación",
    variants: ["Zanahoria", "Piña"],
    description: "Ventiladores recargables y portátiles. Elige el diseño.",
    images: [rechargeableFan],
    price: 18000,
    originalPrice: 21000,
    promo: "Promoción",
    featured: true,
  },
  {
    id: "aros-de-luz",
    name: "Aro de luz LED para selfies",
    line: "Accesorios",
    category: "accesorios",
    gender: "unisex",
    description: "Aro de luz LED recargable para selfies.",
    images: [ringLight],
  },
];

/** Precios de prueba por categoría mientras se confirman los valores reales. */
const TEST_PRICE_BY_CATEGORY: Record<CategoryId, number> = {
  "cuidado-corporal": 25000,
  fragancias: 35000,
  maquillaje: 18000,
  "cuidado-facial": 22000,
  "cuidado-capilar": 28000,
  accesorios: 15000,
};

export const PRODUCTS: Product[] = seeds.map((s) => ({
  availability: "disponible",
  ...s,
  price: s.price !== undefined ? s.price : TEST_PRICE_BY_CATEGORY[s.category],
}));

export function hasPromoPrice(p: Pick<Product, "price" | "originalPrice">): boolean {
  return (
    typeof p.price === "number" &&
    typeof p.originalPrice === "number" &&
    p.originalPrice > p.price &&
    p.price > 0
  );
}

export function promoDiscountPercent(p: Pick<Product, "price" | "originalPrice">): number | null {
  if (!hasPromoPrice(p) || !p.originalPrice || !p.price) return null;
  const pct = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  return pct > 0 ? pct : null;
}

export function productBelongsToCategory(product: Product, category: CategoryId): boolean {
  return product.category === category || product.additionalCategories?.includes(category) === true;
}

export function productImages(p: Product): string[] {
  return p.images && p.images.length > 0 ? p.images : [getCategory(p.category).image];
}

/** True while the product shows the category reference photo instead of its own. */
export function usesReferenceImage(p: Product): boolean {
  return !p.images || p.images.length === 0 || p.images.every((i) => i === MEN_IMAGE);
}

export function hasFixedVariants(p: Product): boolean {
  return Boolean(p.variants?.length);
}

export function isValidVariant(p: Product, option: string): boolean {
  return !hasFixedVariants(p) || (p.variants?.includes(option) ?? false);
}

export function isVariantAvailable(p: Product, option: string): boolean {
  return !p.unavailableVariants?.includes(option);
}

export function variantSelectionPrompt(label?: Product["variantLabel"]): string {
  switch (label) {
    case "Aroma":
      return "Elige un aroma";
    case "Tono":
      return "Elige un tono";
    case "Presentación":
      return "Elige una presentación";
    case "Fórmula":
      return "Elige una fórmula";
    case "Color":
      return "Elige un color";
    case "Opción":
      return "Elige una opción";
    default:
      return "Elige una opción";
  }
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  disponible: "Disponible",
  agotado: "Agotado temporalmente",
  "vuelve-pronto": "Vuelve pronto",
};

/** Solo los productos disponibles se pueden agregar al carrito. */
export function canAddToCart(p: Product): boolean {
  return p.availability === "disponible";
}

/** Productos dirigidos a hombres: los de hombre y todos los unisex. */
export function isForMen(p: Product): boolean {
  return p.gender === "hombre" || p.gender === "unisex";
}

/** Productos para mujer: todo excepto lo que es solo para hombre. */
export function isForWomen(p: Product): boolean {
  return p.gender !== "hombre";
}

/** Ordena una lista de productos respetando el orden personalizado de la sección dada. */
export function sortProductsForSection(list: Product[], sectionKey: string): Product[] {
  const indexMap = new Map<string, number>();
  list.forEach((p, idx) => indexMap.set(p.id, idx));
  return [...list].sort((a, b) => {
    const aOrder = a.sectionOrders?.[sectionKey];
    const bOrder = b.sectionOrders?.[sectionKey];
    if (typeof aOrder === "number" && typeof bOrder === "number") {
      if (aOrder !== bOrder) return aOrder - bOrder;
    } else if (typeof aOrder === "number") {
      return -1;
    } else if (typeof bOrder === "number") {
      return 1;
    }
    return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0);
  });
}

export const GENDER_LABEL: Record<Gender, string> = {
  mujer: "Mujer",
  hombre: "Hombre",
  unisex: "Hombre y mujer",
};
