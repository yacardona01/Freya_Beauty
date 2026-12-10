import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import {
  canAddToCart,
  hasFixedVariants,
  isValidVariant,
  isVariantAvailable,
  type Product,
} from "@/data/products";
import { clampQuantity, cleanText } from "@/lib/whatsapp";

export interface QuoteItem {
  key: string;
  productId: string;
  name: string;
  brand?: string | undefined;
  price: number | null;
  /** Opción de producto; vacío si el producto no tiene variantes. */
  optionLabel: string;
  option: string;
  quantity: number;
}

interface AddOptions {
  option?: string | undefined;
  quantity?: number | undefined;
}

interface QuoteContextValue {
  items: QuoteItem[];
  count: number;
  notes: string;
  open: boolean;
  setOpen: (v: boolean) => void;
  setNotes: (v: string) => void;
  add: (p: Product, opts?: AddOptions) => void;
  update: (key: string, patch: Partial<Pick<QuoteItem, "option" | "quantity">>) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);
const STORAGE_KEY = "freya-quote-v1";

function makeKey(id: string, option: string) {
  return `${id}::${option.toLowerCase()}`;
}

type StoredItem = Partial<QuoteItem> & { aroma?: string; presentation?: string };

/** Lee productos guardados, incluidas listas antiguas que usaban aroma/presentación. */
function restoreItem(i: StoredItem): QuoteItem | null {
  if (!i || typeof i.productId !== "string" || typeof i.name !== "string") return null;
  const option = cleanText(i.option ?? i.aroma ?? i.presentation);
  const optionLabel = cleanText(
    i.optionLabel ?? (i.aroma ? "Aroma" : i.presentation ? "Presentación" : ""),
  );
  return {
    key: makeKey(i.productId, option),
    productId: i.productId,
    name: i.name,
    brand: i.brand,
    price: typeof i.price === "number" ? i.price : null,
    optionLabel,
    option,
    quantity: clampQuantity(Number(i.quantity)),
  };
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [notes, setNotes] = useState("");
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          items?: StoredItem[] | undefined;
          notes?: string | undefined;
        };
        if (Array.isArray(parsed.items)) {
          setItems(parsed.items.map(restoreItem).filter((i): i is QuoteItem => i !== null));
        }
        if (typeof parsed.notes === "string") setNotes(parsed.notes.slice(0, 600));
      }
    } catch {
      /* lista dañada: se ignora */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, notes }));
    } catch {
      /* almacenamiento lleno o bloqueado */
    }
  }, [items, notes, hydrated]);

  const add = useCallback((p: Product, opts: AddOptions = {}) => {
    if (!canAddToCart(p)) {
      toast.error(`${p.name} no está disponible en este momento`);
      return;
    }
    const option = p.variantLabel ? cleanText(opts.option) : "";
    if (hasFixedVariants(p) && !isValidVariant(p, option)) {
      toast.error(`Selecciona una opción disponible para ${p.name}`);
      return;
    }
    if (!isVariantAvailable(p, option)) {
      toast.error(`${option} de ${p.name} está agotado`);
      return;
    }
    const qty = clampQuantity(opts.quantity ?? 1);
    const key = makeKey(p.id, option);
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: clampQuantity(i.quantity + qty) } : i,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: p.id,
          name: p.name,
          brand: p.brand,
          price: p.price,
          optionLabel: p.variantLabel ?? "",
          option,
          quantity: qty,
        },
      ];
    });
    toast.success(`${p.name} se agregó al carrito`);
  }, []);

  const update = useCallback<QuoteContextValue["update"]>((key, patch) => {
    setItems((prev) =>
      prev.map((i) =>
        i.key === key
          ? {
              ...i,
              ...(patch.option !== undefined ? { option: patch.option.slice(0, 120) } : {}),
              ...(patch.quantity !== undefined ? { quantity: clampQuantity(patch.quantity) } : {}),
            }
          : i,
      ),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
    toast("Producto eliminado del carrito");
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setNotes("");
  }, []);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      notes,
      open,
      setOpen,
      setNotes: (v) => setNotes(v.slice(0, 600)),
      add,
      update,
      remove,
      clear,
    }),
    [items, notes, open, add, update, remove, clear],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote debe usarse dentro de QuoteProvider");
  return ctx;
}
