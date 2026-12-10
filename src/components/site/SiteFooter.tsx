import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin } from "lucide-react";
import { SITE, facebookHref } from "@/config/site";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/whatsapp";
import { NAV_ITEMS } from "./SiteHeader";
import { WhatsAppIcon } from "./icons";
import { RibbonDivider } from "./Sparkles";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-blush-gradient">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img
            src="/favicon.png"
            alt="Logo de Freya Beauty"
            width={120}
            height={120}
            loading="lazy"
            className="h-28 w-28 rounded-full object-cover shadow-soft"
          />
          <p className="mt-4 font-display text-2xl italic text-secondary-foreground">
            {SITE.slogan}
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Productos de belleza, cuidado personal y fragancias para hombres y mujeres.
          </p>
        </div>
        <div>
          <h3 className="font-caps text-xs text-gold">Navegación</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV_ITEMS.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-foreground/80 hover:text-primary">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-caps text-xs text-gold">Contacto</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                className="flex items-center gap-2 hover:text-primary"
                href={whatsappUrl(GENERAL_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" /> {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-2 hover:text-primary"
                href={SITE.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-4 w-4" /> {SITE.instagram.handle}
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-2 hover:text-primary"
                href={facebookHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-4 w-4" /> {SITE.facebook.name}
              </a>
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> {SITE.locationShort}
            </li>
          </ul>
        </div>
      </div>
      <RibbonDivider />
      <p className="py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Freya Beauty · Cotizaciones y ventas por WhatsApp ·{" "}
        <Link to="/admin" className="underline-offset-4 hover:text-primary hover:underline">
          Administración
        </Link>
      </p>
    </footer>
  );
}
