"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useStore, type SortKey } from "@/lib/store";
import { byCategory, categories, footerPages, products, promo, slides, store, type Product } from "@/data/menu";
import { Img } from "./Shell";
import { CartBar, MobileHomeHeader, OrderInfoRow, ProductCard } from "./ui";
import { IconArrowLeft, IconCardPay, IconCashPay, IconChevronLeft, IconClose, IconTag } from "./icons";

function Carousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative h-[320px] overflow-hidden bg-brand md:hidden" dir="ltr">
      <div className="flex h-full transition-transform duration-500" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s) => (
          <Img key={s} src={s} className="h-full w-full shrink-0 object-cover" />
        ))}
      </div>
      <button
        type="button"
        aria-label="previous slide / item"
        onClick={() => setI((x) => (x - 1 + slides.length) % slides.length)}
        className="absolute top-1/2 left-1 -translate-y-1/2 p-1 text-white/70"
      >
        <svg width="12" height="18" viewBox="0 0 12 18"><path d="M10 1 2 9l8 8" fill="currentColor" /></svg>
      </button>
      <button
        type="button"
        aria-label="next slide / item"
        onClick={() => setI((x) => (x + 1) % slides.length)}
        className="absolute top-1/2 right-1 -translate-y-1/2 p-1 text-white"
      >
        <svg width="12" height="18" viewBox="0 0 12 18"><path d="m2 1 8 8-8 8" fill="currentColor" /></svg>
      </button>
    </div>
  );
}

function StoreHeader() {
  return (
    <Link href="/contact/" className="flex items-center gap-3 border-b border-line bg-white px-3 py-3.5">
      <Img src={store.logo} alt="Kufta" className="h-12 w-12 rounded-lg" />
      <div className="flex flex-1 flex-col">
        <h2 className="text-[20px] leading-7 font-bold text-ink">{store.name}</h2>
        <p className="text-[13px] leading-5 text-muted">{store.tagline}</p>
        <div className="mt-1 flex gap-2">
          <span title="بطاقات"><IconCardPay size={26} /></span>
          <span title="نقداً"><IconCashPay size={26} /></span>
        </div>
      </div>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-soft text-ink">
        <IconChevronLeft size={16} />
      </span>
    </Link>
  );
}

function PromoCard() {
  const { promoApplied, setPromoApplied } = useStore();
  return (
    <div className="mx-3 mt-3 rounded-xl bg-promo p-3.5 text-white">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/80">
          <IconTag size={18} />
        </span>
        <strong className="text-[14px] font-bold">{promo.code}</strong>
      </div>
      <p className="mt-2.5 text-[14px]">{promo.text}</p>
      <div className="mt-3 flex justify-start">
        <button
          type="button"
          onClick={() => setPromoApplied(!promoApplied)}
          className={`flex h-[43px] items-center gap-2 rounded-lg px-4 text-[15px] font-bold text-ink ${
            promoApplied ? "bg-white text-brand" : "bg-brand"
          }`}
        >
          {promoApplied ? "تم التفعيل" : "فعّل ؟"}
          <IconArrowLeft size={18} />
        </button>
      </div>
    </div>
  );
}

const sortLabels: Record<Exclude<SortKey, null>, string> = {
  "price-asc": "الأقل إلى الأعلى",
  "price-desc": "الأعلى إلى الأقل",
  "name-asc": "أ - ي",
  "name-desc": "ي - أ",
  "date-new": "الأحدث",
  "date-old": "الأقدم",
};

export function sortProducts(list: Product[], sort: SortKey) {
  const l = [...list];
  switch (sort) {
    case "price-asc":
      return l.sort((a, b) => a.price - b.price);
    case "price-desc":
      return l.sort((a, b) => b.price - a.price);
    case "name-asc":
      return l.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    case "name-desc":
      return l.sort((a, b) => b.name.localeCompare(a.name, "ar"));
    case "date-new":
      return l.sort((a, b) => b.createdOrder - a.createdOrder);
    case "date-old":
      return l.sort((a, b) => a.createdOrder - b.createdOrder);
    default:
      return l;
  }
}

export default function Home() {
  const { sort, setSort, setFilterOpen } = useStore();
  const grouped = useMemo(
    () => categories.map((c) => ({ c, items: sortProducts(byCategory(c.slug), sort) })),
    [sort],
  );

  return (
    <>
      <MobileHomeHeader />
      <Carousel />
      <StoreHeader />
      <div className="bg-white px-3 pt-3 pb-3 md:px-6">
        <OrderInfoRow />
      </div>
      <PromoCard />

      <div className="flex items-center gap-2 px-3 pt-3">
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className={`h-[43px] rounded-xl border px-2.5 text-[14px] font-bold ${
            sort ? "border-brand bg-brand text-white" : "border-line bg-white text-ink"
          }`}
        >
          التصفية و الترتيب
        </button>
        {sort && (
          <span className="flex h-[43px] items-center gap-3 rounded-xl border border-brand/20 bg-brand/5 px-4 text-[14px] font-bold text-brand">
            الترتيب: {sortLabels[sort]}
            <button type="button" aria-label="إزالة الترتيب" onClick={() => setSort(null)}>
              <IconClose size={12} />
            </button>
          </span>
        )}
      </div>

      {sort ? (
        <div className="mt-4">
          {grouped.map(({ c, items }) => (
            <section key={c.slug} className="mb-4">
              <h2 className="bg-page px-3 pb-3 text-[17px] font-bold text-ink">{c.name}</h2>
              <div className="grid grid-cols-2 gap-3 px-3 md:grid-cols-1">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 px-3">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}/`} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="aspect-[227/170] overflow-hidden md:aspect-[246/186]">
                <Img src={c.image} alt={c.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center justify-between px-3 py-3">
                <strong className="text-[15px] font-bold text-ink">{c.name}</strong>
                <IconChevronLeft size={16} className="text-brand" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <nav className="mt-10 flex flex-col items-center gap-6 pb-14 text-[14px] text-muted">
        {footerPages.map((p) => (
          <Link key={p.slug} href={p.slug === "contact" ? "/contact/" : `/page/${p.slug}/`} className="hover:text-ink">
            {p.title}
          </Link>
        ))}
      </nav>
      <CartBar />
    </>
  );
}

export { products };
