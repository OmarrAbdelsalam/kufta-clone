"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatPrice, getById, promo, store, upsellIds } from "@/data/menu";
import { useStore } from "@/lib/store";
import { ProductRail } from "@/components/ui";
import { IconArrowRight, IconCheck, IconChevronDown, IconChevronUp, IconDoc, IconEgyptFlag, IconGift } from "@/components/icons";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="relative block">
      <span className="pointer-events-none absolute -top-2.5 right-3 bg-white px-1 text-[13px] text-muted">
        {label}
        {required && " *"}
      </span>
      {children}
    </label>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { order, orderLabel, subtotal, promoApplied, setOptionsOpen } = useStore();
  const [contactOpen, setContactOpen] = useState(true);
  const [noteOpen, setNoteOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+20");
  const discount = promoApplied ? Math.round(subtotal * promo.percent) / 100 : 0;
  const total = subtotal - discount + (order ? store.serviceFee : 0);
  const upsell = upsellIds.map(getById).filter(Boolean) as NonNullable<ReturnType<typeof getById>>[];
  const inputCls = "h-[54px] w-full rounded-lg border border-[#d1d5db] px-3 text-[15px] outline-none focus:border-brand";

  return (
    <main className="min-h-dvh bg-page md:min-h-full">
      <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-line bg-white px-4">
        <div className="flex items-center gap-4">
          <button type="button" aria-label="رجوع" onClick={() => router.back()} className="flex h-11 w-11 items-center justify-center rounded-full bg-page text-ink">
            <IconArrowRight size={20} />
          </button>
          <h1 className="text-[20px] font-bold text-ink">أكمل طلبك</h1>
        </div>
        <button type="button" aria-label="Switch to English" className="flex h-11 w-11 items-center justify-center rounded-full bg-page text-[19px] font-bold text-ink">
          En
        </button>
      </header>

      <div className="flex flex-col gap-4 p-2.5 pb-28">
        <section aria-label="بيانات التواصل" className="overflow-hidden rounded-2xl border border-line bg-white">
          <h2>
            <button type="button" onClick={() => setContactOpen(!contactOpen)} className="flex h-[58px] w-full items-center gap-3 border-b border-line px-4 text-right">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold ${saved ? "bg-[#dcfce7] text-[#16a34a]" : "bg-page text-ink"}`}>
                {saved ? <IconCheck size={15} /> : "1"}
              </span>
              <span className="flex-1 text-[17px] font-bold text-ink">بيانات التواصل</span>
              <span className="flex items-center gap-1 text-[14px] font-bold text-brand">
                {contactOpen ? "إخفاء" : "تعديل"}
                {contactOpen ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
              </span>
            </button>
          </h2>
          {contactOpen && (
            <div className="flex flex-col gap-4 p-4">
              <div className="flex items-center justify-between rounded-xl bg-page px-3 py-3">
                <span className="text-[14px] text-muted">لديك حساب؟ استخدم بياناتك المحفوظة.</span>
                <button type="button" onClick={() => router.push("/profile/")} className="h-[40px] rounded-lg border border-brand bg-white px-4 text-[13px] font-bold text-brand">
                  تسجيل الدخول
                </button>
              </div>
              <Field label="الاسم" required>
                <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
              </Field>
              <Field label="رقم الهاتف" required>
                <div className={`${inputCls} flex items-center gap-2`} dir="ltr">
                  <IconEgyptFlag />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 outline-none" inputMode="tel" />
                </div>
              </Field>
              <Field label="البريد الإلكتروني">
                <input type="email" className={inputCls} dir="ltr" />
              </Field>
            </div>
          )}
        </section>

        <section aria-label="الاستلام" className="rounded-2xl border border-line bg-white p-4">
          <h2>
            <button type="button" onClick={() => setOptionsOpen(true)} className="flex w-full items-center gap-3 text-right">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                <IconCheck size={15} />
              </span>
              <span className="flex-1 text-[17px] font-bold text-ink">{order?.method === "delivery" ? "التوصيل" : "الاستلام"}</span>
              <span className="text-[14px] font-bold text-brand">تعديل</span>
            </button>
          </h2>
          <p className="mt-1 pr-10 text-[14px] text-muted">
            {order ? `${orderLabel?.split("·")[1]?.trim()} · من الداخل · ٣٠ دقيقه` : "اختر طريقة ومكان الطلب"}
          </p>
        </section>

        <section aria-label="إضافة ملاحظة للطلب" className="px-2">
          <h2>
            <button type="button" onClick={() => setNoteOpen(!noteOpen)} className="flex h-[48px] w-full items-center gap-3 text-right">
              <IconGift size={18} className="text-ink" />
              <span className="flex-1 text-[15px] font-bold text-ink">إضافة ملاحظة للطلب</span>
              <span className="flex items-center gap-1 text-[14px] font-bold text-brand">
                إضافة
                <IconChevronDown size={14} />
              </span>
            </button>
          </h2>
          {noteOpen && <textarea placeholder="اكتب ملاحظتك هنا…" className="mt-2 h-24 w-full rounded-xl border border-line bg-white p-3 text-[14px] outline-none focus:border-brand" />}
        </section>

        <section className="rounded-2xl border border-line bg-white p-4">
          <ProductRail title="قد يعجبك ايضا" items={upsell} />
        </section>

        <section aria-label="الدفع والملخص" className="rounded-2xl border border-line bg-white p-4">
          <h2 className="flex items-center gap-3">
            <IconDoc size={20} className="text-muted" />
            <span className="flex-1 text-[17px] font-bold text-ink">الدفع والملخص</span>
            <span className="text-[14px] font-bold text-faint">أدخل التفاصيل</span>
          </h2>
          <p className="mt-2 pr-8 text-[15px] font-bold text-ink">
            {formatPrice(total)} {store.currencyShort}
          </p>
        </section>
      </div>

      <div className="fixed right-0 bottom-0 z-20 w-full border-t border-line bg-white px-4 py-3 md:w-5/12">
        <button
          type="button"
          onClick={() => {
            if (name.trim() && phone.replace(/\D/g, "").length > 6) {
              setSaved(true);
              setContactOpen(false);
            }
          }}
          className="h-[52px] w-full rounded-xl bg-brand-dark text-[15px] font-bold text-white shadow"
        >
          {saved ? "تم حفظ البيانات (نسخة عرض)" : "حفظ بيانات التواصل"}
        </button>
      </div>
    </main>
  );
}
