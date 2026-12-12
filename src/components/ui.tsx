"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { formatPrice, type Product, store } from "@/data/menu";
import { Img, CartBadge } from "./Shell";
import {
  IconArrowLeft,
  IconArrowRight,
  IconBag,
  IconHome,
  IconMenu,
  IconMinus,
  IconPlus,
  IconSearch,
  IconStore,
  IconTruck,
} from "./icons";

export function QtyStepper({
  qty,
  onChange,
  size = "md",

}: {
  qty: number;
  onChange: (n: number) => void;
  size?: "sm" | "md" | "lg";

}) {
  const h = size === "lg" ? "h-[52px]" : size === "md" ? "h-[46px]" : "h-[44px]";
  return (
    <div
      className={`flex ${h} items-center justify-between rounded-xl border border-line bg-white px-1 text-ink`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label="زيادة الكمية"
        className="flex h-9 w-9 items-center justify-center text-brand"
        onClick={(e) => {
          e.stopPropagation();
          onChange(qty + 1);
        }}
      >
        <IconPlus size={18} />
      </button>
      <span className="min-w-6 text-center text-[14px] font-bold">{qty}</span>
      <button
        type="button"
        aria-label="تقليل الكمية"
        className="flex h-9 w-9 items-center justify-center text-brand"
        onClick={(e) => {
          e.stopPropagation();
          onChange(qty - 1);
        }}
      >
        <IconMinus size={18} />
      </button>
    </div>
  );
}

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const router = useRouter();
  const { qtyOf, keyOf, addItem, setQty } = useStore();
  const qty = qtyOf(product.id);
  const isBox = !!product.choices;
  const href = `/product/${product.category}/${product.slug}/`;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => router.push(href)}
      className={`flex cursor-pointer flex-col overflow-hidden rounded-xl border border-line bg-white text-right ${
        compact ? "w-[190px] shrink-0" : ""
      }`}
    >
      <div className={`${compact ? "h-[150px]" : "aspect-[230/222] md:aspect-auto md:h-[222px]"} w-full overflow-hidden bg-white`}>
        <Img src={product.image} alt={product.name} className="h-full w-full object-cover md:object-contain" />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pt-3 pb-2.5">
        <strong className="text-[15px] leading-6 font-bold text-ink">{product.name}</strong>
        {product.description && <p className="mt-1 text-[14px] leading-6 text-muted">{product.description}</p>}
        <span className="mt-1 mb-2.5 text-[14px] font-bold text-brand">
          {formatPrice(product.price)} {store.currency}
        </span>
        <div className="mt-auto">
          {isBox ? (
            <button
              type="button"
              className="flex h-[44px] w-full items-center justify-center gap-1 rounded-lg border border-brand/60 text-[14px] font-bold text-brand"
            >
              <IconPlus size={16} />
              خصّص طلبك
            </button>
          ) : qty > 0 ? (
            <QtyStepper size="sm" qty={qty} onChange={(n) => setQty(keyOf(product.id)!, n)} />
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addItem(product.id);
              }}
              className="flex h-[44px] w-full items-center justify-center gap-1 rounded-lg border border-brand/60 text-[14px] font-bold text-brand transition hover:bg-brand/5"
            >
              <IconPlus size={16} />
              أضف
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Horizontal scroller of product cards ("usually bought with", "you may also like") */
export function ProductRail({ title, items }: { title: string; items: Product[] }) {
  return (
    <section>
      <h2 className="mb-3 text-[17px] font-bold text-ink">{title}</h2>
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} compact />
        ))}
      </div>
    </section>
  );
}

/** Red sticky "review order" bar */
export function CartBar({ variant = "home" }: { variant?: "home" | "category" }) {
  const { count, subtotal, hydrated, setCartOpen, order } = useStore();
  if (!hydrated || count === 0) return null;
  const total = order && variant === "home" ? subtotal + store.serviceFee : subtotal;
  if (variant === "category")
    return (
      <>
        <div className="h-[84px]" />
        <div className="fixed right-0 bottom-0 z-20 w-full px-3.5 pb-2.5 md:w-5/12">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-[52px] w-full items-center justify-between rounded-xl bg-brand-dark px-2.5 text-white shadow-lg"
          >
            <span className="flex h-8 min-w-8 items-center justify-center rounded-md bg-black/20 px-2 text-[15px] font-bold">{count}</span>
            <span className="flex items-center gap-3 text-[15px] font-bold">
              مراجعة الطلب
              <IconArrowLeft size={18} />
            </span>
            <span className="pl-2 text-[14px] font-bold">
              {formatPrice(total)} {store.currency}
            </span>
          </button>
        </div>
      </>
    );
  return (
    <>
      <div className="h-[84px]" />
      <aside aria-label="ملخص السلة" className="fixed right-0 bottom-0 z-20 w-full bg-white/0 px-3 pb-2.5 md:w-5/12 md:px-2">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex h-[52px] w-full items-center justify-between rounded-xl bg-brand px-2.5 text-white shadow-[0_4px_14px_rgba(248,4,4,0.35)] transition active:bg-brand-dark"
        >
          <span className="flex h-8 min-w-8 items-center justify-center rounded-md bg-black/15 px-2 text-[15px] font-bold">{count}</span>
          <strong className="text-[16px] font-bold">مراجعة الطلب</strong>
          <span className="flex items-center gap-2 text-[14px] font-bold">
            {formatPrice(total)} {store.currency}
            <IconArrowLeft size={18} />
          </span>
        </button>
      </aside>
    </>
  );
}

/** Mobile home header (menu / EN / search / bag) */
export function MobileHomeHeader() {
  const { setCartOpen, setSearchOpen } = useStore();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-line bg-white px-4 md:hidden">
      <Link href="/profile/" aria-label="القائمة" className="p-1 text-black">
        <IconMenu size={24} />
      </Link>
      <div className="flex items-center gap-5" dir="ltr">
        <button type="button" aria-label="Switch to English" className="text-[20px] font-bold text-black">
          EN
        </button>
        <button type="button" aria-label="بحث" onClick={() => setSearchOpen(true)} className="text-black">
          <IconSearch size={24} />
        </button>
        <button type="button" aria-label="السلة" onClick={() => setCartOpen(true)} className="relative text-black">
          <IconBag size={30} />
          <CartBadge />
        </button>
      </div>
    </header>
  );
}

/** Header used by category / product / info pages */
export function PageHeader({ title, home = false, search = true, compact = false }: { title?: string; home?: boolean; search?: boolean; compact?: boolean }) {
  const router = useRouter();
  const { setSearchOpen } = useStore();
  return (
    <header className={`sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-4 ${compact ? "h-12" : "h-14 md:h-12"}`}>
      <div className="flex items-center gap-4">
        <button type="button" aria-label="رجوع" onClick={() => router.back()} className="text-ink">
          <IconArrowRight size={22} />
        </button>
        {home && (
          <Link href="/" className="flex items-center gap-2 text-ink">
            <IconHome size={20} />
            <span className="hidden text-[14px] font-bold md:inline">الرئيسية</span>
          </Link>
        )}
      </div>
      {title && <p className="absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-[17px] font-bold text-ink md:static md:translate-x-0 md:flex-1 md:pr-4 md:text-center">{title}</p>}
      <div className="flex items-center gap-5 md:hidden" dir="ltr">
        <button type="button" aria-label="Switch to English" className="text-[20px] font-bold text-black">
          EN
        </button>
        {search && (
          <button type="button" aria-label="بحث" onClick={() => setSearchOpen(true)} className="text-black">
            <IconSearch size={22} />
          </button>
        )}
      </div>
    </header>
  );
}

/** "Pickup · Dokki / 30 min / change" row */
export function OrderInfoRow({ className = "" }: { className?: string }) {
  const { order, orderLabel, setOptionsOpen } = useStore();
  return (
    <button
      type="button"
      onClick={() => setOptionsOpen(true)}
      className={`flex w-full items-center gap-3 rounded-xl bg-soft px-4 py-3 text-right ${className}`}
    >
      <span className="text-brand">{order?.method === "delivery" ? <IconTruck size={22} /> : <IconStore size={22} />}</span>
      <span className="flex flex-1 flex-col">
        <strong className="text-[15px] font-bold text-ink">{orderLabel ?? "اختر طريقة ومكان الطلب"}</strong>
        {order && <span className="text-[13px] text-muted">٣٠ دقيقه</span>}
      </span>
      <em className="text-[15px] font-bold not-italic text-brand">تغيير</em>
    </button>
  );
}
