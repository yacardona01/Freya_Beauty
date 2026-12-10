import corporal from "@/assets/cat-corporal.jpg";
import fragancias from "@/assets/cat-fragancias.jpg";
import maquillaje from "@/assets/cat-maquillaje.jpg";
import facial from "@/assets/cat-facial.jpg";
import capilar from "@/assets/cat-capilar.jpg";
import accesorios from "@/assets/cat-accesorios.jpg";
import hombre from "@/assets/cat-hombre.jpg";

export type CategoryId =
  | "cuidado-corporal"
  | "fragancias"
  | "maquillaje"
  | "cuidado-facial"
  | "cuidado-capilar"
  | "accesorios";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "cuidado-corporal",
    name: "Cuidado corporal",
    tagline: "Cuidado e hidratación de la piel",
    image: corporal,
  },
  {
    id: "fragancias",
    name: "Fragancias",
    tagline: "Perfumes, splash y colonias",
    image: fragancias,
  },
  {
    id: "maquillaje",
    name: "Maquillaje",
    tagline: "Gloss, labiales, rubores y más",
    image: maquillaje,
  },
  {
    id: "cuidado-facial",
    name: "Cuidado facial",
    tagline: "Skincare para tu rutina diaria",
    image: facial,
  },
  {
    id: "cuidado-capilar",
    name: "Cuidado capilar",
    tagline: "Aceites, perfumes y tratamientos",
    image: capilar,
  },
  {
    id: "accesorios",
    name: "Accesorios y otros",
    tagline: "Detalles que te acompañan",
    image: accesorios,
  },
];

export const MEN_IMAGE = hombre;

export function getCategory(id: CategoryId): Category {
  const found = CATEGORIES.find((c) => c.id === id);
  if (!found) throw new Error(`Categoría desconocida: ${id}`);
  return found;
}
