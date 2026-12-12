"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatPrice, getById, promo, store, upsellIds } from "@/data/menu";
import { linePrice, useStore } from "@/lib/store";
import { Img } from "./Shell";
import { OrderInfoRow, ProductRail, QtyStepper } from "./ui";
import { IconArrowLeft, IconArrowRight, IconBag, IconChevronDown, IconChevronUp, IconClose, IconPencil, IconTag, IconTrash } from "./icons";

export function Overlay({ onClose, children, side = "left" }: { onClose: () => void; children: React.ReactNode; side?: "left" | "full" }) {
  return (
    <div className="fixed inset-0 z-40">
      <div className="anim-fade absolute inset-0 bg-black/50" onClick={onClose} />
      <div
        role="dialog"
        className={`anim-drawer absolute top-0 left-0 flex h-dvh w-full flex-col bg-white ${side === "left" ? "md:w-[560px]" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}

export function DrawerHeader({ title, count, onClose }: { title: string; count?: number; onClose: () => void }) {
  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-4">
      <div className="flex items-center gap-4">
        <button type="button" aria-label="إغلاق" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full bg-page text-ink">
          <IconClose size={20} />
        </button>
        <h2 className="text-[20px] font-bold text-ink">{title}</h2>
        {count !== undefined && (
          <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-page px-1.5 text-[13px] font-bold text-ink">{count}</span>
        )}
      </div>
      <button type="button" aria-label="Switch to English" className="flex h-11 w-11 items-center justify-center rounded-full bg-page text-[19px] font-bold text-ink">
        En
      </button>
    </header>
  );
}

export default function CartDrawer() {
  const router = useRouter();
  const { cartOpen, setCartOpen, cart, count, subtotal, setQty, order, setOptionsOpen, promoApplied, setPromoApplied } = useStore();
  const [promoOpen, setPromoOpen] = useState(false);
  const [code, setCode] = useState("");
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  if (!cartOpen) return null;
  const close = () => setCartOpen(false);
  const discount = promoApplied ? Math.round(subtotal * promo.percent) / 100 : 0;
  const total = subtotal - discount + store.serviceFee;
  const upsell = upsellIds.map(getById).filter(Boolean) as NonNullable<ReturnType<typeof getById>>[];

  return (
    <Overlay onClose={close}>
      <DrawerHeader title="سلة المشتريات" count={count} onClose={close} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <OrderInfoRow />
        {cart.length === 0 ? (
          <div className="flex flex-col items-center pt-20 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-page text-faint">
              <IconBag size={40} />
            </span>
            <h3 className="mt-5 text-[18px] font-bold text-ink">سلتك فارغة</h3>
            <p className="mt-1 text-[14px] text-muted">أضف منتجاتك المفضلة، وستظهر هنا.</p>
            <button type="button" onClick={close} className="mt-6 h-[48px] rounded-xl bg-brand px-8 text-[15px] font-bold text-white">
              العودة إلى القائمة
            </button>
          </div>
        ) : (
          <>
            <h3 className="mt-6 mb-3 text-[15px] font-bold text-ink">منتجاتك</h3>
            <div className="flex flex-col gap-5">
              {cart.map((l) => {
                const p = getById(l.productId)!;
                return (
                  <article key={l.key}>
                    <div className="flex items-start gap-3">
                      <Img src={p.image} alt={p.name} className="h-16 w-16 rounded-xl object-cover" />
                      <div className="flex flex-1 flex-col">
                        <h4 className="text-[15px] font-bold text-ink">{p.name}</h4>
                        {l.choices && <p className="text-[13px] text-muted">{l.choices.join("، ")}</p>}
                        {l.note && <p className="text-[13px] text-muted">{l.note}</p>}
                        <strong className="mt-2 text-[14px] font-bold text-ink">
                          {formatPrice(linePrice(l))} {store.currencyShort}
                        </strong>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="w-[125px]">
                        <QtyStepper qty={l.qty} onChange={(n) => setQty(l.key, n)} />
                      </div>
                      <div className="flex items-center gap-5">
                        <button
                          type="button"
                          onClick={() => {
                            close();
                            router.push(`/product/${p.category}/${p.slug}/`);
                          }}
                          className="flex items-center gap-1 text-[14px] font-bold text-[#4b5563]"
                        >
                          <IconPencil size={15} />
                          تعديل
                        </button>
                        <button type="button" onClick={() => setQty(l.key, 0)} className="flex items-center gap-1 text-[14px] font-bold text-brand">
                          <IconTrash size={15} />
                          إزالة
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <button type="button" onClick={close} className="mt-10 flex items-center gap-2 text-[14px] font-bold text-brand">
              <IconArrowRight size={16} />
              إضافة منتجات أخرى
            </button>

            <div className="mt-10">
              <ProductRail title="قد يعجبك ايضا" items={upsell} />
            </div>

            <div className="mt-12 border-y border-line">
              <button
                type="button"
                aria-expanded={promoOpen}
                onClick={() => setPromoOpen(!promoOpen)}
                className="flex h-[56px] w-full items-center gap-3 text-right"
              >
                <IconTag size={20} className="text-brand" />
                <strong className="flex-1 text-[15px] font-bold text-ink">هل لديك رمز ترويجي؟</strong>
                {promoOpen ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}
              </button>
            </div>
            {promoOpen && (
              <div className="mt-3">
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      setPromoMsg(null);
                    }}
                    aria-label="رمز العرض"
                    placeholder="أدخل الرمز"
                    className="h-[46px] flex-1 rounded-xl border border-line px-3 text-[14px] outline-none placeholder:text-faint focus:border-brand"
                  />
                  <button
                    type="button"
                    disabled={!code}
                    onClick={() => {
                      const ok = code.trim().toLowerCase() === promo.code;
                      setPromoApplied(ok);
                      setPromoMsg(ok ? "تم تطبيق الرمز" : "الرمز غير صالح");
                    }}
                    className="h-[46px] rounded-xl bg-brand px-5 text-[15px] font-bold text-white disabled:bg-[#e0e0e0] disabled:text-faint"
                  >
                    تطبيق
                  </button>
                </div>
                {promoMsg && <p className={`mt-2 text-[13px] ${promoApplied ? "text-[#16a34a]" : "text-brand"}`}>{promoMsg}</p>}
              </div>
            )}
          </>
        )}
      </div>

      {cart.length > 0 && (
        <footer className="shrink-0 border-t border-line bg-white px-4 pt-3 pb-4">
          <dl className="flex flex-col gap-1.5 text-[14px]">
            <div className="flex justify-between text-muted">
              <dt>المجموع الفرعي</dt>
              <dd>
                {formatPrice(subtotal)} {store.currencyShort}
              </dd>
            </div>
            {order ? (
              <>
                {discount > 0 && (
                  <div className="flex justify-between text-[#16a34a]">
                    <dt>الخصم</dt>
                    <dd>
                      -{formatPrice(discount)} {store.currencyShort}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <dt>رسوم خدمات</dt>
                  <dd>
                    {formatPrice(store.serviceFee)} {store.currencyShort}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">الإجمالي</dt>
                  <dd className="text-[18px] font-bold text-ink">
                    {formatPrice(total)} {store.currencyShort}
                  </dd>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between">
                <dt className="text-muted">المجموع النهائي</dt>
                <dd className="font-bold text-ink">يحدد لاحقاً</dd>
              </div>
            )}
          </dl>
          <button
            type="button"
            onClick={() => {
              if (!order) {
                setOptionsOpen(true);
                return;
              }
              close();
              router.push("/checkout/");
            }}
            className="mt-3 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand text-[15px] font-bold text-ink transition hover:bg-brand-dark hover:text-white"
          >
            متابعة الدفع
            <IconArrowLeft size={18} />
          </button>
        </footer>
      )}
    </Overlay>
  );
}
