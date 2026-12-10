import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  Database,
  ExternalLink,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Tag,
  Trash2,
  Upload,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth";
import { useCatalog, type ProductPlacement } from "@/context/catalog";
import { CATEGORIES, getCategory, type CategoryId } from "@/data/categories";
import {
  AVAILABILITY_LABEL,
  PRODUCTS,
  hasPromoPrice,
  isForMen,
  isForWomen,
  productBelongsToCategory,
  productImages,
  promoDiscountPercent,
  sortProductsForSection,
  type Availability,
  type Gender,
  type Product,
} from "@/data/products";
import { formatPrice } from "@/lib/format";
import { AvailabilityBadge } from "@/components/catalog/ProductCard";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [{ title: "Panel de administración | Freya Beauty" }],
  }),
  component: AdminDashboardPage,
});

interface ProductDraft {
  id: string;
  name: string;
  category: CategoryId;
  additionalCategories: CategoryId[];
  line: string;
  brand: string;
  description: string;
  gender: Gender;
  price: string;
  originalPrice: string;
  promo: string;
  availability: Availability;
  variantLabel: NonNullable<Product["variantLabel"]> | "";
  variantsText: string;
  unavailableVariants: string[];
  images: string[];
  newImageUrl: string;
  featured: boolean;
  isNew: boolean;
  placement: "keep" | "first" | "last" | "after";
  afterProductId: string;
}

const EMPTY_DRAFT: ProductDraft = {
  id: "",
  name: "",
  category: "maquillaje",
  additionalCategories: [],
  line: "",
  brand: "",
  description: "",
  gender: "mujer",
  price: "",
  originalPrice: "",
  promo: "",
  availability: "disponible",
  variantLabel: "",
  variantsText: "",
  unavailableVariants: [],
  images: [],
  newImageUrl: "",
  featured: false,
  isNew: false,
  placement: "last",
  afterProductId: "",
};

function toSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function productToDraft(p: Product): ProductDraft {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    additionalCategories: p.additionalCategories ?? [],
    line: p.line,
    brand: p.brand ?? "",
    description: p.description,
    gender: p.gender,
    price: p.price != null ? String(p.price) : "",
    originalPrice: p.originalPrice != null ? String(p.originalPrice) : "",
    promo: p.promo ?? "",
    availability: p.availability,
    variantLabel: p.variantLabel ?? "",
    variantsText: (p.variants ?? []).join(", "),
    unavailableVariants: p.unavailableVariants ?? [],
    images: p.images ?? [],
    newImageUrl: "",
    featured: Boolean(p.featured),
    isNew: Boolean(p.isNew),
    placement: "keep",
    afterProductId: "",
  };
}

function parseOptionalNumber(raw: string): number | null {
  const n = Number(raw.trim());
  return raw.trim() !== "" && Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

function AdminDashboardPage() {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const {
    products,
    isRemote,
    remoteReady,
    refresh,
    saveProduct,
    reorderSection,
    deleteProduct,
    seedCatalogFromStatic,
    uploadProductImage,
  } = useCatalog();
  const navigate = useNavigate();

  type AdminSectionKey = "all" | CategoryId | "hombre" | "mujer";
  const adminSections: Array<{ key: AdminSectionKey; label: string }> = useMemo(
    () => [
      { key: "all", label: "Todo el catálogo" },
      ...CATEGORIES.map((c) => ({ key: c.id as AdminSectionKey, label: c.name })),
      { key: "hombre", label: "Hombre" },
      { key: "mujer", label: "Mujer" },
    ],
    [],
  );

  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState<AdminSectionKey>("all");
  const [reordering, setReordering] = useState(false);
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState("");
  const [originalPriceDraft, setOriginalPriceDraft] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExistingId, setEditingExistingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProductDraft>(EMPTY_DRAFT);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      void navigate({ to: "/admin/login" });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (isAdmin) {
      void refresh();
    }
  }, [isAdmin, refresh]);

  const sectionProducts = useMemo(() => {
    const base = products.filter((p) => {
      if (activeSection === "all") return true;
      if (activeSection === "hombre") return isForMen(p);
      if (activeSection === "mujer") return isForWomen(p);
      return productBelongsToCategory(p, activeSection);
    });
    return sortProductsForSection(base, activeSection);
  }, [products, activeSection]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sectionProducts;
    return sectionProducts.filter((p) =>
      `${p.name} ${p.brand ?? ""} ${p.line}`.toLowerCase().includes(q),
    );
  }, [sectionProducts, query]);

  const handleMoveInSection = async (productId: string, direction: "up" | "down") => {
    const idx = sectionProducts.findIndex((p) => p.id === productId);
    if (idx < 0) return;
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= sectionProducts.length) return;
    const ids = sectionProducts.map((p) => p.id);
    const [moved] = ids.splice(idx, 1);
    if (!moved) return;
    ids.splice(targetIdx, 0, moved);
    setReordering(true);
    try {
      await reorderSection(activeSection, ids);
      toast.success("Orden actualizado");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof (err as { message?: unknown })?.message === "string"
            ? (err as { message: string }).message
            : "No se pudo cambiar el orden (verifica haber agregado la columna section_orders en Supabase)";
      toast.error(msg);
    } finally {
      setReordering(false);
    }
  };

  const stats = useMemo(
    () => ({
      total: products.length,
      available: products.filter((p) => p.availability === "disponible").length,
      promo: products.filter((p) => hasPromoPrice(p) || Boolean(p.promo)).length,
      unavailable: products.filter((p) => p.availability !== "disponible").length,
    }),
    [products],
  );

  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground">
        Verificando sesión…
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="font-display text-3xl font-semibold">Acceso solo para administradores</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          La cuenta <span className="font-medium text-foreground">{user?.email}</span> no tiene rol{" "}
          <code className="font-mono text-xs">admin</code> asignado.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="soft" onClick={() => void signOut()}>
            Cerrar sesión
          </Button>
          <Button asChild variant="hero">
            <Link to="/">Ir al catálogo</Link>
          </Button>
        </div>
      </div>
    );
  }

  const openCreate = () => {
    setEditingExistingId(null);
    setDraft(EMPTY_DRAFT);
    setDialogOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingExistingId(p.id);
    setDraft(productToDraft(p));
    setDialogOpen(true);
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const count = await seedCatalogFromStatic();
      toast.success(`Se importaron ${count} productos a Supabase`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo importar el catálogo");
    } finally {
      setSeeding(false);
    }
  };

  const handleQuickAvailability = async (p: Product, next: Availability) => {
    try {
      await saveProduct({ ...p, availability: next });
      toast.success(`${p.name}: ${AVAILABILITY_LABEL[next]}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al actualizar disponibilidad");
    }
  };

  const handleQuickPriceSave = async (p: Product) => {
    const nextPrice = parseOptionalNumber(priceDraft);
    const nextOriginal = parseOptionalNumber(originalPriceDraft);
    const isPromo = nextPrice != null && nextOriginal != null && nextOriginal > nextPrice;
    try {
      await saveProduct({
        ...p,
        price: nextPrice,
        originalPrice: isPromo ? nextOriginal : null,
        promo: isPromo ? p.promo || "Promoción" : p.promo === "Promoción" ? undefined : p.promo,
      });
      setEditingPriceId(null);
      toast.success(`Precio actualizado para ${p.name}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al actualizar precio");
    }
  };

  const handleDelete = async (p: Product) => {
    if (!window.confirm(`¿Eliminar "${p.name}" del catálogo? Esta acción no se puede deshacer.`)) {
      return;
    }
    try {
      await deleteProduct(p.id);
      toast.success(`"${p.name}" eliminado`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo eliminar el producto");
    }
  };

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const idForFile = draft.id.trim() || toSlug(draft.name) || "producto";
    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadProductImage(file, idForFile);
        uploadedUrls.push(url);
      }
      setDraft((d) => ({ ...d, images: [...d.images, ...uploadedUrls] }));
      toast.success(
        uploadedUrls.length > 1
          ? `${uploadedUrls.length} imágenes subidas correctamente`
          : "Imagen subida correctamente",
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "No se pudo subir la imagen");
    } finally {
      setUploading(false);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    let id = (editingExistingId ?? draft.id.trim()) || toSlug(draft.name);
    if (!id || !draft.name.trim()) {
      toast.error("El nombre del producto es obligatorio");
      return;
    }
    if (!editingExistingId && products.some((p) => p.id === id)) {
      let suffix = 2;
      while (products.some((p) => p.id === `${id}-${suffix}`)) {
        suffix += 1;
      }
      id = `${id}-${suffix}`;
    }
    const variants = draft.variantsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const unavailableVariants = draft.unavailableVariants.filter((v) => variants.includes(v));
    const existing = products.find((p) => p.id === id);
    const price = parseOptionalNumber(draft.price);
    const originalPrice = parseOptionalNumber(draft.originalPrice);

    const additionalCategories = draft.additionalCategories.filter((c) => c !== draft.category);

    const payload: Product = {
      ...(existing ?? {}),
      id,
      name: draft.name.trim(),
      category: draft.category,
      ...(additionalCategories.length > 0
        ? { additionalCategories }
        : { additionalCategories: undefined }),
      line: draft.line.trim() || getCategory(draft.category).name,
      ...(draft.brand.trim() ? { brand: draft.brand.trim() } : { brand: undefined }),
      description: draft.description.trim(),
      gender: draft.gender,
      price,
      originalPrice: originalPrice && price && originalPrice > price ? originalPrice : null,
      availability: draft.availability,
      ...(draft.variantLabel ? { variantLabel: draft.variantLabel } : { variantLabel: undefined }),
      ...(variants.length > 0 ? { variants } : { variants: undefined }),
      ...(unavailableVariants.length > 0
        ? { unavailableVariants }
        : { unavailableVariants: undefined }),
      ...(() => {
        const extra = draft.newImageUrl.trim();
        const combined = [...draft.images, ...(extra ? [extra] : [])].filter(Boolean);
        const unique = Array.from(new Set(combined));
        return unique.length > 0 ? { images: unique } : { images: undefined };
      })(),
      featured: draft.featured,
      isNew: draft.isNew,
      ...(draft.promo.trim() ? { promo: draft.promo.trim() } : { promo: undefined }),
    };

    const placement: ProductPlacement =
      draft.placement === "after" && draft.afterProductId
        ? { type: "after", afterId: draft.afterProductId, sectionKey: activeSection }
        : draft.placement === "first" || draft.placement === "last"
          ? { type: draft.placement, sectionKey: activeSection }
          : { type: "keep" };

    setSaving(true);
    try {
      await saveProduct(payload, placement);
      toast.success(editingExistingId ? "Producto actualizado" : "Producto creado");
      setDialogOpen(false);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof (err as { message?: unknown })?.message === "string"
            ? (err as { message: string }).message
            : "No se pudo guardar el producto";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-semibold text-foreground">
              Freya Beauty
            </span>
            <span className="rounded-full bg-gold/15 px-2.5 py-0.5 font-caps text-[10px] font-medium text-gold">
              Panel Admin
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href="/" target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" /> Ver tienda
              </a>
            </Button>
            <Button variant="soft" size="sm" onClick={() => void refresh()}>
              <RefreshCw className="h-4 w-4" /> Actualizar
            </Button>
            <Button variant="soft" size="sm" onClick={() => void signOut()}>
              <LogOut className="h-4 w-4" /> Salir
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-caps text-xs text-gold">Administración · RBAC</p>
            <h1 className="font-display text-4xl font-semibold text-foreground">
              Catálogo y precios
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sesión iniciada como{" "}
              <span className="font-medium text-foreground">{user?.email}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="hero" onClick={openCreate} disabled={!remoteReady}>
              <Plus /> Agregar producto
            </Button>
          </div>
        </div>

        {!remoteReady && (
          <div className="flex flex-col gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-foreground">Falta crear las tablas en Supabase</p>
                <p className="text-muted-foreground">
                  Ejecuta el script{" "}
                  <code className="font-mono text-xs">docs/supabase-admin-rbac.sql</code> en el SQL
                  Editor de tu proyecto Supabase para guardar cambios desde aquí.
                </p>
              </div>
            </div>
            <Button variant="soft" size="sm" onClick={() => void refresh()}>
              <RefreshCw className="h-4 w-4" /> Reintentar conexión
            </Button>
          </div>
        )}

        {remoteReady && (!isRemote || products.length < PRODUCTS.length) && (
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Database className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium text-foreground">
                  {!isRemote
                    ? "Tu base de datos en Supabase está vacía"
                    : `Faltan ${PRODUCTS.length - products.length} productos del catálogo base en Supabase`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {!isRemote
                    ? `Importa los ${PRODUCTS.length} productos actuales con un clic para empezar a editarlos desde el panel.`
                    : "Importa los productos faltantes sin sobrescribir los que ya editaste."}
                </p>
              </div>
            </div>
            <Button variant="hero" onClick={handleSeed} disabled={seeding}>
              {seeding
                ? "Importando…"
                : !isRemote
                  ? `Importar ${PRODUCTS.length} productos`
                  : `Importar ${PRODUCTS.length - products.length} faltantes`}
            </Button>
          </div>
        )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <p className="text-xs text-muted-foreground">Total productos</p>
          <p className="mt-1 font-display text-3xl font-semibold">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <p className="text-xs text-muted-foreground">Disponibles</p>
          <p className="mt-1 font-display text-3xl font-semibold text-success">{stats.available}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <p className="text-xs text-muted-foreground">En promoción</p>
          <p className="mt-1 font-display text-3xl font-semibold text-gold">{stats.promo}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <p className="text-xs text-muted-foreground">Agotados / Vuelve pronto</p>
          <p className="mt-1 font-display text-3xl font-semibold text-destructive">
            {stats.unavailable}
          </p>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-wrap gap-2">
          {adminSections.map((sec) => {
            const active = activeSection === sec.key;
            return (
              <button
                key={sec.key}
                type="button"
                onClick={() => setActiveSection(sec.key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar producto por nombre o marca en esta sección…"
              className="h-10 rounded-xl pl-10"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "producto" : "productos"} · usa{" "}
            <span className="font-medium text-foreground">↑ / ↓</span> para ordenar esta sección
          </p>
        </div>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        {filtered.map((p, rowIndex) => {
          const isEditingPrice = editingPriceId === p.id;
          const discountPct = promoDiscountPercent(p);
          const canReorder = remoteReady && !query.trim() && !reordering;
          return (
            <div
              key={p.id}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                {!query.trim() && (
                  <div className="flex shrink-0 flex-col items-center gap-0.5">
                    <button
                      type="button"
                      disabled={!canReorder || rowIndex === 0}
                      onClick={() => void handleMoveInSection(p.id, "up")}
                      title="Subir en esta sección"
                      className="rounded-md border border-border p-1 text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-[10px] font-medium text-muted-foreground">
                      #{rowIndex + 1}
                    </span>
                    <button
                      type="button"
                      disabled={!canReorder || rowIndex === filtered.length - 1}
                      onClick={() => void handleMoveInSection(p.id, "down")}
                      title="Bajar en esta sección"
                      className="rounded-md border border-border p-1 text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
                <img
                  src={productImages(p)[0]}
                  alt={p.name}
                  className="h-14 w-14 shrink-0 rounded-xl bg-muted object-contain"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-display text-xl font-semibold text-foreground">
                      {p.name}
                    </p>
                    {(p.promo || discountPct) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[0.68rem] font-medium text-gold">
                        <Tag className="h-3 w-3" />
                        {p.promo ?? "Promoción"}
                        {discountPct ? ` -${discountPct}%` : ""}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {getCategory(p.category).name}
                    {p.additionalCategories && p.additionalCategories.length > 0
                      ? ` · + ${p.additionalCategories.map((c) => getCategory(c).name).join(", ")}`
                      : ""}
                    {p.brand ? ` · ${p.brand}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {isEditingPrice ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <Input
                      type="number"
                      min={0}
                      step={500}
                      placeholder="Precio"
                      value={priceDraft}
                      onChange={(e) => setPriceDraft(e.target.value)}
                      className="h-9 w-28 rounded-lg text-sm"
                      aria-label="Nuevo precio"
                    />
                    <Input
                      type="number"
                      min={0}
                      step={500}
                      placeholder="Antes (promo)"
                      value={originalPriceDraft}
                      onChange={(e) => setOriginalPriceDraft(e.target.value)}
                      className="h-9 w-28 rounded-lg text-sm"
                      aria-label="Precio anterior"
                    />
                    <Button
                      size="icon"
                      variant="hero"
                      className="h-9 w-9 rounded-lg"
                      onClick={() => void handleQuickPriceSave(p)}
                      aria-label="Guardar precio"
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!remoteReady}
                    onClick={() => {
                      setEditingPriceId(p.id);
                      setPriceDraft(p.price != null ? String(p.price) : "");
                      setOriginalPriceDraft(p.originalPrice != null ? String(p.originalPrice) : "");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-secondary disabled:opacity-50"
                    title="Editar precio o promoción"
                  >
                    <span className="font-semibold text-primary">
                      {formatPrice(p.price) ?? "Sin precio"}
                    </span>
                    {hasPromoPrice(p) && (
                      <span className="text-xs text-muted-foreground line-through">
                        {formatPrice(p.originalPrice)}
                      </span>
                    )}
                    <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                )}

                <select
                  aria-label={`Disponibilidad de ${p.name}`}
                  disabled={!remoteReady}
                  value={p.availability}
                  onChange={(e) => void handleQuickAvailability(p, e.target.value as Availability)}
                  className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs font-medium"
                >
                  <option value="disponible">Disponible</option>
                  <option value="agotado">Agotado</option>
                  <option value="vuelve-pronto">Vuelve pronto</option>
                </select>
                <AvailabilityBadge value={p.availability} className="hidden xl:inline-flex" />

                <Button
                  size="icon"
                  variant="ghost"
                  disabled={!remoteReady}
                  onClick={() => openEdit(p)}
                  aria-label={`Editar ${p.name}`}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  disabled={!remoteReady}
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => void handleDelete(p)}
                  aria-label={`Eliminar ${p.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-2xl overflow-y-auto rounded-3xl bg-card p-6">
          <DialogTitle className="font-display text-3xl font-semibold">
            {editingExistingId ? "Editar producto" : "Nuevo producto"}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Completa los datos del producto. Si agregas un precio anterior mayor al actual, se
            mostrará como promoción automáticamente.
          </DialogDescription>

          <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="p-name">Nombre *</Label>
                <Input
                  id="p-name"
                  required
                  value={draft.name}
                  onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-category">Categoría principal</Label>
                <select
                  id="p-category"
                  value={draft.category}
                  onChange={(e) => {
                    const nextCategory = e.target.value as CategoryId;
                    setDraft((d) => ({
                      ...d,
                      category: nextCategory,
                      additionalCategories: d.additionalCategories.filter((c) => c !== nextCategory),
                    }));
                  }}
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Categorías adicionales (opcional)</Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.filter((c) => c.id !== draft.category).map((c) => {
                  const selected = draft.additionalCategories.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() =>
                        setDraft((d) => ({
                          ...d,
                          additionalCategories: selected
                            ? d.additionalCategories.filter((id) => id !== c.id)
                            : [...d.additionalCategories, c.id],
                        }))
                      }
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      {selected ? `✓ ${c.name}` : `+ ${c.name}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="p-brand">Marca</Label>
                <Input
                  id="p-brand"
                  value={draft.brand}
                  onChange={(e) => setDraft((d) => ({ ...d, brand: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-line">Línea</Label>
                <Input
                  id="p-line"
                  value={draft.line}
                  onChange={(e) => setDraft((d) => ({ ...d, line: e.target.value }))}
                  placeholder="Ej. Labios, Perfumes"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-gender">Dirigido a</Label>
                <select
                  id="p-gender"
                  value={draft.gender}
                  onChange={(e) => setDraft((d) => ({ ...d, gender: e.target.value as Gender }))}
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="mujer">Mujer</option>
                  <option value="hombre">Hombre</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="p-price">Precio actual (COP)</Label>
                <Input
                  id="p-price"
                  type="number"
                  min={0}
                  step={500}
                  value={draft.price}
                  onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))}
                  placeholder="Ej. 18000"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-orig">Precio anterior (promo)</Label>
                <Input
                  id="p-orig"
                  type="number"
                  min={0}
                  step={500}
                  value={draft.originalPrice}
                  onChange={(e) => setDraft((d) => ({ ...d, originalPrice: e.target.value }))}
                  placeholder="Ej. 21000"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-avail">Disponibilidad</Label>
                <select
                  id="p-avail"
                  value={draft.availability}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, availability: e.target.value as Availability }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="disponible">Disponible</option>
                  <option value="agotado">Agotado temporalmente</option>
                  <option value="vuelve-pronto">Vuelve pronto</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="p-promo">Etiqueta promoción</Label>
                <Input
                  id="p-promo"
                  value={draft.promo}
                  onChange={(e) => setDraft((d) => ({ ...d, promo: e.target.value }))}
                  placeholder="Ej. Promoción, Oferta"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-vlabel">Tipo de variante</Label>
                <select
                  id="p-vlabel"
                  value={draft.variantLabel}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      variantLabel: e.target.value as ProductDraft["variantLabel"],
                    }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  <option value="">Sin variantes</option>
                  <option value="Aroma">Aroma</option>
                  <option value="Tono">Tono</option>
                  <option value="Presentación">Presentación</option>
                  <option value="Fórmula">Fórmula</option>
                  <option value="Color">Color</option>
                  <option value="Opción">Opción</option>
                </select>
              </div>
            </div>

            {draft.variantLabel && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="p-variants">Opciones separadas por coma</Label>
                  <Input
                    id="p-variants"
                    value={draft.variantsText}
                    onChange={(e) => setDraft((d) => ({ ...d, variantsText: e.target.value }))}
                    placeholder="Coco, Cebolla, Vainilla"
                  />
                </div>
                {(() => {
                  const parsed = draft.variantsText
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);
                  if (parsed.length === 0) return null;
                  return (
                    <div className="space-y-1.5 rounded-xl border border-border bg-secondary/30 p-3">
                      <p className="text-xs font-medium text-foreground">
                        Disponibilidad por opción (haz clic en una opción para marcarla agotada)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {parsed.map((option) => {
                          const isOut = draft.unavailableVariants.includes(option);
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setDraft((d) => ({
                                  ...d,
                                  unavailableVariants: isOut
                                    ? d.unavailableVariants.filter((v) => v !== option)
                                    : [...d.unavailableVariants, option],
                                }))
                              }
                              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                                isOut
                                  ? "border-destructive/40 bg-destructive/10 text-destructive line-through"
                                  : "border-emerald-300 bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {isOut ? `Agotada: ${option}` : `Disponible: ${option}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="p-desc">Descripción</Label>
              <Textarea
                id="p-desc"
                value={draft.description}
                onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                className="min-h-20 rounded-xl"
              />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="p-img">Imágenes del producto ({draft.images.length})</Label>
              {draft.images.length > 0 && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {draft.images.map((url, idx) => (
                    <div
                      key={`${url}-${idx}`}
                      className="group relative overflow-hidden rounded-xl border border-border bg-secondary/30 p-1.5"
                    >
                      <img
                        src={url}
                        alt={`Foto ${idx + 1}`}
                        className="h-24 w-full rounded-lg object-cover"
                      />
                      <div className="mt-1.5 flex items-center justify-between gap-1 text-[11px]">
                        {idx === 0 ? (
                          <span className="rounded-full bg-gold/15 px-2 py-0.5 font-medium text-gold">
                            Principal
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((d) => {
                                const next = [...d.images];
                                const [moved] = next.splice(idx, 1);
                                if (moved) next.unshift(moved);
                                return { ...d, images: next };
                              })
                            }
                            className="rounded-full border border-border px-2 py-0.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                          >
                            Hacer principal
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((d) => ({
                              ...d,
                              images: d.images.filter((_, i) => i !== idx),
                            }))
                          }
                          className="rounded-full px-1.5 py-0.5 text-destructive hover:bg-destructive/10"
                          title="Quitar imagen"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="p-img"
                  value={draft.newImageUrl}
                  onChange={(e) => setDraft((d) => ({ ...d, newImageUrl: e.target.value }))}
                  placeholder="Pegar URL de imagen (https://...)"
                />
                {draft.newImageUrl.trim() && (
                  <Button
                    type="button"
                    variant="soft"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        images: Array.from(new Set([...d.images, d.newImageUrl.trim()])),
                        newImageUrl: "",
                      }))
                    }
                  >
                    Agregar URL
                  </Button>
                )}
                <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 text-sm font-medium hover:bg-secondary">
                  <Upload className="h-4 w-4" />
                  {uploading ? "Subiendo…" : "Subir foto(s)"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => {
                      void handleImageUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Puedes subir 2 o más fotos a la vez (o una por una). La primera será la foto
                principal.
              </p>
            </div>

            <div className="space-y-2 rounded-xl border border-border bg-secondary/20 p-3">
              <Label htmlFor="p-placement">
                Ubicación en{" "}
                {adminSections.find((s) => s.key === activeSection)?.label ?? "el catálogo"}
              </Label>
              <div className="grid gap-2 sm:grid-cols-2">
                <select
                  id="p-placement"
                  value={draft.placement}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      placement: e.target.value as ProductDraft["placement"],
                    }))
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                >
                  {editingExistingId && <option value="keep">Mantener posición actual</option>}
                  <option value="last">Al final</option>
                  <option value="first">Al principio (de primero)</option>
                  <option value="after">Justo después de otro producto…</option>
                </select>
                {draft.placement === "after" && (
                  <select
                    aria-label="Después de qué producto"
                    value={draft.afterProductId}
                    onChange={(e) => setDraft((d) => ({ ...d, afterProductId: e.target.value }))}
                    className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Selecciona un producto…</option>
                    {sectionProducts
                      .filter((p) => p.id !== (editingExistingId ?? draft.id))
                      .map((p, index) => (
                        <option key={p.id} value={p.id}>
                          {index + 1}. {p.name} ({getCategory(p.category).name})
                        </option>
                      ))}
                  </select>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Así puedes ubicar un producto nuevo justo al lado de otro parecido, sin que quede de
                primero si no quieres.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-1 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) => setDraft((d) => ({ ...d, featured: e.target.checked }))}
                />
                Producto destacado
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.isNew}
                  onChange={(e) => setDraft((d) => ({ ...d, isNew: e.target.checked }))}
                />
                Novedad
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <Button type="button" variant="ghost" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="hero" disabled={saving}>
                {saving ? "Guardando…" : "Guardar producto"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
}
