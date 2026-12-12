"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { StoreProvider, useStore, type StoreConfig } from "@/lib/store";
import { asset } from "@/lib/asset";
import { branches, getItemById } from "./data";
import { Bag, Basket, Burger, Chevron, Close, EgyptFlag, Scooter, Store } from "./icons";
import CartDrawer from "./CartDrawer";
import WhereDialog from "./WhereDialog";
import Footer from "./Footer";

const config: StoreConfig = {
  storageKey: "buffalo",
  basePrice: (id) => getItemById(id)?.price ?? 0,
  branchName: (id) => branches.find((b) => b.id === id)?.name,
};

export function BImg({ src, alt = "", className, eager }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(src)} alt={alt} className={className} loading={eager ? "eager" : "lazy"} draggable={false} />;
}

/** Remembers whether the user picked delivery, pickup or dine-in (dine-in is stored as pickup + flag). */
export function useDineIn() {
  const [dine, setDine] = useState(false);
  useEffect(() => {
    setDine(localStorage.getItem("buffalo-dinein") === "1");
  }, []);
  const set = (v: boolean) => {
    setDine(v);
    localStorage.setItem("buffalo-dinein", v ? "1" : "0");
  };
  return [dine, set] as const;
}

function DeliveryPill({ compact }: { compact?: boolean }) {
  const { order, setOptionsOpen, hydrated } = useStore();
  const label = !hydrated || !order ? (compact ? "اختر الفرع" : "أضف عنوان") : order.method === "delivery" ? order.address ?? "موقعك" : branches.find((b) => b.id === order.branchId)?.name ?? "";
  const title = order?.method === "pickup" ? "استلام من" : "توصيل من";
  return (
    <button
      type="button"
      onClick={() => setOptionsOpen(true)}
      className={`flex h-[66px] ${compact ? "w-[130px]" : "w-[140px]"} flex-col items-start justify-center gap-1 rounded-lg border border-[#dcdcdc] bg-white px-4 text-right`}
    >
      <span className="flex items-center gap-2 text-[12px] text-[#222]">
        {title}
        <Scooter size={17} />
      </span>
      <span className="flex max-w-full items-center gap-1.5 text-[13px] text-[#111]">
        <EgyptFlag size={15} />
        <span className="truncate underline underline-offset-4">{label}</span>
        <Chevron size={13} />
      </span>
    </button>
  );
}

function MethodBtn({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-[64px] w-[82px] flex-col items-center justify-center gap-1.5 rounded-lg bg-[#e8e8e8] text-[12px] text-[#222] transition hover:bg-[#dedede]">
      {icon}
      {label}
    </button>
  );
}

function Header() {
  const { setCartOpen, setOptionsOpen, count, hydrated, setSearchOpen } = useStore();
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e4e4] bg-[#f8f8f8]">
      {/* desktop */}
      <div className="mx-auto hidden h-[86px] max-w-[1440px] items-center justify-between px-[62px] lg:flex">
        <Link href="/buffalo/" aria-label="Buffalo Burger" className="shrink-0">
          <BImg src="/buffalo/logo.png" alt="BUFFALO BURGER" eager className="h-[48px] w-[225px]" />
        </Link>
        <div className="flex items-center gap-2">
          <DeliveryPill />
          <MethodBtn icon={<Bag size={22} />} label="استلام" onClick={() => setOptionsOpen(true)} />
          <MethodBtn icon={<Store size={22} />} label="تناول بالمطعم" onClick={() => setOptionsOpen(true)} />
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className="h-[56px] w-[89px] rounded-lg border-2 border-black bg-white text-[16px] font-bold text-black">
            دخول
          </button>
          <button type="button" className="h-[56px] w-[136px] rounded-lg bg-[#ff6200] text-[16px] font-bold text-white transition hover:bg-[#e85900]">
            إنشاء حساب
          </button>
          <button type="button" aria-label="عرض السلة" onClick={() => setCartOpen(true)} className="relative mr-5 text-[#333]">
            <Basket size={22} />
            {hydrated && count > 0 && (
              <span className="absolute -top-2 -left-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#ff6200] px-1 text-[10px] font-bold text-white">{count}</span>
            )}
          </button>
        </div>
      </div>
      {/* mobile */}
      <div className="flex h-[82px] items-center justify-between px-[15px] lg:hidden">
        <Link href="/buffalo/" aria-label="Buffalo Burger">
          <BImg src="/buffalo/icon.png" alt="" eager className="h-[52px] w-[56px] object-contain" />
        </Link>
        <DeliveryPill compact />
        <button type="button" aria-label="قائمة الحساب" onClick={() => setSearchOpen(true)} className="relative text-[#222]">
          <Burger size={28} />
          {hydrated && count > 0 && (
            <span className="absolute -top-2 -left-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#ff6200] px-1 text-[10px] font-bold text-white">{count}</span>
          )}
        </button>
      </div>
    </header>
  );
}

function MobileMenu() {
  const { searchOpen, setSearchOpen, setCartOpen, count } = useStore();
  const path = usePathname();
  useEffect(() => setSearchOpen(false), [path, setSearchOpen]);
  if (!searchOpen) return null;
  const item = "flex h-14 items-center border-b border-[#eee] px-6 text-[16px] font-semibold text-[#111]";
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="anim-fade absolute inset-0 bg-black/40" onClick={() => setSearchOpen(false)} />
      <div className="anim-drawer absolute inset-y-0 left-0 flex w-[86%] max-w-[360px] flex-col bg-white">
        <div className="flex h-[82px] items-center justify-between border-b border-[#eee] px-6">
          <BImg src="/buffalo/logo.png" alt="BUFFALO BURGER" className="h-[38px] w-[178px]" />
          <button type="button" aria-label="إغلاق" onClick={() => setSearchOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#efefef]">
            <Close />
          </button>
        </div>
        <div className="flex gap-3 p-6">
          <button type="button" className="h-12 flex-1 rounded-lg border-2 border-black text-[15px] font-bold">دخول</button>
          <button type="button" className="h-12 flex-1 rounded-lg bg-[#ff6200] text-[15px] font-bold text-white">إنشاء حساب</button>
        </div>
        <Link href="/buffalo/" className={item}>الرئيسية</Link>
        <Link href="/buffalo/menu/" className={item}>القائمة</Link>
        <button type="button" className={`${item} justify-between`} onClick={() => { setSearchOpen(false); setCartOpen(true); }}>
          <span>السلة</span>
          {count > 0 && <span className="rounded-full bg-[#ff6200] px-2 text-[12px] text-white">{count}</span>}
        </button>
        <span className={item}>برنامج الولاء</span>
        <span className={item}>فروعنا</span>
      </div>
    </div>
  );
}

function ChatBubble() {
  return (
    <button
      type="button"
      aria-label="Sign up"
      className="fixed right-[30px] bottom-[22px] z-30 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#ff6200] shadow-[0_4px_14px_rgba(0,0,0,0.25)]"
    >
      <span className="flex h-[22px] w-[22px] flex-col items-center justify-center rounded-full border-2 border-[#3a2a20] bg-white text-[4.5px] leading-[5px] font-extrabold text-[#111]" dir="ltr">
        SIGN<span className="text-[#ff6200]">UP</span>
      </span>
    </button>
  );
}

export default function BuffaloShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider config={config}>
      <div className="bb min-h-dvh bg-[#f8f8f8] text-[#111]">
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBubble />
        <MobileMenu />
        <CartDrawer />
        <WhereDialog />
      </div>
    </StoreProvider>
  );
}

export { Header };
