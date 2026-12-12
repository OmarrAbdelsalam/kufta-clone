import { notFound } from "next/navigation";
import { categories } from "@/data/menu";
import CategoryView from "@/components/CategoryView";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  return <CategoryView slug={slug} />;
}
