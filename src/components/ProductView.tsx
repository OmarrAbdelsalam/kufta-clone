"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { boxUpsellIds, formatPrice, getById, reviews, store, upsellIds } from "@/data/menu";
import { useStore } from "@/lib/store";
import { Img } from "./Shell";
import { PageHeader, ProductRail, QtyStepper } from "./ui";
import { IconArrowLeft, IconChat, IconCheck, IconMinus, IconPlus, IconStar } from "./icons";

export function ReviewsBlock() {
  const r = reviews[0];
  return (
    <section className="rounded-2xl border border-line bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[16px] font-bold text-ink">آراء العملاء</p>
        <button type="button" className="text-[14px] font-bold text-brand">
          عرض المزيد
        </button>
      </div>
      <div className="rounded-xl bg-soft p-4">
        <p className="text-[15px] font-bold text-ink">{r.name}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="flex text-[#fbbf24]" aria-label={`${r.stars} Stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <IconStar key={i} size={16} className={i < r.stars ? "" : "text-line"} />
            ))}
          </span>
          <span className="text-[13px] text-muted">{r.when}</span>
        </div>
        <p className="mt-2 text-[14px] text-ink">{r.text}</p>
      </div>
    </section>
  );
}

export default function ProductView({ id }: { id: string }) {
  const product = getById(id)!;
  const router = useRouter();
  const { addItem } = useStore();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const choices = product.choices;
  const useCounters = !!choices && choices.max > choices.options.length;
  const [picked, setPicked] = useState<number[]>(() => (choices ? choices.options.map(() => 0) : []));
  const pickedCount = picked.reduce((a, b) => a + b, 0);
  const remaining = choices ? choices.max - pickedCount : 0;
  const extra = choices ? choices.options.reduce((a, o, i) => a + (o.extra ?? 0) * picked[i], 0) : 0;
  const unit = product.price + extra;
  const ready = !choices || remaining === 0;
  const upsell = useMemo(
    () => (choices ? boxUpsellIds : upsellIds).map(getById).filter((p) => p && p.id !== product.id) as NonNullable<ReturnType<typeof getById>>[],
    [choices, product.id],
  );

  const toggle = (i: number, delta: number) => {
    setPicked((prev) => {
      const next = [...prev];
      const val = Math.max(0, next[i] + delta);
      if (delta > 0 && pickedCount >= (choices?.max ?? 0)) return prev;
      next[i] = useCounters ? val : val > 0 ? 1 : 0;
      return next;
    });
  };

  const submit = () => {
    if (!ready) {
      document.getElementById("choices")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const chosen = choices ? choices.options.flatMap((o, i) => Array(picked[i]).fill(o.name) as string[]) : undefined;
    addItem(product.id, qty, { choices: chosen, extra, note: note || undefined });
    router.push(`/category/${product.category}/`);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-page md:min-h-full">
      <PageHeader home compact />
      <div className="bg-white">
        <Img src={product.image} alt={product.nameEn} className="aspect-[500/468] w-full object-cover md:aspect-[533/502]" />
        <div className="border-b border-line px-4 pt-5 pb-4">
          <h1 className="text-[22px] leading-8 font-bold text-ink">{product.name}</h1>
          <p className="mt-3 text-[18px] font-bold text-brand">
            {formatPrice(product.price)} {store.currency}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 pt-4 pb-6">
        {product.description && (
          <div className="rounded-2xl border border-line bg-white p-4">
            <p className="text-[17px] font-bold text-ink">الوصف</p>
            <p className="mt-2 text-[14px] text-ink">{product.description}</p>
          </div>
        )}

        {choices && (
          <section id="choices" className="rounded-2xl border border-line bg-white p-4" aria-label="اختيارك من">
            <h2 className="flex items-start justify-between">
              <span className="flex flex-col">
                <span className="text-[17px] font-bold text-ink">اختيارك من</span>
                <span className={`mt-1 text-[14px] font-bold ${remaining === 0 ? "text-[#16a34a]" : "text-muted"}`}>
                  {remaining === 0 ? "تم الاختيار" : `متبقي ${remaining}`}
                </span>
              </span>
              <span className="text-[14px] text-muted">اختر {choices.max} خيارات</span>
            </h2>
            <div className="mt-3 flex flex-col gap-2.5">
              {choices.options.map((o, i) => (
                <div
                  key={i}
                  role={useCounters ? undefined : "checkbox"}
                  aria-checked={useCounters ? undefined : picked[i] > 0}
                  onClick={() => !useCounters && toggle(i, picked[i] ? -1 : 1)}
                  className={`flex min-h-[50px] items-center gap-3 rounded-xl border px-3 py-2 ${
                    picked[i] ? "border-brand/50 bg-brand/[0.03]" : "border-line"
                  } ${useCounters ? "" : "cursor-pointer"}`}
                >
                  {!useCounters && (
                    <span
                      className={`flex h-[22px] w-[22px] items-center justify-center rounded border-2 ${
                        picked[i] ? "border-brand bg-brand text-white" : "border-[#4b5563]"
                      }`}
                    >
                      {picked[i] > 0 && <IconCheck size={14} />}
                    </span>
                  )}
                  <span className="flex flex-1 flex-col">
                    <span className="text-[15px] font-bold text-ink">{o.name}</span>
                    {o.extra && <span className="text-[13px] font-bold text-brand">+ {store.currency} {formatPrice(o.extra)}</span>}
                  </span>
                  {useCounters && (
                    <span className="flex items-center gap-2">
                      <button type="button" aria-label="زيادة" onClick={() => toggle(i, 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-brand">
                        <IconPlus size={16} />
                      </button>
                      <span className="w-5 text-center font-bold">{picked[i]}</span>
                      <button type="button" aria-label="تقليل" onClick={() => toggle(i, -1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-brand">
                        <IconMinus size={16} />
                      </button>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fee8e8] text-brand">
              <IconChat size={20} />
            </span>
            <div className="flex flex-1 flex-col">
              <span className="text-[16px] font-bold text-ink">ملاحظات</span>
              <p className="text-[13px] text-muted">ملاحظة خاصة بهذا المنتج فقط.</p>
            </div>
            <span className="rounded-md bg-page px-2 py-0.5 text-[13px] text-muted">اختياري</span>
          </div>
          <textarea
            aria-label="ملاحظات"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="أخبرنا كيف تفضل تجهيز هذا المنتج…"
            className="mt-4 h-[108px] w-full resize-y rounded-xl border border-line p-3 text-[14px] outline-none placeholder:text-faint focus:border-brand"
          />
        </div>

        <ReviewsBlock />

        <div className="pt-2">
          <ProductRail title="عادة يشترى مع" items={upsell} />
        </div>
      </div>

      <div className="h-[84px]" />
      <div className="fixed right-0 bottom-0 z-20 flex w-full gap-2 border-t border-line bg-white px-3 py-2.5 md:w-5/12">
        <div className="w-[134px]">
          <QtyStepper size="lg" qty={qty} onChange={(n) => setQty(Math.max(1, n))} />
        </div>
        <button
          type="button"
          onClick={submit}
          className={`flex h-[52px] flex-1 items-center justify-center gap-2 rounded-xl text-[14px] font-bold text-ink transition ${
            ready ? "bg-brand hover:bg-brand-dark hover:text-white" : "bg-brand"
          }`}
        >
          {ready ? (
            <>
              <span>اضف للسلة</span>
              <span>
                {formatPrice(unit * qty)} {store.currency}
              </span>
            </>
          ) : (
            <span>أكمل اختياراتك</span>
          )}
          <IconArrowLeft size={18} />
        </button>
      </div>
    </div>
  );
}
