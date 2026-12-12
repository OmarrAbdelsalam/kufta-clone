import Link from "next/link";

export const metadata = { title: "التمبلتس" };

const list = [
  { href: "/", name: "علي قديمو (Kufta)", note: "منيو بالأقسام وصفحة لكل منتج" },
  { href: "/buffalo/", name: "بافالو برجر", note: "كروت شبكية ونافذة منتج بالاختيارات" },
  { href: "/papajohns/", name: "بابا جونز", note: "صفحة لكل قسم ونافذة أسعار بأنواع العجينة" },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-[640px] px-5 py-14">
      <h1 className="text-[28px] font-bold">التمبلتس</h1>
      <p className="mt-2 text-[15px] text-[#555]">نفس لوجيك السلة وطريقة الطلب، بثلاث واجهات مختلفة.</p>
      <ul className="mt-8 space-y-3">
        {list.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="block rounded-xl border border-[#e5e7eb] p-5 hover:border-[#999]">
              <span className="block text-[18px] font-bold">{t.name}</span>
              <span className="mt-1 block text-[14px] text-[#666]">{t.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
