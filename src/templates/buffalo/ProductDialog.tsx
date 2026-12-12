"use client";

import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { groupsFor, type BBGroup, type BBItem } from "./data";
import { BImg } from "./Shell";
import { CheckCircle, Close, Minus, Plus } from "./icons";

const money = (n: number) => `ج.م ${n.toFixed(2)}`;

function Badge({ required }: { required: boolean }) {
  return required ? (
    <span className="flex h-[33px] items-center gap-1.5 rounded-md border border-[#9bd77f] bg-white px-2 text-[12px] text-[#111]">
      <CheckCircle size={15} className="text-[#46b31b]" />
      مطلوب
    </span>
  ) : (
    <span className="flex h-[33px] items-center rounded-md border border-[#dcdcdc] bg-[#f6f6f6] px-1.5 text-[12px] text-[#333]">اختياري</span>
  );
}

function Group({ g, picked, toggle }: { g: BBGroup; picked: string[]; toggle: (g: BBGroup, id: string) => void }) {
  return (
    <div className="pt-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[16px] text-[#111]">{g.title}</p>
          <p className="mt-3 text-[12px] text-[#333]">{g.max > 1 ? `اختر حتى ${g.max}` : "اختر 1"}</p>
        </div>
        <Badge required={g.required} />
      </div>
      {g.kind === "pill" && (
        <div className="mt-[18px] flex flex-wrap gap-2.5">
          {g.options.map((o) => {
            const on = picked.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => toggle(g, o.id)}
                className={`flex h-[43px] min-w-[108px] items-center justify-center gap-4 rounded-lg px-[17px] text-[14px] shadow-[0_1px_5px_rgba(0,0,0,0.1)] transition ${
                  on ? "border border-[#ff6200] bg-[#fff4ee]" : "border border-transparent bg-white"
                }`}
              >
                <span className="text-[#111]">{o.label}</span>
                {o.price > 0 && <span className="text-[13px] text-[#333]">+ ج.م {o.price}</span>}
              </button>
            );
          })}
        </div>
      )}
      {g.kind === "card" && g.id === "combo" && (
        <div className="mt-[18px] flex flex-col gap-2.5">
          {g.options.map((o) => {
            const on = picked.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => toggle(g, o.id)}
                className={`flex min-h-[65px] items-center gap-3 rounded-lg px-2.5 py-2 text-right shadow-[0_1px_5px_rgba(0,0,0,0.1)] transition ${
                  on ? "border border-[#ff6200] bg-[#fff4ee]" : "border border-transparent bg-white"
                }`}
              >
                {o.image && <BImg src={o.image} alt="" className="h-[34px] w-[34px] shrink-0 object-contain" />}
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-[#111]">{o.label}</span>
                  {o.sub && <span className="mt-2 block text-[12px] text-[#333]">{o.sub}</span>}
                </span>
                <span className="shrink-0 text-[12px] text-[#333]">+ ج.م {o.price}</span>
              </button>
            );
          })}
        </div>
      )}
      {g.kind === "card" && g.id !== "combo" && (
        <div className="mt-[18px] flex flex-wrap gap-2.5">
          {g.options.map((o) => {
            const on = picked.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => toggle(g, o.id)}
                className={`flex h-[124px] w-[108px] flex-col items-center justify-center gap-2 rounded-lg text-[12px] shadow-[0_1px_5px_rgba(0,0,0,0.1)] transition ${
                  on ? "border border-[#ff6200] bg-[#fff4ee]" : "border border-transparent bg-white"
                }`}
              >
                {o.image && <BImg src={o.image} alt="" className="h-[46px] w-[64px] object-contain" />}
                <span className="text-[#111]">{o.label}</span>
                {o.price > 0 && <span className="text-[#333]">+ ج.م {o.price}</span>}
              </button>
            );
          })}
        </div>
      )}
      {g.kind === "check" && (
        <div className="mt-[18px] flex flex-wrap gap-2.5">
          {g.options.map((o) => {
            const on = picked.includes(o.id);
            const full = !on && picked.length >= g.max;
            return (
              <button
                key={o.id}
                type="button"
                disabled={full}
                onClick={() => toggle(g, o.id)}
                className={`flex h-[43px] items-center gap-3 rounded-lg px-3 text-[12px] shadow-[0_1px_5px_rgba(0,0,0,0.1)] transition disabled:opacity-50 ${
                  on ? "border border-[#ff6200] bg-[#fff4ee]" : "border border-transparent bg-white"
                }`}
              >
                <span className={`flex h-[17px] w-[17px] items-center justify-center rounded-[3px] border ${on ? "border-[#ff6200] bg-[#ff6200] text-white" : "border-[#555] bg-white"}`}>
                  {on && <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="m2 6 3 3 5-6" /></svg>}
                </span>
                <span className="text-[#111]">{o.label}</span>
                <span className="text-[#333]">+ ج.م {o.price}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Qty({ qty, setQty }: { qty: number; setQty: (n: number) => void }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="تقليل"
        disabled={qty <= 1}
        onClick={() => setQty(qty - 1)}
        className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#e2e2e2] bg-white text-[#111] disabled:text-[#c4c4c4]"
      >
        <Minus size={18} />
      </button>
      <span className="w-6 text-center text-[18px]">{qty}</span>
      <button type="button" aria-label="زيادة" onClick={() => setQty(qty + 1)} className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#e2e2e2] bg-[#f3f3f3] text-[#111]">
        <Plus size={18} />
      </button>
    </div>
  );
}

export default function ProductDialog({ item, onClose }: { item: BBItem; onClose: () => void }) {
  const { addItem, order, setOptionsOpen, setCartOpen } = useStore();
  const groups = useMemo(() => groupsFor(item), [item]);
  const [picked, setPicked] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(groups.map((g) => [g.id, g.required ? [g.options[0].id] : []])),
  );
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const toggle = (g: BBGroup, id: string) =>
    setPicked((p) => {
      const cur = p[g.id] ?? [];
      if (g.max === 1) return { ...p, [g.id]: cur.includes(id) && !g.required ? [] : [id] };
      return { ...p, [g.id]: cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= g.max ? cur : [...cur, id] };
    });

  const extra = groups.reduce((a, g) => a + (picked[g.id] ?? []).reduce((s, id) => s + (g.options.find((o) => o.id === id)?.price ?? 0), 0), 0);
  const unit = item.price + extra;
  const total = unit * qty;

  const add = () => {
    const options = groups.flatMap((g) =>
      (picked[g.id] ?? [])
        .map((id) => g.options.find((o) => o.id === id))
        .filter((o) => o && o.id !== "none")
        .map((o) => o!.label),
    );
    addItem(item.id, qty, { unit, options });
    onClose();
    if (!order) setOptionsOpen(true);
    else setCartOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center lg:items-center">
      <div className="anim-fade absolute inset-0 bg-black/45" onClick={onClose} />
      <div className="anim-up bb-sheet relative h-full w-full overflow-y-auto bg-white pb-24 lg:flex lg:overflow-hidden lg:pb-0 lg:h-[min(791px,calc(100dvh-77px))] lg:max-w-[1111px] lg:rounded-[14px]">
        {/* image + qty + total (right column on desktop) */}
        <div className="shrink-0 bg-[#f7f7f7] pb-4 lg:pb-0 px-[14px] pt-[14px] lg:w-[327px] lg:px-[23px] lg:pt-[23px]">
          <div className="overflow-hidden rounded-lg border border-[#e2e2e2] bg-white">
            <div className="overflow-hidden"><BImg src={item.image} alt={item.name} eager className="mx-auto aspect-[534/396] w-full max-w-[420px] object-cover lg:aspect-square lg:max-w-none lg:scale-[1.12]" /></div>
            <div className="flex h-[65px] items-center justify-between border-t border-[#e2e2e2] px-3.5">
              <span className="text-[18px] text-[#111]">الكمية</span>
              <Qty qty={qty} setQty={setQty} />
            </div>
          </div>
          <div className="mt-6 hidden rounded-lg bg-white p-[18px] lg:block">
            <p className="text-[13px] text-[#333]">شامل الضريبة</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[18px] font-bold text-[#111]">المجموع</span>
              <span className="text-[18px] text-[#111]">{money(total)}</span>
            </div>
            <button type="button" onClick={add} className="mt-[22px] h-[56px] w-full rounded-lg bg-[#ff6200] text-[16px] font-bold text-white transition hover:bg-[#e85900]">
              أضف إلى السلة
            </button>
          </div>
        </div>
        {/* details + options */}
        <div className="min-h-0 flex-1 px-[14px] pb-6 lg:overflow-y-auto lg:px-[23px] lg:pt-[22px] lg:pb-8">
          <div className="pt-5 lg:pt-0 lg:pl-[60px]">
            <h2 className="text-[28px] leading-tight font-extrabold text-[#111] lg:text-[34px]">{item.name}</h2>
            <p className="mt-3 text-[14px] leading-7 text-[#333]">{item.desc}</p>
          </div>
          <div className="mt-4 border-t-2 border-dashed border-[#e6e6e6]" />
          {groups.map((g) => (
            <Group key={g.id} g={g} picked={picked[g.id] ?? []} toggle={toggle} />
          ))}
        </div>
        <button
          type="button"
          aria-label="إغلاق"
          onClick={onClose}
          className="fixed top-[14px] left-[14px] z-10 lg:absolute flex h-10 w-10 items-center justify-center rounded-lg bg-[#efefef] text-[#555] shadow-sm"
        >
          <Close size={16} />
        </button>
        {/* mobile sticky total */}
        <div className="fixed inset-x-0 bottom-0 z-10 border-t border-[#eee] bg-white px-[14px] py-3 lg:hidden">
          <button type="button" onClick={add} className="flex h-[54px] w-full items-center justify-between rounded-lg bg-[#ff6200] px-5 text-[16px] font-bold text-white">
            <span>أضف إلى السلة</span>
            <span>{money(total)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
