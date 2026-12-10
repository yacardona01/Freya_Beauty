import { Eye, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCategory } from "@/data/categories";
import {
  AVAILABILITY_LABEL,
  canAddToCart,
  hasFixedVariants,
  hasPromoPrice,
  productImages,
  promoDiscountPercent,
  usesReferenceImage,
  type Product,
} from "@/data/products";
import { useQuote } from "@/context/quote";
import { formatPrice } from "@/lib/format";
import { buildSingleProductMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/icons";
import { cn } from "@/lib/utils";

export function AvailabilityBadge({
  value,
  className,
}: {
  value: Product["availability"];
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-medium",
        value === "disponible" && "bg-success/12 text-success",
        value === "agotado" && "bg-destructive/10 text-destructive",
        value === "vuelve-pronto" && "bg-gold/15 text-gold",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {AVAILABILITY_LABEL[value]}
    </span>
  );
}

/** Texto del botón principal según el estado de inventario. */
export function cartButtonLabel(p: Product): string {
  if (p.availability === "agotado") return "Agotado temporalmente";
  if (p.availability === "vuelve-pronto") return "Vuelve pronto";
  return "Agregar al carrito";
}

export function ProductCard({
  product,
  onDetails,
}: {
  product: Product;
  onDetails: (p: Product) => void;
}) {
  const { add } = useQuote();
  const img = productImages(product)[0];
  const isRef = usesReferenceImage(product);
  const available = canAddToCart(product);
  const fixedVariants = hasFixedVariants(product);
  const price = formatPrice(product.price);
  const originalPrice = hasPromoPrice(product) ? formatPrice(product.originalPrice) : null;
  const discountPct = promoDiscountPercent(product);
  const promoBadge =
    product.promo || discountPct
      ? `${product.promo ?? "Promoción"}${discountPct ? ` · -${discountPct}%` : ""}`
      : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1">
      <button
        type="button"
        onClick={() => onDetails(product)}
        className="relative block aspect-square overflow-hidden bg-muted text-left"
        aria-label={`Ver detalles de ${product.name}`}
      >
        <img
          src={img}
          alt={product.name}
          loading="lazy"
          width={720}
          height={720}
          className={cn("h-full w-full object-contain", !available && "opacity-70 saturate-50")}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[0.68rem] font-medium text-primary-foreground">
              Nuevo
            </span>
          )}
          {promoBadge && (
            <span className="rounded-full bg-gold px-2.5 py-1 text-[0.68rem] font-medium text-primary-foreground">
              {promoBadge}
            </span>
          )}
        </div>
        {!available && (
          <AvailabilityBadge
            value={product.availability}
            className="absolute right-3 top-3 bg-card/90 backdrop-blur"
          />
        )}
        {isRef && (
          <span className="absolute bottom-3 left-3 rounded-full bg-card/85 px-2.5 py-1 text-[0.65rem] text-muted-foreground backdrop-blur">
            Imagen de referencia
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-caps text-[0.6rem] text-gold">{getCategory(product.category).name}</p>
        <h3 className="mt-2 text-2xl leading-tight text-foreground">{product.name}</h3>
        {product.brand && (
          <p className="mt-1 text-xs text-muted-foreground">Marca: {product.brand}</p>
        )}
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          {price && (
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-xl font-semibold text-primary">{price}</span>
              {originalPrice && (
                <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
              )}
            </div>
          )}
          <AvailabilityBadge value={product.availability} />
        </div>
        <div className="mt-auto space-y-2 pt-5">
          <Button
            variant="hero"
            className="h-10 w-full"
            onClick={() => (fixedVariants ? onDetails(product) : add(product))}
            disabled={!available}
          >
            {available && (fixedVariants ? <Eye /> : <ShoppingCart />)}{" "}
            {available && fixedVariants
              ? `Elegir ${product.variantLabel?.toLowerCase() ?? "opción"}`
              : cartButtonLabel(product)}
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="soft" className="h-10" onClick={() => onDetails(product)}>
              <Eye /> Ver detalles
            </Button>
            {fixedVariants ? (
              <Button
                variant="soft"
                className="h-10 text-whatsapp"
                onClick={() => onDetails(product)}
                aria-label={`Pedir ${product.name} por WhatsApp`}
              >
                <WhatsAppIcon /> Pedir
              </Button>
            ) : (
              <Button asChild variant="soft" className="h-10 text-whatsapp">
                <a
                  href={whatsappUrl(
                    buildSingleProductMessage({
                      name: product.name,
                      brand: product.brand,
                      quantity: 1,
                      price: product.price,
                    }),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pedir ${product.name} por WhatsApp`}
                >
                  <WhatsAppIcon /> Pedir
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
