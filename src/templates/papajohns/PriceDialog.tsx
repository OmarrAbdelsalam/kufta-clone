"use client";

import { useEffect, useState } from "react";
import type { PJItem } from "./data";
import { PriceRows } from "./Category";
import { PImg } from "./Shell";

export default function PriceDialog({ item, onClose }: { item: PJItem; onClose: () => void }) {
  const tabs = item.tabs ?? [];
  const [tab, setTab] = useState(tabs[0]?.id);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", k);
    };
  }, [onClose]);
  const cur = tabs.find((t) => t.id === tab) ?? tabs[0];
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 px-[10px] py-[10px] md:py-[89px]" onClick={onClose}>
      <div className="anim-fade relative mx-auto w-full max-w-[770px] rounded-[6px] bg-white" onClick={(e) => e.stopPropagation()}>
        <div className="flex h-[69px] items-center justify-between border-b border-[#e5e5e5] px-[15px]">
          <h2 className="pj-sans text-[22px] font-bold text-[#c8102e] md:text-[25px]">{item.name}</h2>
          <button type="button" aria-label="إغلاق" onClick={onClose} className="text-[#777] hover:text-black">
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 4l16 16M20 4 4 20" /></svg>
          </button>
        </div>
        <div className="px-[15px] pb-[38px]">
          <PImg src={item.image} alt={item.name} className="mx-auto mt-[18px] aspect-[734/482] w-full max-w-[375px] object-contain" />
          <p className="pj-serif mt-[8px] text-center text-[16px] leading-[27px]">{item.desc}</p>
          <div className="mt-[26px] flex flex-wrap gap-[6px] border-y border-[#e5e5e5] py-[19px] md:py-[19px]">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`pj-sans h-[32px] rounded-[10px] border px-[13px] text-[14px] font-bold transition ${
                  t.id === cur?.id ? "border-[#00783e] bg-[#00783e] text-white" : "border-[#d6d6d6] bg-[#f2f2f2] text-[#222]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {cur?.groups.map((g) => (
            <div key={g.title}>
              <h3 className="pj-sans mt-[18px] mb-[12px] text-center text-[20px] text-[#00783e]">{g.title}</h3>
              <PriceRows item={item} rows={g.rows} group={g.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
