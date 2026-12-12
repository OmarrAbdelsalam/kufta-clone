import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";

const pages: Record<string, { title: string; body: string[] }> = {
  terms: {
    title: "شروط الخدمة",
    body: ["هذه نسخة عرض للواجهة الأمامية فقط.", "نص شروط الخدمة الفعلي متاح على موقع المطعم الأصلي."],
  },
  privacy: {
    title: "سياسة الخصوصية",
    body: ["هذه نسخة عرض للواجهة الأمامية فقط.", "نص سياسة الخصوصية الفعلي متاح على موقع المطعم الأصلي."],
  },
  "delivery-policy": {
    title: "سياسة التوصيل والإلغاء",
    body: ["هذه نسخة عرض للواجهة الأمامية فقط.", "نص سياسة التوصيل والإلغاء الفعلي متاح على موقع المطعم الأصلي."],
  },
  orders: {
    title: "طلباتي",
    body: ["لا توجد طلبات سابقة."],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return (
    <div className="min-h-dvh bg-page md:min-h-full">
      <PageHeader title={p.title} search={false} />
      <article className="m-3 rounded-2xl border border-line bg-white p-5 text-[15px] leading-8 text-ink">
        {p.body.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </article>
    </div>
  );
}
