import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, getCategory, type CategoryId } from "@/data/categories";
import {
  isForMen,
  isForWomen,
  productBelongsToCategory,
  sortProductsForSection,
  type Gender,
  type Product,
} from "@/data/products";
import { useCatalog } from "@/context/catalog";
import { ProductGrid } from "./ProductGrid";

export interface CatalogFilters {
  q: string;
  category: CategoryId | "all";
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Productos de cada página por género: Hombre y Mujer. */
export function productsForGender(list: Product[], gender: Gender | undefined): Product[] {
  if (gender === "hombre") return list.filter(isForMen);
  if (gender === "mujer") return list.filter(isForWomen);
  return list;
}

/** Busca por texto/categoría; cuando `preserveOrder` es true respeta el orden de Supabase (`sort_order`). */
export function filterProducts(
  list: Product[],
  f: CatalogFilters,
  gender?: Gender,
  preserveOrder = false,
): Product[] {
  const q = norm(f.q.trim());
  const out = list.filter((p) => {
    const categoryNames = [p.category, ...(p.additionalCategories ?? [])].map(
      (category) => getCategory(category).name,
    );
    if (
      q &&
      !norm(
        `${p.name} ${p.brand ?? ""} ${p.line} ${p.description} ${categoryNames.join(" ")}`,
      ).includes(q)
    ) {
      return false;
    }
    if (f.category !== "all" && !productBelongsToCategory(p, f.category)) return false;
    return true;
  });
  if (preserveOrder) {
    const sectionKey = f.category !== "all" ? f.category : gender ?? "all";
    return sortProductsForSection(out, sectionKey);
  }
  return out.sort((a, b) => {
    if (gender) {
      const diff = Number(b.gender === gender) - Number(a.gender === gender);
      if (diff !== 0) return diff;
    }
    const aIsTruly = a.id === "truly-cuidado-intimo";
    const bIsTruly = b.id === "truly-cuidado-intimo";
    if (aIsTruly !== bIsTruly) return aIsTruly ? -1 : 1;
    const aIsGloss = isGlossProduct(a);
    const bIsGloss = isGlossProduct(b);
    const featuredDiff = Number(isCatalogFeatured(b)) - Number(isCatalogFeatured(a));
    if (featuredDiff !== 0) return featuredDiff;
    if (aIsGloss && bIsGloss) return a.name.localeCompare(b.name, "es");
    if (aIsGloss !== bIsGloss) return aIsGloss ? -1 : 1;
    if (isCatalogFeatured(a) && isCatalogFeatured(b)) return 0;
    const aIsShampoo = isMattizzeShampoo(a);
    const bIsShampoo = isMattizzeShampoo(b);
    if (aIsShampoo && bIsShampoo) {
      if (a.id === b.id) return 0;
      return a.id === "shampoo" ? -1 : 1;
    }
    if (aIsShampoo) return -1;
    if (bIsShampoo) return 1;
    const aIsPrimer = isGenericOrKissBeautyPrimer(a);
    const bIsPrimer = isGenericOrKissBeautyPrimer(b);
    if (aIsPrimer && bIsPrimer) return a.id === "primer" ? -1 : 1;
    if (aIsPrimer) return -1;
    if (bIsPrimer) return 1;
    return a.name.localeCompare(b.name, "es");
  });
}

function isGlossProduct(product: Product): boolean {
  return [
    "gloss",
    "gloss-brillos",
    "gloss-tinta",
    "gloss-llavero",
    "kit-labial-magico",
    "serum-gloss-trendy",
  ].includes(product.id);
}

function isCatalogFeatured(product: Product): boolean {
  return product.featured === true && !isGlossProduct(product);
}

function isMattizzeShampoo(product: Product): boolean {
  return product.id === "shampoo" || product.id === "duo-shampoo-tratamiento-mattizze";
}

function isGenericOrKissBeautyPrimer(product: Product): boolean {
  return product.id === "primer" || product.id === "primer-kiss-beauty-10ml";
}

const selectCls =
  "h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

interface Props {
  lockedCategory?: CategoryId | undefined;
  lockedGender?: Gender | undefined;
  initialCategory?: CategoryId | undefined;
}

export function CatalogView({ lockedCategory, lockedGender, initialCategory }: Props) {
  const { products, isRemote } = useCatalog();
  const defaults: CatalogFilters = { q: "", category: lockedCategory ?? initialCategory ?? "all" };
  const [f, setF] = useState<CatalogFilters>(defaults);
  const set = <K extends keyof CatalogFilters>(k: K, v: CatalogFilters[K]) =>
    setF((prev) => ({ ...prev, [k]: v }));

  const base = useMemo(
    () =>
      productsForGender(products, lockedGender).filter(
        (p) => !lockedCategory || productBelongsToCategory(p, lockedCategory),
      ),
    [products, lockedCategory, lockedGender],
  );
  const categories = useMemo(
    () => CATEGORIES.filter((c) => base.some((p) => productBelongsToCategory(p, c.id))),
    [base],
  );
  const results = useMemo(
    () => filterProducts(base, f, lockedGender, isRemote),
    [base, f, lockedGender, isRemote],
  );
  const isDirty = f.q !== defaults.q || f.category !== defaults.category;

  return (
    <section aria-label="Catálogo de productos">
      <div className="rounded-3xl border border-border bg-card/80 p-4 shadow-card backdrop-blur sm:p-5">
        <div className={lockedCategory ? "grid" : "grid gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]"}>
          <label className="relative block min-w-0">
            <span className="sr-only">Buscar productos</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={f.q}
              maxLength={80}
              onChange={(e) => set("q", e.target.value)}
              placeholder="Buscar por nombre, marca o tipo…"
              className="h-11 rounded-xl bg-background pl-10"
            />
          </label>
          {!lockedCategory && (
            <select
              aria-label="Categoría"
              className={selectCls}
              value={f.category}
              onChange={(e) => set("category", e.target.value as CatalogFilters["category"])}
            >
              <option value="all">Todas las categorías</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "producto encontrado" : "productos encontrados"}
        </p>
        {isDirty && (
          <button
            type="button"
            onClick={() => setF(defaults)}
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <X className="h-4 w-4" /> Limpiar filtros
          </button>
        )}
      </div>

      <div className="mt-5">
        {results.length > 0 ? (
          <ProductGrid
            products={results}
            displayCategory={f.category === "all" ? undefined : f.category}
          />
        ) : (
          <div className="rounded-3xl border border-dashed border-border bg-card/60 p-10 text-center">
            <p className="font-display text-2xl">No encontramos productos con esos filtros</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Prueba con otra búsqueda o consúltanos por un encargo.
            </p>
            <Button variant="soft" className="mt-5" onClick={() => setF(defaults)}>
              Ver todo
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
