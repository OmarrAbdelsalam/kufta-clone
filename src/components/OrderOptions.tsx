"use client";

import { useEffect, useState } from "react";
import { pickupBranches } from "@/data/menu";
import { useStore } from "@/lib/store";
import { DrawerHeader, Overlay } from "./CartDrawer";
import { IconArrowLeft, IconChevronDown, IconClock, IconLocate, IconPin, IconSearch, IconStore, IconTruck } from "./icons";

export default function OrderOptions() {
  const { optionsOpen, setOptionsOpen, order, setOrder } = useStore();
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [branchId, setBranchId] = useState<number | undefined>();
  const [address, setAddress] = useState("");
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (optionsOpen) {
      setMethod(order?.method ?? "delivery");
      setBranchId(order?.branchId);
      setAddress(order?.address ?? "");
    }
  }, [optionsOpen, order]);

  if (!optionsOpen) return null;
  const close = () => setOptionsOpen(false);
  const canConfirm = method === "pickup" ? !!branchId : address.trim().length > 2;
  const list = pickupBranches.filter((b) => b.name.includes(query.trim()));

  return (
    <Overlay onClose={close}>
      <DrawerHeader title="خيارات الطلب" onClose={close} />
      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              ["delivery", "توصيل", <IconTruck key="t" size={22} />],
              ["pickup", "استلام", <IconStore key="s" size={22} />],
            ] as const
          ).map(([k, label, icon]) => (
            <button
              key={k}
              type="button"
              aria-pressed={method === k}
              onClick={() => setMethod(k)}
              className={`flex h-[64px] items-center justify-center gap-2 rounded-xl border-2 text-[16px] font-bold ${
                method === k ? "border-brand bg-brand/5 text-brand" : "border-line text-ink"
              }`}
            >
              {icon}
              <strong>{label}</strong>
            </button>
          ))}
        </div>

        {method === "delivery" ? (
          <section className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-ink">
              <IconPin size={20} className="text-brand" />
              <h3 className="text-[16px] font-bold">موقع التوصيل</h3>
            </div>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="ابحث عن شارع أو منطقة أو معلم"
              className="h-[48px] w-full rounded-xl border border-line px-3 text-[14px] outline-none placeholder:text-faint focus:border-brand"
            />
            <div className="relative mt-3 h-[340px] overflow-hidden rounded-xl border border-line">
              <iframe
                title="map"
                className="h-full w-full"
                src="https://www.openstreetmap.org/export/embed.html?bbox=31.17%2C29.98%2C31.33%2C30.10&layer=mapnik"
              />
              <span className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full text-brand">
                <IconPin size={36} />
              </span>
              <button
                type="button"
                onClick={() => setAddress("موقعي الحالي")}
                className="absolute right-3 bottom-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[14px] font-bold text-ink shadow"
              >
                <IconLocate size={18} className="text-brand" />
                استخدم موقعي
              </button>
            </div>
            <p role="status" className="mt-3 text-[13px] text-muted">
              حدد موقعك داخل نطاق التوصيل
            </p>
          </section>
        ) : (
          <section className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-ink">
              <IconStore size={20} className="text-brand" />
              <h3 className="flex-1 text-[16px] font-bold">اختر فرع الاستلام</h3>
              <button type="button" aria-label="البحث عن فرع" onClick={() => setSearching(!searching)} className="text-ink">
                <IconSearch size={22} />
              </button>
            </div>
            {searching && (
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="البحث عن فرع"
                className="mb-3 h-[46px] w-full rounded-xl border border-line px-3 text-[14px] outline-none focus:border-brand"
              />
            )}
            <button type="button" className="mb-3 flex items-center gap-2 text-[14px] font-bold text-brand">
              <IconLocate size={18} />
              إظهار الأقرب إليّ
            </button>
            <div role="region" aria-label="فروع الاستلام" className="flex flex-col gap-2.5">
              {list.map((b) => {
                const active = b.id === branchId;
                return (
                  <div key={b.id} className={`rounded-xl border ${active ? "border-brand" : "border-line"}`}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBranchId(b.id)}
                      className="flex h-[52px] w-full items-center justify-between px-4 text-right"
                    >
                      <strong className="text-[15px] font-bold text-ink">{b.name}</strong>
                      <IconChevronDown size={18} className={`text-muted transition ${active ? "rotate-180" : ""}`} />
                    </button>
                    {active && (
                      <div className="border-t border-line px-4 py-3 text-[14px]">
                        <span role="status" className="inline-block rounded-md bg-[#dcfce7] px-2 py-0.5 text-[13px] font-bold text-[#15803d]">
                          مفتوح حتى ٢:٣٠ ص
                        </span>
                        {b.address && <p className="mt-2 text-muted">{b.address}</p>}
                        <div className="mt-3 flex gap-4 font-bold text-brand">
                          <a href="tel:+2015544">اتصل بالفرع</a>
                          {b.lat && (
                            <a href={`https://maps.google.com/maps?q=${b.lat},${b.lng}`} target="_blank" rel="noreferrer">
                              الاتجاهات
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {branchId && (
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-soft px-4 py-3">
                <IconClock size={20} className="text-brand" />
                <div className="flex flex-col">
                  <span className="text-[13px] text-muted">وقت الاستلام</span>
                  <strong className="text-[15px] font-bold text-ink">٣٠ دقيقه</strong>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
      <footer className="shrink-0 border-t border-line px-4 py-3">
        <button
          type="button"
          disabled={!canConfirm}
          onClick={() => {
            setOrder(method === "pickup" ? { method, branchId } : { method, address: address.trim() });
            close();
          }}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand text-[15px] font-bold text-ink disabled:bg-[#9e9e9e] disabled:text-white"
        >
          تأكيد الخيارات
          <IconArrowLeft size={18} />
        </button>
      </footer>
    </Overlay>
  );
}
