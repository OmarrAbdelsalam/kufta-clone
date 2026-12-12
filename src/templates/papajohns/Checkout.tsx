"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { getItemById } from "./data";
import { DELIVERY_FEE, orderText } from "./CartDrawer";
import { container } from "./Shell";

const input = "pj-serif h-[44px] w-full rounded-[6px] border border-[#ccc] px-3 text-[15px] outline-none focus:border-[#00783e]";

export default function PapaCheckout() {
  const { cart, subtotal, linePrice, order, setOptionsOpen, clearCart, hydrated } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const fee = order?.method === "delivery" ? DELIVERY_FEE : 0;
  const ok = !!order && name.trim().length > 1 && /^01\d{9}$/.test(phone);

  return (
    <section className={`${container} px-[12px] md:px-[11px]`}>
      <h1 className="pj-sans pt-[57px] pr-[6px] text-[27px] font-bold text-[#00875a] md:pt-[60px] md:text-[31px]">إتمام الطلب</h1>
      {done ? (
        <div className="mt-[40px] rounded-[10px] bg-white p-8 text-center shadow-[0_2px_12px_rgba(0,0,0,0.09)]">
          <p className="pj-sans text-[24px] font-bold text-[#c8102e]">شكرًا، تم استلام طلبك</p>
          <p className="pj-serif mt-3 text-[16px]">رقم الطلب {done}. ده عرض تجريبي، مفيش طلب حقيقي اتبعت.</p>
          <Link href="/papajohns/pizzas/" className="pj-sans mt-6 inline-block rounded-[5px] bg-[#00783e] px-6 py-2.5 text-[14px] font-bold text-white">عرض قائمة الطعام</Link>
        </div>
      ) : hydrated && cart.length === 0 ? (
        <div className="mt-[40px] rounded-[10px] bg-white p-8 text-center shadow-[0_2px_12px_rgba(0,0,0,0.09)]">
          <p className="pj-sans text-[22px] font-bold text-[#c8102e]">السلة فارغة</p>
          <Link href="/papajohns/pizzas/" className="pj-sans mt-5 inline-block rounded-[5px] bg-[#00783e] px-6 py-2.5 text-[14px] font-bold text-white">عرض قائمة الطعام</Link>
        </div>
      ) : (
        <div className="mt-[40px] grid gap-[23px] lg:grid-cols-[1fr_380px]">
          <div className="space-y-[18px] rounded-[10px] bg-white p-[19px] shadow-[0_2px_12px_rgba(0,0,0,0.09)]">
            <div>
              <h2 className="pj-sans text-[20px] font-bold text-[#c8102e]">طريقة الطلب</h2>
              <button type="button" onClick={() => setOptionsOpen(true)} className="pj-serif mt-2 w-full rounded-[8px] bg-[#f7f7f7] px-[14px] py-[11px] text-right text-[15px]">
                {orderText(order) ?? "اختر التوصيل أو الاستلام"} <span className="pj-sans font-bold text-[#00783e] underline">تغيير</span>
              </button>
            </div>
            <div>
              <h2 className="pj-sans text-[20px] font-bold text-[#c8102e]">بياناتك</h2>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <input className={input} placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} />
                <input className={input} placeholder="رقم الموبايل" dir="ltr" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} />
              </div>
            </div>
            <p className="pj-serif text-[15px]">الدفع: كاش عند الاستلام</p>
          </div>
          <aside className="h-fit rounded-[10px] bg-white p-[19px] shadow-[0_2px_12px_rgba(0,0,0,0.09)]">
            <h2 className="pj-sans text-[20px] font-bold text-[#c8102e]">طلبك</h2>
            <div className="mt-3 rounded-[10px] bg-[#f7f7f7] px-[14px] py-[6px]">
              {cart.map((l) => {
                const it = getItemById(l.productId);
                return (
                  <div key={l.key} className="pj-serif flex min-h-[44px] items-center justify-between gap-3 border-b border-[#e3e3e3] py-2 text-[14px] last:border-0">
                    <span>
                      <b>{l.qty} × {it?.name}</b>
                      {l.options?.length ? <span className="block text-[12px] text-[#555]">{l.options.join(" - ")}</span> : null}
                    </span>
                    <b className="whitespace-nowrap">{linePrice(l)} ج.م</b>
                  </div>
                );
              })}
            </div>
            <div className="pj-serif mt-3 space-y-1 text-[15px]">
              <div className="flex justify-between"><span>المجموع</span><b>{subtotal} ج.م</b></div>
              {fee > 0 && <div className="flex justify-between"><span>خدمة التوصيل</span><b>{fee} ج.م</b></div>}
              <div className="flex justify-between text-[18px]"><b>الإجمالي</b><b>{subtotal + fee} ج.م</b></div>
            </div>
            <button
              type="button"
              disabled={!ok}
              onClick={() => {
                clearCart();
                setDone(String(Math.floor(100000 + Math.random() * 900000)));
              }}
              className="pj-sans mt-4 h-[44px] w-full rounded-[5px] bg-[#00783e] text-[16px] font-bold text-white disabled:opacity-50"
            >
              تأكيد الطلب
            </button>
            {!ok && <p className="pj-serif mt-2 text-center text-[13px] text-[#666]">اختار طريقة الطلب واكتب اسمك ورقم موبايل مصري صحيح.</p>}
          </aside>
        </div>
      )}
    </section>
  );
}
