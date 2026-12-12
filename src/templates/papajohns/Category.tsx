"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { byCat, categories, type PJItem, type PJRow } from "./data";
import { container, PImg } from "./Shell";
import PriceDialog from "./PriceDialog";

export function AddBtn({ item, row, options }: { item: PJItem; row: PJRow; options: string[] }) {
  const { addItem, order, setOptionsOpen, setCartOpen } = useStore();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        addItem(item.id, 1, { unit: row.price, options: options.filter(Boolean) });
        setDone(true);
        setTimeout(() => setDone(false), 1200);
        if (!order) setOptionsOpen(true);
        else setCartOpen(true);
      }}
      className="pj-sans h-[28px] shrink-0 rounded-[5px] bg-[#00783e] px-[10px] text-[12px] font-bold text-white shadow-[0_2px_3px_rgba(0,0,0,0.2)]"
    >
      {done ? "✓" : "أضف"}
    </button>
  );
}

export function PriceRows({ item, rows, group }: { item: PJItem; rows: PJRow[]; group?: string }) {
  return (
    <div className="rounded-[10px] bg-[#f7f7f7] px-[18px] py-[10px]">
      {rows.map((r, i) => (
        <div key={i} className={`flex min-h-[45px] items-center gap-3 ${group ? "border-b border-[#e3e3e3]" : ""}`}>
          <span className="pj-serif flex-1 text-right text-[14px] font-bold">{r.label}</span>
          <span className="pj-serif text-[15px] font-bold whitespace-nowrap">{r.price} ج.م</span>
          <AddBtn item={item} row={r} options={[group ?? "", r.label]} />
        </div>
      ))}
    </div>
  );
}

function Card({ item, onPrices }: { item: PJItem; onPrices: (i: PJItem) => void }) {
  const drink = item.cat === "beverages";
  return (
    <div className="relative flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.09)] transition-shadow hover:shadow-[0_4px_18px_rgba(0,0,0,0.16)]">
      <PImg src={item.image} alt={item.name} className={drink ? "aspect-[734/524] w-full object-cover" : "mx-auto mt-[12px] aspect-[734/482] w-[calc(100%-24px)] object-contain"} />
      <div className="flex flex-1 flex-col px-[19px] pb-[19px] text-center">
        <h3 className="pj-sans mt-[18px] text-[22px] leading-[30px] font-bold text-[#c8102e] md:mt-[30px] md:text-[24px]">{item.name}</h3>
        <p className="pj-serif mt-[10px] line-clamp-2 min-h-[64px] text-[16px] leading-[27px] text-black">{item.desc}</p>
        {item.tabs ? (
          <div className="mt-auto pt-[34px]">
            <p className="pj-serif text-[16px] font-bold">{item.priceText}</p>
            <button
              type="button"
              onClick={() => onPrices(item)}
              className="pj-sans mt-[16px] mb-[15px] h-[38px] rounded-[5px] bg-[#00783e] px-[17px] text-[14px] font-bold text-white shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
            >
              عرض الأسعار
            </button>
          </div>
        ) : (
          <div className="mt-auto pt-[44px]">
            <PriceRows item={item} rows={item.rows ?? []} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Category({ cat }: { cat: string }) {
  const [open, setOpen] = useState<PJItem | null>(null);
  const title = categories.find((c) => c.id === cat)?.title;
  return (
    <section className={`${container} px-[12px] md:px-[11px]`}>
      <h1 className="pj-sans pt-[57px] pr-[6px] text-[27px] font-bold text-[#00875a] md:pt-[55px] md:text-[31px]">{title}</h1>
      <div className="mt-[50px] grid gap-[23px] md:grid-cols-2 lg:mt-[54px] lg:grid-cols-3 lg:px-[11px]">
        {byCat(cat).map((it) => (
          <Card key={it.id} item={it} onPrices={setOpen} />
        ))}
      </div>
      {open && <PriceDialog item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
