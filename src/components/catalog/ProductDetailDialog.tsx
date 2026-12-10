import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCategory } from "@/data/categories";
import {
  GENDER_LABEL,
  canAddToCart,
  hasFixedVariants,
  hasPromoPrice,
  isValidVariant,
  isVariantAvailable,
  productImages,
  promoDiscountPercent,
  usesReferenceImage,
  variantSelectionPrompt,
  type Product,
} from "@/data/products";
import { useQuote } from "@/context/quote";
import { formatPrice } from "@/lib/format";
import { buildSingleProductMessage, clampQuantity, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/icons";
import { AvailabilityBadge, cartButtonLabel } from "./ProductCard";
import { cn } from "@/lib/utils";

export function ProductDetailDialog({
  product,
  onOpenChange,
}: {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { add, setOpen } = useQuote();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState("");

  useEffect(() => {
    setActive(0);
    setQty(1);
    setVariant("");
  }, [product?.id]);

  if (!product) return null;
  const images = productImages(product);
  const label = product.variantLabel;
  const option = label ? variant : "";
  const fixedVariants = hasFixedVariants(product);
  const selectionReady = isValidVariant(product, option);
  const selectedVariantAvailable = isVariantAvailable(product, option);
  const selectionPrompt = variantSelectionPrompt(label);
  const available = canAddToCart(product);
  const price = formatPrice(product.price);
  const originalPrice = hasPromoPrice(product) ? formatPrice(product.originalPrice) : null;
  const discountPct = promoDiscountPercent(product);

  return (
    <Dialog open={!!product} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-y-auto rounded-3xl border-border bg-card p-0 sm:rounded-3xl">
        <div className="grid md:grid-cols-2">
          <div className="bg-muted p-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <img
                src={images[active]}
                alt={product.name}
                width={720}
                height={720}
                className="h-full w-full object-contain"
              />
              {usesReferenceImage(product) && (
                <span className="absolute bottom-3 left-3 rounded-full bg-card/85 px-2.5 py-1 text-[0.65rem] text-muted-foreground">
                  Imagen de referencia
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {images.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Ver foto ${i + 1}`}
                    className={cn(
                      "h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-muted",
                      i === active ? "border-primary" : "border-transparent",
                    )}
                  >
                    <img src={src} alt="" className="h-full w-full object-contain" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <p className="font-caps text-[0.62rem] text-gold">
              {getCategory(product.category).name} · {product.line}
            </p>
            <DialogTitle className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              {product.name}
            </DialogTitle>
            <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </DialogDescription>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Marca</dt>
                <dd className="font-medium">{product.brand ?? "Por confirmar"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Para</dt>
                <dd className="font-medium">{GENDER_LABEL[product.gender]}</dd>
              </div>
              {price && (
                <div>
                  <dt className="text-muted-foreground">Precio</dt>
                  <dd className="flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-xl font-semibold text-primary">{price}</span>
                    {originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {originalPrice}
                      </span>
                    )}
                    {(product.promo || discountPct) && (
                      <span className="rounded-full bg-gold/15 px-2 py-0.5 text-xs font-medium text-gold">
                        {product.promo ?? "Promoción"}
                        {discountPct ? ` -${discountPct}%` : ""}
                      </span>
                    )}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">Disponibilidad</dt>
                <dd className="mt-1">
                  <AvailabilityBadge value={product.availability} />
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-4">
              {label && (
                <div className="space-y-1.5">
                  <Label htmlFor="variant">
                    {label} que deseas {fixedVariants ? "(obligatorio)" : "(opcional)"}
                  </Label>
                  {fixedVariants ? (
                    <select
                      id="variant"
                      value={variant}
                      required
                      onChange={(e) => setVariant(e.target.value)}
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="">{selectionPrompt}</option>
                      {product.variants?.map((v) => (
                        <option key={v} value={v} disabled={!isVariantAvailable(product, v)}>
                          {v}
                          {!isVariantAvailable(product, v) ? " (Agotado)" : ""}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id="variant"
                      value={variant}
                      maxLength={120}
                      onChange={(e) => setVariant(e.target.value)}
                      placeholder={`Escribe el ${label.toLowerCase()} que buscas`}
                      className="h-10 rounded-xl"
                    />
                  )}
                </div>
              )}
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Cantidad</span>
                <div className="flex items-center rounded-full border border-border">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQty((q) => clampQuantity(q - 1))}
                    aria-label="Disminuir cantidad"
                  >
                    <Minus />
                  </Button>
                  <span className="w-8 text-center font-medium" aria-live="polite">
                    {qty}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQty((q) => clampQuantity(q + 1))}
                    aria-label="Aumentar cantidad"
                  >
                    <Plus />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
              <Button
                variant="hero"
                size="xl"
                disabled={!available || !selectionReady || !selectedVariantAvailable}
                onClick={() => {
                  add(product, { option, quantity: qty });
                  onOpenChange(false);
                  setOpen(true);
                }}
              >
                {available && <ShoppingCart />}{" "}
                {!selectionReady
                  ? selectionPrompt
                  : !selectedVariantAvailable
                    ? "Agotado"
                    : cartButtonLabel(product)}
              </Button>
              {selectionReady && selectedVariantAvailable ? (
                <Button asChild variant="whatsapp" size="xl">
                  <a
                    href={whatsappUrl(
                      buildSingleProductMessage({
                        name: product.name,
                        brand: product.brand,
                        optionLabel: label,
                        option,
                        quantity: qty,
                        price: product.price,
                      }),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon /> Pedir por WhatsApp
                  </a>
                </Button>
              ) : (
                <Button variant="whatsapp" size="xl" disabled>
                  <WhatsAppIcon /> {selectedVariantAvailable ? selectionPrompt : "Agotado"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
