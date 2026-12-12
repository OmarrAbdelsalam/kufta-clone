"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { branches, fmt, getItemById } from "./data";
import { DELIVERY_FEE } from "./CartDrawer";
import { BImg } from "./Shell";
import { CheckCircle } from "./icons";

const box = "rounded-xl border border-[#e2e2e2] bg-white p-5 lg:p-6";
const input = "h-[52px] w-full rounded-lg border border-[#dcdcdc] bg-white px-4 text-[15px] outline-none focus:border-[#ff6200]";

export default function BuffaloCheckout() {
  const { cart, subtotal, linePrice, order, setOptionsOpen, clearCart, hydrated } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pay, setPay] = useState<"cash" | "card">("cash");
  const [done, setDone] = useState<string | null>(null);
  const fee = order?.method === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  if (done)
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[520px] flex-col items-center justify-center px-6 py-16 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#fff4ee] text-[#ff6200]">
          <CheckCircle size={44} />
        </span>
        <h1 className="mt-6 text-[28px] font-extrabold">تم استلام طلبك</h1>
        <p className="mt-3 text-[15px] leading-7 text-[#555]">رقم الطلب {done}. ده عرض تجريبي، مفيش طلب حقيقي اتبعت.</p>
        <Link href="/buffalo/menu/" className="mt-8 rounded-lg bg-[#ff6200] px-8 py-3.5 text-[16px] font-bold text-white">الرجوع للقائمة</Link>
      </div>
    );

  if (hydrated && cart.length === 0)
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[520px] flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="text-[26px] font-extrabold">سلتك فاضية</h1>
        <Link href="/buffalo/menu/" className="mt-6 rounded-lg bg-[#ff6200] px-8 py-3.5 text-[16px] font-bold text-white">تصفح القائمة</Link>
      </div>
    );

  const ready = !!order && name.trim().length > 1 && /^01\d{9}$/.test(phone.trim());
  const where = order ? (order.method === "delivery" ? order.address : branches.find((b) => b.id === order.branchId)?.name) : null;

  return (
    <div className="mx-auto max-w-[1016px] px-[14px] py-8 lg:px-0 lg:py-12">
      <h1 className="text-[30px] font-extrabold lg:text-[40px]">إتمام الطلب</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <section className={box}>
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold">{order?.method === "pickup" ? "استلام من" : "توصيل إلى"}</h2>
              <button type="button" onClick={() => setOptionsOpen(true)} className="text-[14px] font-semibold text-[#ff6200] underline underline-offset-4">
                {order ? "تغيير" : "اختر"}
              </button>
            </div>
            <p className="mt-3 text-[15px] text-[#333]">{where ?? "لسه مختارتش طريقة الطلب"}</p>
          </section>
          <section className={box}>
            <h2 className="text-[18px] font-bold">بياناتك</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input className={input} placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} />
              <input className={input} placeholder="رقم الموبايل" inputMode="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))} />
            </div>
          </section>
          <section className={box}>
            <h2 className="text-[18px] font-bold">طريقة الدفع</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {(
                [
                  ["cash", "كاش عند الاستلام"],
                  ["card", "كارت عند الاستلام"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPay(id)}
                  className={`h-[46px] rounded-lg px-5 text-[14px] shadow-[0_1px_5px_rgba(0,0,0,0.1)] ${pay === id ? "border border-[#ff6200] bg-[#fff4ee]" : "border border-transparent bg-white"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>
        <aside className={`${box} h-fit`}>
          <h2 className="text-[18px] font-bold">طلبك</h2>
          <ul className="mt-4 space-y-3">
            {cart.map((l) => {
              const it = getItemById(l.productId);
              if (!it) return null;
              return (
                <li key={l.key} className="flex gap-3">
                  <BImg src={it.image} alt="" className="h-[48px] w-[64px] shrink-0 rounded-md object-cover" />
                  <div className="min-w-0 flex-1 text-[14px]">
                    <p className="font-semibold">
                      {l.qty} × {it.name}
                    </p>
                    {l.options?.length ? <p className="mt-0.5 text-[12px] text-[#777]">{l.options.join("، ")}</p> : null}
                  </div>
                  <span className="shrink-0 text-[14px]">{fmt(linePrice(l))} ج.م</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 space-y-2 border-t-2 border-dashed border-[#e6e6e6] pt-4 text-[14px] text-[#555]">
            <div className="flex justify-between"><span>المجموع الفرعي</span><span>{fmt(subtotal)} ج.م</span></div>
            {fee > 0 && <div className="flex justify-between"><span>رسوم التوصيل</span><span>{fee} ج.م</span></div>}
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="text-[12px] text-[#555]">شامل الضريبة</p>
              <p className="text-[18px] font-bold">المجموع</p>
            </div>
            <span className="text-[18px]">ج.م {total.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={() => {
              clearCart();
              setDone(String(Math.floor(100000 + Math.random() * 900000)));
            }}
            className="mt-5 h-[56px] w-full rounded-lg bg-[#ff6200] text-[17px] font-bold text-white disabled:bg-[#ffb88a]"
          >
            تأكيد الطلب
          </button>
          {!ready && <p className="mt-2 text-center text-[12px] text-[#777]">اختار طريقة الطلب واكتب اسمك ورقم موبايل مصري صحيح.</p>}
        </aside>
      </div>
    </div>
  );
}
