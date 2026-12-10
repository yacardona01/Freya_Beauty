import type { CategoryId } from "@/data/categories";
import type { Gender } from "@/data/products";
import { CatalogView } from "@/components/catalog/CatalogView";
import { EncargoSection } from "./EncargoSection";
import { PageHero } from "./PageHero";

export function CatalogPage(props: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string | undefined;
  lockedCategory?: CategoryId | undefined;
  lockedGender?: Gender | undefined;
  initialCategory?: CategoryId | undefined;
  /** Solo la página principal del catálogo muestra "Productos por encargo". */
  showEncargo?: boolean | undefined;
}) {
  const { eyebrow, title, text, image, showEncargo, ...catalog } = props;
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} text={text} image={image} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <CatalogView
          key={`${catalog.lockedCategory}-${catalog.lockedGender}-${catalog.initialCategory}`}
          {...catalog}
        />
      </div>
      {showEncargo && (
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
          <EncargoSection />
        </div>
      )}
    </>
  );
}
