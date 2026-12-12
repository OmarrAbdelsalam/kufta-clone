"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { branches, fmt, getItemById } from "./data";
import { BImg } from "./Shell";
import { Basket, Close, Minus, Plus, Trash } from "./icons";

export const DELIVERY_FEE = 25;

export function Stepper({ qty, onChange, min = 1 }: { qty: number; onChange: (n: number) => void; min?: number }) {
  return (
    <div className="flex items-center gap-3">
      <button type="button" aria-label="زيادة الكمية" onClick={() => onChange(qty + 1)} className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#ddd] bg-white text-[#111]">
        <Plus size={16} />
      </button>
      <span className="min-w-4 text-center text-[17px]">{qty}</span>
      <button
        type="button"
        aria-label="تقليل الكمية"
        disabled={qty <= min}
        onClick={() => onChange(qty - 1)}
        className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#ddd] bg-white text-[#111] disabled:text-[#c9c9c9]"
      >
        <Minus size={16} />
      </button>
    </div>
  );
}

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cart, setQty, subtotal, linePrice, order, setOptionsOpen } = useStore();
  const path = usePathname();
  useEffect(() => setCartOpen(false), [path, setCartOpen]);
  if (!cartOpen) return null;
  const fee = order?.method === "delivery" ? DELIVERY_FEE : 0;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="anim-fade absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
      <aside className="anim-drawer absolute inset-y-0 left-0 flex w-full max-w-[440px] flex-col bg-[#fafafa]">
        <div className="flex h-[86px] shrink-0 items-center justify-between border-b border-[#e4e4e4] px-6">
          <h2 className="text-[24px] font-bold">السلة</h2>
          <button type="button" aria-label="إغلاق" onClick={() => setCartOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ececec]">
            <Close />
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#ececec] text-[#999]">
              <Basket size={44} />
            </span>
            <p className="text-[20px] font-bold">سلتك فاضية</p>
            <p className="text-[14px] text-[#666]">أضف أصناف من القائمة وهتلاقيها هنا.</p>
            <Link href="/buffalo/menu/" className="mt-2 rounded-lg bg-[#ff6200] px-8 py-3 text-[16px] font-bold text-white">
              تصفح القائمة
            </Link>
          </div>
        ) : (
          <>
            <button type="button" onClick={() => setOptionsOpen(true)} className="mx-6 mt-4 flex items-center justify-between rounded-lg border border-[#ddd] bg-white px-4 py-3 text-right text-[14px]">
              <span className="text-[#666]">{order ? (order.method === "delivery" ? "توصيل إلى" : "استلام من") : "اختر طريقة الطلب"}</span>
              <span className="max-w-[60%] truncate font-semibold underline underline-offset-4">{order ? (order.method === "delivery" ? order.address : branches.find((b) => b.id === order.branchId)?.name) : "توصيل / استلام"}</span>
            </button>
            <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
              {cart.map((l) => {
                const it = getItemById(l.productId);
                if (!it) return null;
                return (
                  <li key={l.key} className="flex gap-3 rounded-xl border border-[#2b2b2b] bg-[#fafafa] p-3">
                    <BImg src={it.image} alt={it.name} className="h-[66px] w-[89px] shrink-0 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[15px] font-bold leading-6">{it.name}</p>
                        <button type="button" aria-label="حذف" onClick={() => setQty(l.key, 0)} className="text-[#888] hover:text-[#ff6200]">
                          <Trash size={17} />
                        </button>
                      </div>
                      {l.options?.length ? <p className="mt-1 text-[12px] leading-5 text-[#666]">{l.options.join("، ")}</p> : null}
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[15px]">{fmt(linePrice(l))} ج.م</span>
                        <Stepper qty={l.qty} min={0} onChange={(n) => setQty(l.key, n)} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="shrink-0 border-t border-[#e4e4e4] bg-white px-6 pt-4 pb-6">
              <div className="flex justify-between text-[14px] text-[#555]">
                <span>المجموع الفرعي</span>
                <span>{fmt(subtotal)} ج.م</span>
              </div>
              {fee > 0 && (
                <div className="mt-2 flex justify-between text-[14px] text-[#555]">
                  <span>رسوم التوصيل</span>
                  <span>{fee} ج.م</span>
                </div>
              )}
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-[12px] text-[#555]">شامل الضريبة</p>
                  <p className="text-[18px] font-bold">المجموع</p>
                </div>
                <span className="text-[18px]">ج.م {(subtotal + fee).toFixed(2)}</span>
              </div>
              <Link href="/buffalo/checkout/" className="mt-4 flex h-[56px] items-center justify-center rounded-lg bg-[#ff6200] text-[17px] font-bold text-white">
                إتمام الطلب
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
