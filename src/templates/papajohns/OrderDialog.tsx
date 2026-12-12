"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { branches } from "./data";

export default function OrderDialog() {
  const { optionsOpen, setOptionsOpen, order, setOrder, cart, setCartOpen } = useStore();
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [branch, setBranch] = useState<number | null>(null);
  useEffect(() => {
    if (!optionsOpen) return;
    setMethod(order?.method ?? "delivery");
    setAddress(order?.address ?? "");
    setBranch(order?.branchId ?? null);
  }, [optionsOpen, order]);
  if (!optionsOpen) return null;
  const close = () => setOptionsOpen(false);
  const ok = method === "delivery" ? address.trim().length > 2 : branch != null;
  const tab = (on: boolean) => `pj-sans h-[34px] flex-1 rounded-[10px] border text-[14px] font-bold ${on ? "border-[#00783e] bg-[#00783e] text-white" : "border-[#d6d6d6] bg-[#f2f2f2]"}`;
  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-black/50 px-[10px] py-[10px] md:py-[89px]" onClick={close}>
      <div className="anim-fade mx-auto w-full max-w-[520px] rounded-[6px] bg-white" onClick={(e) => e.stopPropagation()}>
        <div className="flex h-[60px] items-center justify-between border-b border-[#e5e5e5] px-[15px]">
          <h2 className="pj-sans text-[22px] font-bold text-[#c8102e]">طريقة الطلب</h2>
          <button type="button" aria-label="إغلاق" onClick={close} className="text-[#777]">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 4l16 16M20 4 4 20" /></svg>
          </button>
        </div>
        <div className="p-[15px]">
          <div className="flex gap-2">
            <button type="button" className={tab(method === "delivery")} onClick={() => setMethod("delivery")}>توصيل</button>
            <button type="button" className={tab(method === "pickup")} onClick={() => setMethod("pickup")}>استلام من الفرع</button>
          </div>
          {method === "delivery" ? (
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="اكتب عنوانك (المنطقة، الشارع، رقم العمارة)"
              className="pj-serif mt-[14px] h-[44px] w-full rounded-[6px] border border-[#ccc] px-3 text-[15px] outline-none focus:border-[#00783e]"
            />
          ) : (
            <div className="mt-[14px] rounded-[10px] bg-[#f7f7f7] px-[14px] py-[4px]">
              {branches.map((b) => (
                <label key={b.id} className="pj-serif flex min-h-[44px] cursor-pointer items-center gap-3 border-b border-[#e3e3e3] text-[15px] font-bold last:border-0">
                  <input type="radio" name="pj-branch" checked={branch === b.id} onChange={() => setBranch(b.id)} className="accent-[#00783e]" />
                  {b.name}
                </label>
              ))}
            </div>
          )}
          <button
            type="button"
            disabled={!ok}
            onClick={() => {
              setOrder(method === "delivery" ? { method, address: address.trim() } : { method, branchId: branch! });
              close();
              if (cart.length) setCartOpen(true);
            }}
            className="pj-sans mt-[16px] h-[42px] w-full rounded-[5px] bg-[#00783e] text-[15px] font-bold text-white disabled:opacity-50"
          >
            تأكيد
          </button>
        </div>
      </div>
    </div>
  );
}
