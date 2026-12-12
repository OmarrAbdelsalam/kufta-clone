"use client";

import Link from "next/link";
import { categories } from "./data";
import Hero, { Pill } from "./Hero";
import { BImg } from "./Shell";
import { StoreBadges } from "./Footer";

function Perk({ title, value, caption }: { title: string; value: string; caption: string }) {
  return (
    <div className="flex w-[142px] shrink-0 flex-col sm:w-[232px] lg:w-[232px]">
      <div className="flex h-[112px] flex-col items-center justify-center gap-2 rounded-t-xl bg-white px-2 text-center sm:h-[150px]">
        <span className="text-[13px] text-[#222] sm:text-[15px]">{title}</span>
        <span className="text-[24px] leading-[30px] font-extrabold sm:text-[32px] sm:leading-10">{value}</span>
      </div>
      <div className="relative h-0 border-t-2 border-dashed border-[#ffd9c7]">
        <span className="absolute -top-[7px] -right-[7px] h-3 w-3 rounded-full bg-[#ffd9c7]" />
        <span className="absolute -top-[7px] -left-[7px] h-3 w-3 rounded-full bg-[#ffd9c7]" />
      </div>
      <div className="flex h-[50px] items-center justify-center rounded-b-xl bg-white px-2 text-center text-[11px] text-[#333] sm:text-[12px]">{caption}</div>
    </div>
  );
}

function Loyalty() {
  return (
    <section className="mx-auto mt-10 max-w-[1265px] px-[30px] lg:px-0">
      <div className="rounded-3xl bg-[#ffd9c7] px-[18px] py-10 lg:flex lg:flex-row-reverse lg:items-center lg:justify-between lg:px-24 lg:py-16">
        <div className="no-scrollbar -mx-[18px] flex gap-4 overflow-x-auto px-[18px] lg:order-1 lg:mx-0 lg:gap-8 lg:px-0">
          <Perk title="أنشئ حسابًا" value="١٬٠٠٠ نقطة" caption="مكافأتك الترحيبية" />
          <Perk title="ادعُ صديقًا" value="٥٠٠ نقطة" caption="عن كل صديق ينضم" />
          <Perk title="ارتقِ بمستواك" value="كاش باك أكثر" caption="في مستويات العضوية الأعلى" />
        </div>
        <div className="order-first mb-8 flex flex-col items-center text-center lg:mb-0 lg:w-[300px] lg:items-start lg:text-right">
          <span className="rounded-md bg-[#111] px-5 py-3 text-[20px] font-bold text-white">انضم إلى</span>
          <span className="mt-3 rounded-lg bg-white px-5 py-1 text-[40px] font-extrabold lg:text-[44px]">أسرة بافالو</span>
          <p className="mt-6 text-[16px] leading-7 text-[#222]">اكسب نقاط مع كل طلب واستمتع بمزايا حصرية للأعضاء!</p>
          <button type="button" className="mt-6 h-[58px] w-full max-w-[360px] rounded-lg bg-[#ff6200] text-[17px] font-bold text-white">
            إنشاء حساب
          </button>
          <p className="mt-6 text-[14px]">
            عضو بالفعل؟ <button type="button" className="underline underline-offset-4">دخول</button>
          </p>
        </div>
      </div>
    </section>
  );
}

function AppBlock() {
  return (
    <section className="mx-auto mt-10 max-w-[1265px] px-[30px] lg:px-0">
      <div className="flex flex-col items-center rounded-3xl bg-[#ececec] px-6 py-10 text-center lg:flex-row lg:justify-between lg:px-24 lg:py-14 lg:text-right">
        <div className="flex flex-col items-center lg:items-start">
          <span className="rounded-md bg-[#ff6200] px-5 py-5 text-[18px] font-bold text-white">جرّب</span>
          <span className="mt-4 rounded-lg bg-white px-5 py-2 text-[40px] font-extrabold lg:text-[48px]">الطعم الأصلي</span>
          <p className="mt-6 max-w-[420px] text-[16px] leading-8 text-[#222]">حمّل التطبيق للحصول على أفضل العروض واقتراحات طعام مخصصة ونقاط ولاء تستحق الاهتمام.</p>
        </div>
        <div className="mt-8 rounded-2xl bg-[#222] p-3 lg:mt-0">
          <StoreBadges vertical />
        </div>
      </div>
    </section>
  );
}

export default function BuffaloHome() {
  return (
    <>
      <Hero />
      <section className="mx-auto mt-10 max-w-[1252px] px-[30px] lg:px-0">
        <div className="text-center">
          <Pill className="h-[62px] px-[17px] text-[18px]">قائمتنا</Pill>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
          {categories.map((c) => (
            <Link key={c.id} href={`/buffalo/menu/#${c.id}`} className="group block">
              <BImg src={c.image} alt={c.name} className="aspect-[464/338] w-full transition group-hover:scale-[1.03]" />
              <span className="-mt-px flex h-[52px] items-center justify-center truncate rounded-lg bg-[#ff6200] px-2 text-[17px] font-bold text-white lg:h-[65px] lg:text-[21px]">
                <span className="truncate">{c.name}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Loyalty />
      <AppBlock />
    </>
  );
}
