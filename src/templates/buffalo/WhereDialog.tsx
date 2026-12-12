"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { branches } from "./data";
import { Bag, Close, Scooter, Search, Store } from "./icons";

type Mode = "delivery" | "pickup" | "dinein";

export default function WhereDialog() {
  const { optionsOpen, setOptionsOpen, order, setOrder } = useStore();
  const [mode, setMode] = useState<Mode>("delivery");
  const [address, setAddress] = useState("");
  const [branch, setBranch] = useState<number | null>(null);

  useEffect(() => {
    if (!optionsOpen) return;
    if (order?.method === "pickup") {
      setMode(localStorage.getItem("buffalo-dinein") === "1" ? "dinein" : "pickup");
      setBranch(order.branchId ?? null);
    } else {
      setMode("delivery");
      setAddress(order?.address ?? "");
    }
  }, [optionsOpen, order]);

  if (!optionsOpen) return null;
  const close = () => setOptionsOpen(false);

  const confirm = () => {
    if (mode === "delivery") {
      if (!address.trim()) return;
      setOrder({ method: "delivery", address: address.trim() });
      localStorage.setItem("buffalo-dinein", "0");
    } else {
      if (branch == null) return;
      setOrder({ method: "pickup", branchId: branch });
      localStorage.setItem("buffalo-dinein", mode === "dinein" ? "1" : "0");
    }
    close();
  };

  const tab = (m: Mode, icon: React.ReactNode, label: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      className={`flex h-[70px] flex-1 flex-col items-center justify-center gap-2 rounded-[10px] text-[13px] text-[#222] ${
        mode === m ? "border-2 border-black bg-white" : "bg-[#f0f0f0]"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="anim-fade absolute inset-0 bg-black/40" onClick={close} />
      <div role="dialog" aria-label="اختر مكان الطلب" className="anim-fade relative w-full max-w-[617px] rounded-2xl bg-[#fafafa] px-6 pt-6 pb-7">
        <button type="button" aria-label="إلغاء" onClick={close} className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#ececec] text-[#333]">
          <Close />
        </button>
        <div className="mx-auto flex h-[92px] w-[108px] items-center justify-center rounded-[6px] bg-[#111] text-center text-[20px] leading-[26px] font-bold text-white">
          أين
          <br />
          سنأكل؟
        </div>
        <p className="mx-auto mt-5 max-w-[530px] text-center text-[18px] leading-[30px] text-[#111]">
          أخبرنا بموقعك لعرض أفضل الأصناف المتاحة في منطقتك والقائمة كاملة.
        </p>
        <div className="mt-4 flex gap-2">
          {tab("delivery", <Scooter size={20} />, "توصيل")}
          {tab("pickup", <Bag size={20} />, "استلام")}
          {tab("dinein", <Store size={20} />, "تناول بالمطعم")}
        </div>

        {mode === "delivery" ? (
          <>
            <p className="mt-6 text-[15px] font-semibold text-[#111]">أدخل عنوانك</p>
            <label className="mt-3 flex h-[46px] items-center gap-3 rounded-lg border-2 border-[#2a6fdb] bg-white px-4">
              <Search size={20} className="text-[#444]" />
              <input
                autoFocus
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && confirm()}
                placeholder="ابحث باسم شارع، منطقة، أو علامة مميزة"
                className="h-full flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#777]"
              />
            </label>
            {address.trim() && (
              <button type="button" onClick={confirm} className="mt-4 h-12 w-full rounded-lg bg-[#ff6200] text-[16px] font-bold text-white">
                تأكيد العنوان
              </button>
            )}
          </>
        ) : (
          <>
            <p className="mt-6 text-[15px] font-semibold text-[#111]">اختر الفرع</p>
            <div className="mt-3 max-h-[230px] space-y-2 overflow-y-auto">
              {branches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBranch(b.id)}
                  className={`flex h-12 w-full items-center justify-between rounded-lg border bg-white px-4 text-[14px] ${branch === b.id ? "border-[#ff6200] bg-[#fff5ef]" : "border-[#e2e2e2]"}`}
                >
                  {b.name}
                  <span className={`h-4 w-4 rounded-full border-2 ${branch === b.id ? "border-[#ff6200] bg-[#ff6200] shadow-[inset_0_0_0_2px_#fff]" : "border-[#bbb]"}`} />
                </button>
              ))}
            </div>
            <button type="button" disabled={branch == null} onClick={confirm} className="mt-4 h-12 w-full rounded-lg bg-[#ff6200] text-[16px] font-bold text-white disabled:opacity-40">
              تأكيد الفرع
            </button>
          </>
        )}
        <button type="button" onClick={close} className="mx-auto mt-6 block text-[16px] text-[#111] underline underline-offset-4">
          تخطي الآن
        </button>
      </div>
    </div>
  );
}
