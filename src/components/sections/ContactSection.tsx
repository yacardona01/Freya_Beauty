import { Facebook, Instagram, MapPin, MessageCircleHeart } from "lucide-react";
import { SITE, facebookHref } from "@/config/site";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/Sparkles";

const cardCls =
  "group flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-1";

export function ContactSection() {
  return (
    <section id="contacto" className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow="Hablemos"
        title="Contacto"
        text="Te atendemos de forma personalizada por WhatsApp. Escríbenos y con gusto te ayudamos a elegir."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href={whatsappUrl(GENERAL_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className={cardCls}
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground">
            <WhatsAppIcon className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl font-semibold">WhatsApp</span>
            <span className="block text-sm text-muted-foreground">{SITE.whatsappDisplay}</span>
          </span>
        </a>
        <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer" className={cardCls}>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-gradient text-primary-foreground">
            <Instagram className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl font-semibold">Instagram</span>
            <span className="block text-sm text-muted-foreground">{SITE.instagram.handle}</span>
          </span>
        </a>
        <a href={facebookHref()} target="_blank" rel="noopener noreferrer" className={cardCls}>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
            <Facebook className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl font-semibold">Facebook</span>
            <span className="block text-sm text-muted-foreground">{SITE.facebook.name}</span>
          </span>
        </a>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-3xl border border-border bg-muted/60 p-5">
          <MapPin className="h-6 w-6 shrink-0 text-gold" />
          <div>
            <p className="font-medium">Ubicación</p>
            <p className="text-sm text-muted-foreground">
              {SITE.location} · Emprendimiento virtual con entregas a domicilio
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-3xl border border-border bg-muted/60 p-5">
          <MessageCircleHeart className="h-6 w-6 shrink-0 text-gold" />
          <div>
            <p className="font-medium">Atención personalizada</p>
            <p className="text-sm text-muted-foreground">
              Cotiza sin registrarte: elige tus productos y envíanos tu lista por WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
