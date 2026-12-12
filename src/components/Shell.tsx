"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { store } from "@/data/menu";
import { asset } from "@/lib/asset";
import { IconBag, IconInstagram, IconMenu, IconSearch, IconWhatsApp } from "./icons";
import CartDrawer from "./CartDrawer";
import OrderOptions from "./OrderOptions";
import SearchOverlay from "./SearchOverlay";
import FilterSheet from "./FilterSheet";

export function Img({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(src)} alt={alt} className={className} loading="lazy" draggable={false} />;
}

function CircleBtn({ children, onClick, label, href }: { children: React.ReactNode; onClick?: () => void; label: string; href?: string }) {
  const cls =
    "relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_1px_4px_rgba(0,0,0,0.25)] transition hover:scale-105";
  if (href)
    return (
      <Link href={href} aria-label={label} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type="button" aria-label={label} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function CartBadge() {
  const { count, hydrated } = useStore();
  if (!hydrated || count === 0) return null;
  return (
    <span className="absolute -top-1 -left-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-white">
      {count}
    </span>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const { setCartOpen, setSearchOpen } = useStore();
  return (
    <div className="md:flex md:h-dvh md:overflow-hidden">
      {/* Content panel (right side in RTL on desktop) */}
      <div id="panel" className="relative min-h-dvh bg-page md:h-dvh md:w-5/12 md:min-h-0 md:overflow-y-auto">
        {children}
      </div>

      {/* Desktop cover */}
      <div className="relative hidden md:block md:h-dvh md:w-7/12">
        <Img src={store.cover} alt="Kufta" className="h-full w-full object-cover" />
        <div className="absolute top-3 right-[43px] flex gap-6 lg:right-[43px]" dir="rtl">
          <CircleBtn label="القائمة" href="/profile">
            <IconMenu size={20} />
          </CircleBtn>
          <CircleBtn label="السلة" onClick={() => setCartOpen(true)}>
            <IconBag size={20} />
          </CircleBtn>
          <CircleBtn label="بحث" onClick={() => setSearchOpen(true)}>
            <IconSearch size={22} />
          </CircleBtn>
          <CircleBtn label="Switch to English">
            <span className="text-[13px] font-bold">EN</span>
          </CircleBtn>
        </div>
      </div>

      {/* Floating social tabs */}
      <div className="fixed top-[430px] left-0 z-30 flex flex-col gap-2.5 max-md:top-[430px]">
        <a
          href="https://wa.me/2015544"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex h-[60px] w-10 items-center justify-center rounded-r-md bg-wa text-white shadow-md"
        >
          <IconWhatsApp size={22} />
        </a>
        <a
          href={store.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="ig-gradient flex h-[60px] w-10 items-center justify-center rounded-r-md text-white shadow-md"
        >
          <IconInstagram size={20} />
        </a>
      </div>

      <CartDrawer />
      <OrderOptions />
      <SearchOverlay />
      <FilterSheet />
    </div>
  );
}
