import { Link } from "@tanstack/react-router";
import { Menu, MapPin, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SITE } from "@/config/site";
import { useQuote } from "@/context/quote";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";

export const NAV_ITEMS = [
  { to: "/", label: "Inicio" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/hombre", label: "Hombre" },
  { to: "/cuidado-facial", label: "Cuidado facial" },
  { to: "/cuidado-capilar", label: "Cuidado capilar" },
  { to: "/fragancias", label: "Fragancias" },
  { to: "/contacto", label: "Contacto" },
] as const;

function QuoteButton() {
  const { count, setOpen } = useQuote();
  return (
    <Button
      variant="soft"
      size="default"
      onClick={() => setOpen(true)}
      aria-label={`Ver carrito, ${count} productos`}
      className="relative h-10 px-3 sm:px-4"
    >
      <ShoppingCart />
      <span className="hidden sm:inline">Carrito</span>
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[0.68rem] font-semibold text-primary-foreground">
          {count}
        </span>
      )}
    </Button>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="hidden bg-secondary/70 text-secondary-foreground sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <span className="font-caps text-[0.65rem]">{SITE.slogan}</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {SITE.locationShort} · Entregas a domicilio
          </span>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:flex lg:justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Principal">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-secondary-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="whatsapp" className="hidden h-10 md:inline-flex">
            <a href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp
            </a>
          </Button>
          <QuoteButton />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full xl:hidden"
                aria-label="Abrir menú"
              >
                <Menu className="!size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm bg-background">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Menú</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Menú móvil">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: true }}
                    className="rounded-xl px-4 py-3 text-base text-foreground transition-colors hover:bg-secondary data-[status=active]:bg-secondary data-[status=active]:font-medium"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Button asChild variant="whatsapp" size="xl" className="mt-6 w-full">
                <a href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Escríbenos por WhatsApp
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
