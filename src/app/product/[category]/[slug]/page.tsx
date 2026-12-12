import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/menu";
import ProductView from "@/components/ProductView";

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();
  return <ProductView id={product.id} />;
}
