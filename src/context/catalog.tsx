import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CATEGORIES, type CategoryId } from "@/data/categories";
import {
  PRODUCTS,
  sortProductsForSection,
  type Availability,
  type Gender,
  type Product,
} from "@/data/products";
import { supabase } from "@/integrations/supabase/client";

interface ProductRow {
  id: string;
  name: string;
  category: string;
  additional_categories?: string[] | null;
  line: string;
  brand?: string | null;
  description: string;
  gender: string;
  price: number | null;
  original_price?: number | null;
  availability: string;
  variants?: string[] | null;
  unavailable_variants?: string[] | null;
  variant_label?: string | null;
  images?: string[] | null;
  featured?: boolean | null;
  is_new?: boolean | null;
  promo?: string | null;
  sort_order?: number | null;
  section_orders?: Record<string, number> | null;
}

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));
const VALID_GENDERS = new Set<Gender>(["mujer", "hombre", "unisex"]);
const VALID_AVAILABILITIES = new Set<Availability>(["disponible", "agotado", "vuelve-pronto"]);
const VALID_VARIANT_LABELS = new Set<NonNullable<Product["variantLabel"]>>([
  "Aroma",
  "Presentación",
  "Tono",
  "Fórmula",
  "Color",
  "Opción",
]);

const STATIC_IMAGES_BY_ID = new Map<string, string[]>(
  PRODUCTS.map((p) => [p.id, p.images ?? []]),
);

function resolveProductImages(id: string, rawImages?: string[] | null): string[] | undefined {
  if (!rawImages || rawImages.length === 0) return undefined;
  const fallback = STATIC_IMAGES_BY_ID.get(id) ?? [];
  const resolved = rawImages.map((url, idx) => {
    if (url.startsWith("/src/assets/") || url.startsWith("/@fs/")) {
      return fallback[idx] ?? fallback[0] ?? url;
    }
    return url;
  });
  return resolved.length > 0 ? resolved : undefined;
}

function rowToProduct(row: ProductRow): Product {
  const category: CategoryId = VALID_CATEGORIES.has(row.category)
    ? (row.category as CategoryId)
    : "accesorios";
  const additionalCategories = (row.additional_categories ?? []).filter((c): c is CategoryId =>
    VALID_CATEGORIES.has(c),
  );
  const gender: Gender = VALID_GENDERS.has(row.gender as Gender) ? (row.gender as Gender) : "mujer";
  const availability: Availability = VALID_AVAILABILITIES.has(row.availability as Availability)
    ? (row.availability as Availability)
    : "disponible";
  const variantLabel =
    row.variant_label &&
    VALID_VARIANT_LABELS.has(row.variant_label as NonNullable<Product["variantLabel"]>)
      ? (row.variant_label as Product["variantLabel"])
      : undefined;

  return {
    id: row.id,
    name: row.name,
    category,
    ...(additionalCategories.length > 0 ? { additionalCategories } : {}),
    line: row.line || "Catálogo",
    ...(row.brand ? { brand: row.brand } : {}),
    description: row.description || "",
    gender,
    price: typeof row.price === "number" ? row.price : null,
    ...(typeof row.original_price === "number" ? { originalPrice: row.original_price } : {}),
    availability,
    ...(row.variants && row.variants.length > 0 ? { variants: row.variants } : {}),
    ...(row.unavailable_variants && row.unavailable_variants.length > 0
      ? { unavailableVariants: row.unavailable_variants }
      : {}),
    ...(variantLabel ? { variantLabel } : {}),
    ...(() => {
      const images = resolveProductImages(row.id, row.images);
      return images ? { images } : {};
    })(),
    ...(row.featured ? { featured: true } : {}),
    ...(row.is_new ? { isNew: true } : {}),
    ...(row.promo ? { promo: row.promo } : {}),
    ...(row.section_orders && typeof row.section_orders === "object"
      ? { sectionOrders: row.section_orders }
      : {}),
  };
}

function productToRow(product: Product, sortOrder = 0): ProductRow {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    additional_categories: product.additionalCategories ?? [],
    line: product.line,
    brand: product.brand ?? null,
    description: product.description,
    gender: product.gender,
    price: product.price,
    original_price: product.originalPrice ?? null,
    availability: product.availability,
    variants: product.variants ?? [],
    unavailable_variants: product.unavailableVariants ?? [],
    variant_label: product.variantLabel ?? null,
    images: product.images ?? [],
    featured: Boolean(product.featured),
    is_new: Boolean(product.isNew),
    promo: product.promo ?? null,
    sort_order: sortOrder,
    section_orders: product.sectionOrders ?? {},
  };
}

export type ProductPlacement =
  | { type: "keep" }
  | { type: "first"; sectionKey?: string }
  | { type: "last"; sectionKey?: string }
  | { type: "after"; afterId: string; sectionKey?: string };

interface CatalogContextValue {
  products: Product[];
  loading: boolean;
  /** True cuando el catálogo viene de la tabla `products` de Supabase; false cuando usa el respaldo local. */
  isRemote: boolean;
  /** Error al consultar la tabla remota (por ejemplo, si aún no se ejecuta el SQL). */
  remoteReady: boolean;
  refresh: () => Promise<void>;
  saveProduct: (product: Product, placement?: ProductPlacement) => Promise<void>;
  reorderSection: (sectionKey: string, orderedIds: string[]) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  seedCatalogFromStatic: () => Promise<number>;
  uploadProductImage: (file: File, productId: string) => Promise<string>;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [isRemote, setIsRemote] = useState(false);
  const [remoteReady, setRemoteReady] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const client = supabase as any;
      const { data, error } = await client
        .from("products")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("name", { ascending: true });

      if (error) {
        setRemoteReady(false);
        setIsRemote(false);
        setProducts(PRODUCTS);
        return;
      }

      setRemoteReady(true);
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data.map(rowToProduct));
        setIsRemote(true);
      } else {
        setProducts(PRODUCTS);
        setIsRemote(false);
      }
    } catch {
      setRemoteReady(false);
      setIsRemote(false);
      setProducts(PRODUCTS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const saveProduct = useCallback(
    async (product: Product, placement: ProductPlacement = { type: "keep" }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const client = supabase as any;
      const now = new Date().toISOString();

      if (placement.type === "keep") {
        const existingIndex = products.findIndex((p) => p.id === product.id);
        const order = existingIndex >= 0 ? existingIndex : products.length;
        const { error } = await client.from("products").upsert(
          {
            ...productToRow(product, order),
            updated_at: now,
          },
          { onConflict: "id" },
        );
        if (error) throw error;
        await refresh();
        return;
      }

      const sectionKey = placement.sectionKey || "all";
      const orderedBase = sortProductsForSection(
        products.filter((p) => p.id !== product.id),
        sectionKey,
      );
      let targetIndex = orderedBase.length;
      if (placement.type === "first") {
        targetIndex = 0;
      } else if (placement.type === "after") {
        const afterIdx = orderedBase.findIndex((p) => p.id === placement.afterId);
        if (afterIdx >= 0) targetIndex = afterIdx + 1;
      }

      const reordered = [
        ...orderedBase.slice(0, targetIndex),
        product,
        ...orderedBase.slice(targetIndex),
      ];
      const baseIndexMap = new Map(products.map((p, i) => [p.id, i]));
      const rows = reordered.map((p, idx) => {
        const nextProduct: Product = {
          ...p,
          sectionOrders: {
            ...(p.sectionOrders ?? {}),
            [sectionKey]: idx,
          },
        };
        const sortOrder =
          sectionKey === "all" ? idx : (baseIndexMap.get(p.id) ?? products.length);
        return {
          ...productToRow(nextProduct, sortOrder),
          updated_at: now,
        };
      });
      const { error } = await client.from("products").upsert(rows, { onConflict: "id" });
      if (error) throw error;
      await refresh();
    },
    [products, refresh],
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const client = supabase as any;
      const { error } = await client.from("products").delete().eq("id", id);
      if (error) throw error;
      await refresh();
    },
    [refresh],
  );

  const reorderSection = useCallback(
    async (sectionKey: string, orderedIds: string[]) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const client = supabase as any;
      const now = new Date().toISOString();
      const byId = new Map(products.map((p, idx) => [p.id, { p, idx }]));
      const rows = orderedIds
        .map((id, pos) => {
          const entry = byId.get(id);
          if (!entry) return null;
          const nextProduct: Product = {
            ...entry.p,
            sectionOrders: {
              ...(entry.p.sectionOrders ?? {}),
              [sectionKey]: pos,
            },
          };
          const sortOrder = sectionKey === "all" ? pos : entry.idx;
          return {
            ...productToRow(nextProduct, sortOrder),
            updated_at: now,
          };
        })
        .filter((r): r is NonNullable<typeof r> => r !== null);
      if (rows.length === 0) return;
      const { error } = await client.from("products").upsert(rows, { onConflict: "id" });
      if (error) throw error;
      await refresh();
    },
    [products, refresh],
  );

  const seedCatalogFromStatic = useCallback(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const client = supabase as any;
    const { data: existingRows, error: selectError } = await client.from("products").select("id");
    if (selectError) throw selectError;
    const existingIds = new Set(
      Array.isArray(existingRows) ? existingRows.map((r: { id: string }) => r.id) : [],
    );
    const missing = PRODUCTS.filter((p) => !existingIds.has(p.id));
    if (missing.length === 0) {
      await refresh();
      return 0;
    }
    const rows = missing.map((product) => ({
      ...productToRow(product, PRODUCTS.findIndex((p) => p.id === product.id)),
      updated_at: new Date().toISOString(),
    }));
    const { error } = await client.from("products").insert(rows);
    if (error) throw error;
    await refresh();
    return rows.length;
  }, [refresh]);

  const uploadProductImage = useCallback(async (file: File, productId: string) => {
    const ext = file.name.split(".").pop()?.toLowerCase() || "webp";
    const safeId = productId.replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
    const path = `${safeId}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("product-images")
      .upload(path, file, { cacheControl: "3600", upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    return data.publicUrl;
  }, []);

  const value = useMemo<CatalogContextValue>(
    () => ({
      products,
      loading,
      isRemote,
      remoteReady,
      refresh,
      saveProduct,
      reorderSection,
      deleteProduct,
      seedCatalogFromStatic,
      uploadProductImage,
    }),
    [
      products,
      loading,
      isRemote,
      remoteReady,
      refresh,
      saveProduct,
      reorderSection,
      deleteProduct,
      seedCatalogFromStatic,
      uploadProductImage,
    ],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog debe usarse dentro de CatalogProvider");
  return ctx;
}
