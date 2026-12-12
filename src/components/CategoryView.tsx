"use client";

import { byCategory, categories } from "@/data/menu";
import { useStore } from "@/lib/store";
import { sortProducts } from "./Home";
import { CartBar, PageHeader, ProductCard } from "./ui";

export default function CategoryView({ slug }: { slug: string }) {
  const { sort } = useStore();
  const cat = categories.find((c) => c.slug === slug)!;
  const items = sortProducts(byCategory(slug), sort);
  return (
    <>
      <PageHeader title={cat.name} />
      <div className="grid grid-cols-2 gap-3 bg-white px-3 pt-3 pb-6 md:bg-page">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <CartBar variant="category" />
    </>
  );
}
