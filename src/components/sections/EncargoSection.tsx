import { CheckCircle2, PackageSearch } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildEncargoMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/icons";
import { SectionHeading, Sparkles } from "@/components/site/Sparkles";

const schema = z.object({
  product: z
    .string()
    .trim()
    .min(2, "Escribe el nombre del producto")
    .max(120, "Máximo 120 caracteres"),
  brand: z.string().trim().max(80, "Máximo 80 caracteres"),
  details: z.string().trim().max(600, "Máximo 600 caracteres"),
});

const CONDITIONS = [
  "Se requiere un anticipo del 50% para confirmar el pedido.",
  "Los productos por encargo pueden tardar algunos días en llegar.",
  "Los pedidos se realizan de forma agrupada para ofrecer un costo de envío más conveniente.",
  "La disponibilidad debe confirmarse antes de aceptar el encargo.",
];

export function EncargoSection() {
  const [values, setValues] = useState({ product: "", brand: "", details: "" });
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    setError(null);
    window.open(whatsappUrl(buildEncargoMessage(parsed.data)), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="encargos"
      className="relative overflow-hidden rounded-[2.5rem] border border-border bg-blush-gradient px-5 py-14 sm:px-10"
    >
      <Sparkles />
      <SectionHeading eyebrow="Productos por encargo" title="¿No encuentras lo que buscas?" />
      <div className="relative mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-2">
        <div>
          <p className="leading-relaxed text-foreground/85">
            En Freya Beauty también realizamos encargos de algunos productos específicos. Si buscas
            un artículo que no aparece en nuestro catálogo, puedes consultarnos y revisaremos si es
            posible conseguirlo.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Ten presente que no todos los productos están disponibles por encargo, ya que dependen
            de la disponibilidad de nuestros proveedores.
          </p>
          <ul className="mt-6 space-y-3">
            {CONDITIONS.map((c) => (
              <li key={c} className="flex gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" /> {c}
              </li>
            ))}
          </ul>
        </div>
        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-3xl border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-secondary text-primary">
              <PackageSearch className="h-5 w-5" />
            </div>
            <p className="font-display text-2xl font-semibold">Cuéntanos qué buscas</p>
          </div>
          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="enc-product">Nombre del producto *</Label>
              <Input
                id="enc-product"
                value={values.product}
                maxLength={120}
                onChange={(e) => setValues((v) => ({ ...v, product: e.target.value }))}
                className="h-11 rounded-xl"
                aria-invalid={!!error}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="enc-brand">Marca</Label>
              <Input
                id="enc-brand"
                value={values.brand}
                maxLength={80}
                onChange={(e) => setValues((v) => ({ ...v, brand: e.target.value }))}
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="enc-details">Detalles adicionales</Label>
              <Textarea
                id="enc-details"
                value={values.details}
                maxLength={600}
                onChange={(e) => setValues((v) => ({ ...v, details: e.target.value }))}
                placeholder="Tamaño, aroma, tono, referencia…"
                className="min-h-24 rounded-xl"
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" variant="whatsapp" size="xl" className="w-full">
              <WhatsAppIcon /> Consultar producto por encargo
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
