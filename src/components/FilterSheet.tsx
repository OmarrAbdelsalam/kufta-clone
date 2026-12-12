"use client";

import { useEffect, useState } from "react";
import { useStore, type SortKey } from "@/lib/store";
import { IconChevronDown, IconClose } from "./icons";

const options: { key: Exclude<SortKey, null>; group: string; label: string }[] = [
  { key: "price-asc", group: "السعر", label: "الأقل إلى الأعلى" },
  { key: "price-desc", group: "السعر", label: "الأعلى إلى الأقل" },
  { key: "name-asc", group: "الاسم", label: "أ - ي" },
  { key: "name-desc", group: "الاسم", label: "ي - أ" },
  { key: "date-new", group: "التاريخ", label: "الأحدث" },
  { key: "date-old", group: "التاريخ", label: "الأقدم" },
];

export default function FilterSheet() {
  const { filterOpen, setFilterOpen, sort, setSort } = useStore();
  const [draft, setDraft] = useState<SortKey>(sort);
  useEffect(() => {
    if (filterOpen) setDraft(sort);
  }, [filterOpen, sort]);
  if (!filterOpen) return null;
  const close = () => setFilterOpen(false);
  return (
    <div className="fixed inset-0 z-40">
      <div className="anim-fade absolute inset-0 bg-black/50" onClick={close} />
      <div role="dialog" className="anim-fade absolute inset-0 flex flex-col bg-page md:right-auto md:left-0 md:w-[560px]">
        <header className="flex h-[64px] shrink-0 items-center justify-between border-b border-line bg-white px-4">
          <h1 className="text-[20px] font-bold text-ink">التصفية والترتيب</h1>
          <button type="button" aria-label="إغلاق" onClick={close} className="flex h-10 w-10 items-center justify-center rounded-full bg-page text-ink">
            <IconClose size={18} />
          </button>
        </header>
        <nav className="flex-1 overflow-y-auto px-4 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-bold text-ink">الترتيب</h2>
            <button type="button" disabled={!draft} onClick={() => setDraft(null)} className="text-[14px] text-ink disabled:text-faint">
              إعادة تعيين
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {options.map((o) => (
              <button
                key={o.key}
                type="button"
                aria-pressed={draft === o.key}
                onClick={() => setDraft(o.key)}
                className={`flex h-[69px] flex-col items-start justify-center rounded-xl border bg-white px-3 text-right ${
                  draft === o.key ? "border-2 border-ink bg-soft" : "border-line"
                }`}
              >
                <span className="text-[14px] text-muted">{o.group}</span>
                <strong className="text-[15px] font-bold text-ink">{o.label}</strong>
              </button>
            ))}
          </div>
          <div className="mt-10 flex items-center justify-between">
            <span className="text-[15px] font-bold text-ink">التصفية</span>
            <button type="button" className="px-6 text-[14px] text-brand">
              مسح الكل
            </button>
          </div>
          <div className="mt-6 rounded-2xl bg-white px-7 py-3">
            {["الاصناف", "السعر"].map((t) => (
              <button key={t} type="button" className="flex h-[50px] w-full items-center justify-between text-[16px] font-bold text-ink">
                {t}
                <IconChevronDown size={18} />
              </button>
            ))}
            <button type="button" className="flex h-[50px] w-full items-center text-[16px] font-bold text-ink">
              المنتجات المتاحة
            </button>
          </div>
        </nav>
        <footer className="shrink-0 border-t border-line bg-white px-4 py-3">
          <button
            type="button"
            disabled={draft === sort}
            onClick={() => {
              setSort(draft);
              close();
            }}
            className="h-[48px] w-full rounded-xl bg-brand text-[15px] font-bold text-white disabled:bg-[#9e9e9e]"
          >
            عرض النتائج
          </button>
        </footer>
      </div>
    </div>
  );
}
