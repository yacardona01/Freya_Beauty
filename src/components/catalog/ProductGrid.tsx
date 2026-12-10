import { useState } from "react";
import type { CategoryId } from "@/data/categories";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { ProductDetailDialog } from "./ProductDetailDialog";

export function ProductGrid({
  products,
  displayCategory,
}: {
  products: Product[];
  displayCategory?: CategoryId | undefined;
}) {
  const [selected, setSelected] = useState<Product | null>(null);
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p, i) => {
          const displayProduct =
            displayCategory && p.category !== displayCategory
              ? { ...p, category: displayCategory }
              : p;
          return (
            <div
              key={p.id}
              className="animate-rise"
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
            >
              <ProductCard product={displayProduct} onDetails={setSelected} />
            </div>
          );
        })}
      </div>
      <ProductDetailDialog product={selected} onOpenChange={(o) => !o && setSelected(null)} />
    </>
  );
}
