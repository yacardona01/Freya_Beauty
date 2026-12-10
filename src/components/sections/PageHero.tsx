import { Sparkles } from "@/components/site/Sparkles";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string | undefined;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-blush-gradient">
      <Sparkles />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr] md:py-16">
        <div className="animate-rise">
          <p className="font-caps text-xs text-gold">{eyebrow}</p>
          <h1 className="mt-3 text-5xl text-foreground sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{text}</p>
        </div>
        {image && (
          <img
            src={image}
            alt=""
            width={720}
            height={720}
            className="hidden aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card md:block"
          />
        )}
      </div>
    </section>
  );
}
