"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { AppleLogo, ArrowUp, Chevron, Facebook, Globe, GooglePlayBadge, Instagram } from "./icons";

export function StoreBadges({ vertical }: { vertical?: boolean }) {
  const badge = "flex h-[46px] w-[146px] items-center gap-2 rounded-lg border border-[#555] bg-black px-3 text-left text-white";
  return (
    <div className={`flex gap-3 ${vertical ? "flex-col" : ""}`} dir="ltr">
      <span className={badge}>
        <GooglePlayBadge />
        <span className="leading-none">
          <span className="block text-[8px] uppercase">Get it on</span>
          <span className="block text-[15px] font-semibold whitespace-nowrap">Google Play</span>
        </span>
      </span>
      <span className={badge}>
        <AppleLogo />
        <span className="leading-none">
          <span className="block text-[8px]">Download on the</span>
          <span className="block text-[17px] font-semibold whitespace-nowrap">App Store</span>
        </span>
      </span>
    </div>
  );
}

export default function Footer() {
  const { setCartOpen } = useStore();
  const link = "text-[15px] text-[#e6e6e6] transition hover:text-[#ff6200]";
  return (
    <footer className="mt-20 bg-[#111] text-white">
      <div className="relative mx-auto max-w-[1316px] px-6 pt-14 pb-10 lg:px-[62px]">
        <button
          type="button"
          aria-label="الرجوع للأعلى"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#ff6200] text-white shadow-lg"
        >
          <ArrowUp />
        </button>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
            <div>
              <p className="text-[15px] text-[#bdbdbd]">اتصل بنا</p>
              <p className="mt-1 text-[44px] leading-none font-extrabold text-[#ff6200]">19914</p>
            </div>
            <nav className="grid grid-cols-2 gap-x-16 gap-y-3 sm:grid-cols-3">
              <div className="flex flex-col gap-3">
                <Link href="/buffalo/" className={link}>الرئيسية</Link>
                <Link href="/buffalo/menu/" className={link}>القائمة</Link>
                <button type="button" onClick={() => setCartOpen(true)} className={`${link} text-right`}>السلة</button>
                <span className={link}>حسابي</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className={link}>برنامج الولاء</span>
                <span className={link}>فروعنا</span>
                <span className={link}>التقييم</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className={link}>الشروط والأحكام</span>
                <span className={link}>سياسة الخصوصية</span>
              </div>
            </nav>
          </div>
          <StoreBadges />
        </div>
        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-5 border-t border-[#2c2c2c] pt-6 sm:flex-row">
          <p className="text-[13px] text-[#a9a9a9]">© 2026 بافالو برجر. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <span aria-label="إنستغرام" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222]">
              <Instagram />
            </span>
            <span aria-label="فيسبوك" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222]">
              <Facebook />
            </span>
            <span className="flex h-10 items-center gap-2 rounded-lg border border-[#3a3a3a] px-3 text-[14px]">
              <Globe />
              عربي
              <Chevron />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
