"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { branches, getItemById } from "./data";
import { PImg } from "./Shell";

export const DELIVERY_FEE = 20;

export function Qty({ qty, onChange }: { qty: number; onChange: (n: number) => void }) {
  const b = "flex h-[28px] w-[28px] items-center justify-center rounded-[5px] border border-[#d6d6d6] bg-[#f2f2f2] text-[16px] font-bold";
  return (
    <div className="flex items-center gap-2" dir="ltr">
      <button type="button" aria-label="تقليل" className={b} onClick={() => onChange(qty - 1)}>−</button>
      <span className="pj-serif w-5 text-center text-[15px] font-bold">{qty}</span>
      <button type="button" aria-label="زيادة" className={b} onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}

export function orderText(order: ReturnType<typeof useStore>["order"]) {
  if (!order) return null;
  return order.method === "delivery" ? `توصيل إلى: ${order.address}` : `استلام من: ${branches.find((b) => b.id === order.branchId)?.name ?? ""}`;
}

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cart, setQty, subtotal, linePrice, order, setOptionsOpen } = useStore();
  const path = usePathname();
  useEffect(() => setCartOpen(false), [path, setCartOpen]);
  if (!cartOpen) return null;
  const fee = order?.method === "delivery" ? DELIVERY_FEE : 0;
  return (
    <div className="fixed inset-0 z-[60]">
      <div className="anim-fade absolute inset-0 bg-black/50" onClick={() => setCartOpen(false)} />
      <aside className="anim-drawer absolute inset-y-0 left-0 flex w-full max-w-[420px] flex-col bg-white">
        <div className="flex h-[60px] shrink-0 items-center justify-between bg-[#a8121a] px-[15px] text-white">
          <h2 className="pj-sans text-[20px] font-bold">سلة الطلبات</h2>
          <button type="button" aria-label="إغلاق" onClick={() => setCartOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4"><path d="M4 4l16 16M20 4 4 20" /></svg>
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="pj-sans text-[20px] font-bold text-[#c8102e]">السلة فارغة</p>
            <p className="pj-serif mt-2 text-[16px]">اختار من القائمة واضغط أضف.</p>
            <Link href="/papajohns/pizzas/" className="pj-sans mt-5 rounded-[5px] bg-[#00783e] px-6 py-2.5 text-[14px] font-bold text-white">
              عرض قائمة الطعام
            </Link>
          </div>
        ) : (
          <>
            <button type="button" onClick={() => setOptionsOpen(true)} className="pj-sans mx-[15px] mt-[12px] rounded-[8px] bg-[#f7f7f7] px-[14px] py-[10px] text-right text-[13px]">
              {orderText(order) ?? "اختر التوصيل أو الاستلام"} <span className="font-bold text-[#00783e] underline">تغيير</span>
            </button>
            <ul className="flex-1 overflow-y-auto px-[15px] py-[8px]">
              {cart.map((l) => {
                const it = getItemById(l.productId);
                if (!it) return null;
                return (
                  <li key={l.key} className="flex gap-3 border-b border-[#eee] py-[12px]">
                    <PImg src={it.image} alt="" className="h-[56px] w-[84px] shrink-0 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="pj-sans text-[15px] font-bold text-[#c8102e]">{it.name}</p>
                      {l.options?.length ? <p className="pj-serif mt-0.5 text-[13px] text-[#444]">{l.options.join(" - ")}</p> : null}
                      <div className="mt-2 flex items-center justify-between">
                        <Qty qty={l.qty} onChange={(n) => setQty(l.key, n)} />
                        <span className="pj-serif text-[15px] font-bold">{linePrice(l)} ج.م</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="shrink-0 border-t border-[#e5e5e5] px-[15px] pt-[12px] pb-[18px]">
              <div className="pj-serif flex justify-between text-[15px]"><span>المجموع</span><span className="font-bold">{subtotal} ج.م</span></div>
              {fee > 0 && <div className="pj-serif mt-1 flex justify-between text-[15px]"><span>خدمة التوصيل</span><span className="font-bold">{fee} ج.م</span></div>}
              <div className="pj-serif mt-2 flex justify-between text-[18px] font-bold"><span>الإجمالي</span><span>{subtotal + fee} ج.م</span></div>
              <Link href="/papajohns/checkout/" className="pj-sans mt-[14px] flex h-[44px] items-center justify-center rounded-[5px] bg-[#00783e] text-[16px] font-bold text-white">
                إتمام الطلب
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
