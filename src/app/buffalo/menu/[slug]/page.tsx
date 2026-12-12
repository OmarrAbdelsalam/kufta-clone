import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BuffaloMenu from "@/templates/buffalo/Menu";
import { getItem, items } from "@/templates/buffalo/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  return { title: item ? `${item.name} | بافلو برجر` : "بافلو برجر" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getItem(slug)) notFound();
  return <BuffaloMenu initialSlug={slug} />;
}
