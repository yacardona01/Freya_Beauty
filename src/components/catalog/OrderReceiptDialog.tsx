import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SITE } from "@/config/site";
import type { QuoteItem } from "@/context/quote";
import { formatPrice } from "@/lib/format";

interface OrderReceiptDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: QuoteItem[];
  notes: string;
  orderNumber: string;
  createdAt: Date;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPrintableReceiptHtml({
  items,
  notes,
  orderNumber,
  createdAt,
  logoUrl,
}: {
  items: QuoteItem[];
  notes: string;
  orderNumber: string;
  createdAt: Date;
  logoUrl: string;
}): string {
  const allPriced =
    items.length > 0 && items.every((i) => typeof i.price === "number" && i.price > 0);
  const total = allPriced
    ? items.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0)
    : null;
  const formattedDate = new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(createdAt);

  const rowsHtml = items
    .map((item) => {
      const unit = formatPrice(item.price) ?? "Por confirmar";
      const sub =
        typeof item.price === "number"
          ? (formatPrice(item.price * item.quantity) ?? "Por confirmar")
          : "Por confirmar";
      const meta = [
        item.brand,
        item.option ? `${item.optionLabel || "Opción"}: ${item.option}` : null,
      ]
        .filter(Boolean)
        .join(" · ");

      return `
        <tr>
          <td>
            <div class="prod-name">${escapeHtml(item.name)}</div>
            ${meta ? `<div class="prod-meta">${escapeHtml(meta)}</div>` : ""}
          </td>
          <td class="center">${item.quantity}</td>
          <td class="right muted">${escapeHtml(unit)}</td>
          <td class="right bold">${escapeHtml(sub)}</td>
        </tr>`;
    })
    .join("");

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>Comprobante ${escapeHtml(orderNumber)} - ${escapeHtml(SITE.name)}</title>
    <style>
      @page { size: auto; margin: 14mm; }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
        color: #2b1d21;
        background: #ffffff;
        padding: 8px;
      }
      .receipt {
        max-width: 680px;
        margin: 0 auto;
        border: 1px solid #ead8dd;
        border-radius: 18px;
        padding: 24px;
      }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        border-bottom: 1px solid #ead8dd;
        padding-bottom: 16px;
      }
      .brand { display: flex; align-items: center; gap: 12px; }
      .brand img {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        object-fit: cover;
        border: 1px solid #ead8dd;
      }
      .brand h1 { margin: 0; font-size: 24px; color: #2b1d21; }
      .brand p { margin: 3px 0 0; font-size: 12px; color: #6e5a60; }
      .meta {
        background: #fdf6f8;
        border: 1px solid #ead8dd;
        border-radius: 12px;
        padding: 8px 12px;
        text-align: right;
        font-size: 12px;
      }
      .meta .tag {
        text-transform: uppercase;
        letter-spacing: 0.06em;
        font-size: 10px;
        color: #9e6b3b;
        font-weight: 600;
      }
      .meta .num { font-family: monospace; font-weight: 700; margin: 2px 0; }
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 18px;
        border: 1px solid #ead8dd;
        border-radius: 12px;
        overflow: hidden;
        font-size: 13px;
      }
      th {
        background: #fdf6f8;
        color: #6e5a60;
        font-weight: 600;
        text-align: left;
        padding: 10px 12px;
        border-bottom: 1px solid #ead8dd;
      }
      td {
        padding: 10px 12px;
        border-bottom: 1px solid #f3e8eb;
        vertical-align: top;
      }
      tr:last-child td { border-bottom: none; }
      .prod-name { font-weight: 600; }
      .prod-meta { font-size: 11px; color: #6e5a60; margin-top: 2px; }
      .center { text-align: center; }
      .right { text-align: right; }
      .muted { color: #6e5a60; }
      .bold { font-weight: 600; }
      .summary {
        margin-top: 16px;
        background: #fdf6f8;
        border: 1px solid #ead8dd;
        border-radius: 12px;
        padding: 14px 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
      }
      .summary-label { font-size: 11px; color: #6e5a60; }
      .summary-total { font-size: 24px; font-weight: 700; color: #9c4a62; margin-top: 2px; }
      .footer {
        margin-top: 16px;
        text-align: center;
        font-size: 11px;
        color: #6e5a60;
      }
    </style>
  </head>
  <body>
    <div class="receipt">
      <div class="header">
        <div class="brand">
          <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(SITE.name)}" />
          <div>
            <h1>${escapeHtml(SITE.name)}</h1>
            <p>Girardot - Cundinamarca · ${escapeHtml(SITE.instagram.handle)}</p>
          </div>
        </div>
        <div class="meta">
          <div class="tag">Comprobante de pedido</div>
          <div class="num">${escapeHtml(orderNumber)}</div>
          <div class="muted">${escapeHtml(formattedDate)}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th class="center">Cant.</th>
            <th class="right">Unit.</th>
            <th class="right">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="summary">
        <div>
          <div class="summary-label">Observaciones</div>
          <div>${escapeHtml(notes.trim() || "Ninguna")}</div>
        </div>
        <div class="right">
          <div class="summary-label">Total a pagar</div>
          <div class="summary-total">${escapeHtml(total !== null ? (formatPrice(total) ?? "Por confirmar") : "Por confirmar")}</div>
        </div>
      </div>

      <p class="footer">
        Comprobante informativo sujeto a confirmación de pago y entrega por WhatsApp. ¡Gracias por elegir ${escapeHtml(SITE.name)}!
      </p>
    </div>
  </body>
</html>`;
}

function printIsolatedReceipt(html: string) {
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    iframe.remove();
    return;
  }

  let printed = false;
  const triggerPrint = () => {
    if (printed) return;
    printed = true;
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => iframe.remove(), 1500);
  };

  iframe.onload = () => setTimeout(triggerPrint, 150);
  doc.open();
  doc.write(html);
  doc.close();
  setTimeout(triggerPrint, 450);
}

export function OrderReceiptDialog({
  open,
  onOpenChange,
  items,
  notes,
  orderNumber,
  createdAt,
}: OrderReceiptDialogProps) {
  const allPriced =
    items.length > 0 && items.every((i) => typeof i.price === "number" && i.price > 0);
  const total = allPriced
    ? items.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0)
    : null;

  const formattedDate = new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(createdAt);

  const handlePrint = () => {
    const logoUrl = `${window.location.origin}/favicon.png`;
    const html = buildPrintableReceiptHtml({ items, notes, orderNumber, createdAt, logoUrl });
    printIsolatedReceipt(html);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-xl overflow-y-auto rounded-3xl p-0">
        <div className="space-y-5 bg-card p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/favicon.png"
                alt={`Logo ${SITE.name}`}
                className="h-14 w-14 rounded-full border border-border object-cover shadow-sm"
              />
              <div>
                <DialogTitle className="font-display text-3xl font-semibold text-foreground">
                  {SITE.name}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Girardot - Cundinamarca · {SITE.instagram.handle}
                </DialogDescription>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-secondary/40 px-3.5 py-2 text-left sm:text-right">
              <p className="font-caps text-[10px] font-medium text-gold">Comprobante de pedido</p>
              <p className="font-mono text-xs font-semibold text-foreground">{orderNumber}</p>
              <p className="text-[11px] text-muted-foreground">{formattedDate}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3.5 py-2.5 font-medium">Producto</th>
                  <th className="px-2.5 py-2.5 text-center font-medium">Cant.</th>
                  <th className="px-3 py-2.5 text-right font-medium">Unit.</th>
                  <th className="px-3.5 py-2.5 text-right font-medium">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-background">
                {items.map((item) => {
                  const unit = formatPrice(item.price);
                  const sub =
                    typeof item.price === "number" ? formatPrice(item.price * item.quantity) : null;
                  return (
                    <tr key={item.key}>
                      <td className="px-3.5 py-2.5">
                        <p className="font-medium text-foreground">{item.name}</p>
                        {(item.brand || item.option) && (
                          <p className="text-xs text-muted-foreground">
                            {[
                              item.brand,
                              item.option
                                ? `${item.optionLabel || "Opción"}: ${item.option}`
                                : null,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </td>
                      <td className="px-2.5 py-2.5 text-center text-foreground">{item.quantity}</td>
                      <td className="px-3 py-2.5 text-right text-muted-foreground">
                        {unit ?? "Por confirmar"}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-medium text-foreground">
                        {sub ?? "Por confirmar"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-secondary/30 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Observaciones</p>
              <p className="text-sm text-foreground">{notes.trim() || "Ninguna"}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs font-medium text-muted-foreground">Total a pagar</p>
              <p className="font-display text-3xl font-semibold text-primary">
                {total !== null ? formatPrice(total) : "Por confirmar"}
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Comprobante informativo sujeto a confirmación de pago y entrega por WhatsApp. ¡Gracias
            por elegir {SITE.name}!
          </p>

          <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cerrar
            </Button>
            <Button type="button" variant="hero" onClick={handlePrint}>
              <Printer className="h-4 w-4" /> Imprimir / Guardar PDF
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
