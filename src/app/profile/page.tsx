"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { footerPages } from "@/data/menu";
import { useStore } from "@/lib/store";
import { IconApple, IconArrowRight, IconBook, IconCart, IconDoc, IconGoogle, IconHistory, IconInfo, IconMail, IconPin, IconUser } from "@/components/icons";

function NavRow({ icon, label, badge, onClick, href }: { icon: React.ReactNode; label: string; badge?: number; onClick?: () => void; href?: string }) {
  const inner = (
    <>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-soft text-brand">{icon}</span>
      <p className="flex items-center gap-3 text-[15px] font-bold text-[#374151]">
        {label}
        {!!badge && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] text-white">{badge}</span>}
      </p>
    </>
  );
  const cls = "flex h-[64px] items-center gap-3 rounded-2xl border border-line bg-white px-2.5";
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { count, setCartOpen } = useStore();
  const btn = "flex h-[52px] w-full items-center justify-center gap-3 rounded-xl border border-line bg-white text-[14px] font-bold text-ink";
  return (
    <main className="min-h-dvh bg-[#f8f9fb] px-5 pt-4 pb-16 md:min-h-full">
      <button type="button" onClick={() => router.back()} className="flex h-11 items-center gap-2 rounded-lg bg-[#eef0f3] px-3.5 text-[14px] font-bold text-brand">
        <IconArrowRight size={18} />
        رجوع
      </button>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fee8e8] text-brand">
          <IconUser size={22} />
        </span>
        <div>
          <h1 className="text-[28px] leading-9 font-bold text-ink">حسابك</h1>
          <p className="text-[14px] text-muted">طلباتك وبياناتك، في مكان واحد.</p>
        </div>
      </div>

      <section className="mt-6 rounded-3xl border border-line bg-white p-7">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fee8e8] text-brand">
          <IconUser size={26} />
        </span>
        <h2 className="mt-4 text-[26px] font-bold text-ink">طلباتك أسهل مع حسابك</h2>
        <p className="mt-3 text-[14px] text-muted">احفظ بياناتك لزيارتك القادمة. اختر طريقة المتابعة المناسبة لك.</p>
        <ul className="mt-4 flex gap-6 text-[14px] font-bold text-[#374151]">
          <li className="flex items-center gap-1.5">
            <IconPin size={16} className="text-brand" />
            عناوينك محفوظة
          </li>
          <li className="flex items-center gap-1.5">
            <IconDoc size={16} className="text-brand" />
            طلباتك في مكان واحد
          </li>
        </ul>
        <div className="mt-6 flex flex-col gap-3">
          <button type="button" className={btn}>
            <IconApple size={22} />
            متابعة باستخدام Apple
          </button>
          <button type="button" className={btn}>
            <IconGoogle size={20} />
            متابعة باستخدام Google
          </button>
          <button type="button" className={btn}>
            <IconMail size={20} className="text-brand" />
            متابعة باستخدام البريد الإلكتروني
          </button>
        </div>
      </section>

      <h2 className="mt-8 mb-3 text-[18px] font-bold text-[#374151]">القائمة</h2>
      <nav className="flex flex-col gap-2.5">
        <NavRow icon={<IconCart size={20} />} label="سلة مشترياتي" badge={count} onClick={() => setCartOpen(true)} />
        <NavRow icon={<IconBook size={20} />} label="القائمة" href="/" />
        <NavRow icon={<IconHistory size={20} />} label="طلباتي" href="/page/orders/" />
      </nav>
      <h2 className="mt-8 mb-3 text-[18px] font-bold text-[#374151]">الصفحات</h2>
      <nav className="flex flex-col gap-2.5">
        {footerPages.map((p) => (
          <NavRow key={p.slug} icon={<IconInfo size={20} />} label={p.title} href={p.slug === "contact" ? "/contact/" : `/page/${p.slug}/`} />
        ))}
      </nav>
    </main>
  );
}
