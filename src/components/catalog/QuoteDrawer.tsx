import { FileText, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useQuote } from "@/context/quote";
import { useCatalog } from "@/context/catalog";
import { formatPrice } from "@/lib/format";
import { buildQuoteMessage, whatsappUrl } from "@/lib/whatsapp";
import { hasFixedVariants, isVariantAvailable, variantSelectionPrompt } from "@/data/products";
import { WhatsAppIcon } from "@/components/site/icons";
import { toast } from "sonner";
import { OrderReceiptDialog } from "./OrderReceiptDialog";

function makeOrderNumber(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `FB-${y}${m}${d}-${rand}`;
}

export function QuoteDrawer() {
  const { items, open, setOpen, update, remove, notes, setNotes, clear, count } = useQuote();
  const { products } = useCatalog();
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [receiptMeta, setReceiptMeta] = useState(() => ({
    orderNumber: makeOrderNumber(new Date()),
    createdAt: new Date(),
  }));

  const openReceipt = () => {
    const now = new Date();
    setReceiptMeta({ orderNumber: makeOrderNumber(now), createdAt: now });
    setReceiptOpen(true);
  };
  const message = buildQuoteMessage(items, notes);
  const href = whatsappUrl(message);
  // El total solo se muestra cuando todos los productos tienen precio confirmado.
  const total =
    items.length > 0 && items.every((i) => i.price != null)
      ? items.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0)
      : null;
  const missingVariant = items.some((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product
      ? (hasFixedVariants(product) && !product.variants?.includes(item.option)) ||
          !isVariantAvailable(product, item.option)
      : false;
  });

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 bg-background p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border p-5 text-left">
          <SheetTitle className="font-display text-3xl">Carrito</SheetTitle>
          <SheetDescription>
            {count > 0
              ? `${count} ${count === 1 ? "producto" : "productos"} seleccionados`
              : "Tu carrito está vacío"}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-primary">
              <ShoppingCart className="h-7 w-7" />
            </div>
            <p className="text-muted-foreground">
              Explora el catálogo y agrega los productos que te encantan.
            </p>
            <Button asChild variant="hero" size="xl" onClick={() => setOpen(false)}>
              <Link to="/catalogo">Explorar catálogo</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                const variants = product?.variants ?? [];
                const variantUnavailable = product
                  ? !isVariantAvailable(product, item.option)
                  : false;
                return (
                  <li key={item.key} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display text-lg font-semibold leading-tight">
                          {item.name}
                        </p>
                        {item.brand && (
                          <p className="text-xs text-muted-foreground">{item.brand}</p>
                        )}
                        {formatPrice(item.price) && (
                          <p className="mt-1 text-sm text-primary">
                            {formatPrice(item.price)}
                            {item.quantity > 1 && item.price != null && (
                              <span className="ml-2 text-xs text-muted-foreground">
                                · Subtotal: {formatPrice(item.price * item.quantity)}
                              </span>
                            )}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 rounded-full text-muted-foreground hover:text-destructive"
                        onClick={() => remove(item.key)}
                        aria-label={`Eliminar ${item.name}`}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                    {item.optionLabel &&
                      (variants.length > 0 ? (
                        item.option && variants.includes(item.option) ? (
                          <p className="mt-3 text-sm">
                            <span className="text-muted-foreground">{item.optionLabel}:</span>{" "}
                            {item.option}
                            {variantUnavailable && (
                              <span className="ml-1 font-medium text-destructive">(Agotado)</span>
                            )}
                          </p>
                        ) : (
                          <select
                            aria-label={item.optionLabel}
                            value={item.option}
                            onChange={(e) => update(item.key, { option: e.target.value })}
                            className="mt-3 h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
                          >
                            <option value="" disabled>
                              {variantSelectionPrompt(product?.variantLabel)}
                            </option>
                            {variants.map((variant) => (
                              <option
                                key={variant}
                                value={variant}
                                disabled={product ? !isVariantAvailable(product, variant) : false}
                              >
                                {variant}
                                {product && !isVariantAvailable(product, variant)
                                  ? " (Agotado)"
                                  : ""}
                              </option>
                            ))}
                          </select>
                        )
                      ) : (
                        <Input
                          aria-label={item.optionLabel}
                          placeholder={`${item.optionLabel} (opcional)`}
                          value={item.option}
                          maxLength={120}
                          onChange={(e) => update(item.key, { option: e.target.value })}
                          className="mt-3 h-9 rounded-lg text-sm"
                        />
                      ))}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Cantidad</span>
                      <div className="flex items-center rounded-full border border-border">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => update(item.key, { quantity: item.quantity - 1 })}
                          aria-label="Disminuir cantidad"
                        >
                          <Minus />
                        </Button>
                        <Input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={99}
                          aria-label={`Cantidad de ${item.name}`}
                          value={item.quantity}
                          onChange={(e) => update(item.key, { quantity: Number(e.target.value) })}
                          className="h-8 w-12 border-0 bg-transparent p-0 text-center shadow-none focus-visible:ring-0"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => update(item.key, { quantity: item.quantity + 1 })}
                          aria-label="Aumentar cantidad"
                        >
                          <Plus />
                        </Button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-3 border-t border-border bg-card p-5">
              {total !== null && (
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="font-display text-2xl font-semibold text-primary">
                    {formatPrice(total)}
                  </span>
                </div>
              )}
              <label className="block text-sm font-medium" htmlFor="quote-notes">
                Observaciones
              </label>
              <Textarea
                id="quote-notes"
                value={notes}
                maxLength={600}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. horario de entrega, aromas alternativos…"
                className="min-h-20 rounded-xl"
              />
              {missingVariant ? (
                <Button variant="whatsapp" size="xl" className="w-full" disabled>
                  <WhatsAppIcon /> Revisa las opciones agotadas o completa las selecciones
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button asChild variant="whatsapp" size="xl" className="w-full">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        toast.success("Abriendo WhatsApp con tu pedido y generando comprobante");
                        setOpen(false);
                        openReceipt();
                      }}
                    >
                      <WhatsAppIcon /> Enviar pedido por WhatsApp
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="soft"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      setOpen(false);
                      openReceipt();
                    }}
                  >
                    <FileText className="h-4 w-4" /> Ver / Descargar comprobante
                  </Button>
                </div>
              )}
              <button
                type="button"
                onClick={clear}
                className="w-full text-center text-xs text-muted-foreground underline-offset-4 hover:text-destructive hover:underline"
              >
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
      <OrderReceiptDialog
        open={receiptOpen}
        onOpenChange={setReceiptOpen}
        items={items}
        notes={notes}
        orderNumber={receiptMeta.orderNumber}
        createdAt={receiptMeta.createdAt}
      />
    </>
  );
}
