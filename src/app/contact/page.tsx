"use client";

import { useState } from "react";
import { allBranches, contactBranchIds, store } from "@/data/menu";
import { Img } from "@/components/Shell";
import { PageHeader } from "@/components/ui";
import { ReviewsBlock } from "@/components/ProductView";
import { IconChat, IconChevronLeft, IconInstagram, IconPin, IconSearch } from "@/components/icons";

export default function ContactPage() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const branches = contactBranchIds.map((id) => allBranches.find((b) => b.id === id)!).filter((b) => b.name.includes(q.trim()));
  return (
    <div className="min-h-dvh bg-page md:min-h-full">
      <PageHeader title="معلومات المتجر" search={false} />
      <div className="flex flex-col gap-5 px-3 pt-4 pb-14">
        <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-8">
          <Img src={store.logo} alt="Kufta" className="h-[60px] w-[60px] rounded-xl" />
          <div>
            <p className="text-[14px] text-muted">معلومات المتجر</p>
            <h1 className="text-[24px] leading-9 font-bold text-ink">{store.name}</h1>
            <p className="text-[13px] text-muted">{store.tagline}</p>
          </div>
        </div>

        <section>
          <h2 className="mb-3 text-[17px] font-bold text-ink">فروعنا</h2>
          <div className="mb-3 flex h-[48px] items-center gap-3 rounded-xl border border-line bg-white px-4">
            <IconSearch size={20} className="text-ink" />
            <input
              type="search"
              aria-label="البحث عن فرع"
              placeholder="البحث عن فرع"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted"
            />
          </div>
          <div className="flex flex-col gap-2.5">
            {branches.map((b) => (
              <div key={b.id} className="rounded-xl border border-line bg-white">
                <button type="button" onClick={() => setOpen(open === b.id ? null : b.id)} className="flex w-full items-center gap-3 px-4 py-4 text-right">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft text-ink">
                    <IconPin size={20} />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <strong className="text-[15px] font-bold text-ink">{b.name}</strong>
                    <span className="text-[14px] text-muted">الموقع وساعات العمل</span>
                  </span>
                  <IconChevronLeft size={18} className={`text-ink transition ${open === b.id ? "-rotate-90" : ""}`} />
                </button>
                {open === b.id && (
                  <div className="border-t border-line px-4 py-3 text-[14px]">
                    <span className="inline-block rounded-md bg-[#dcfce7] px-2 py-0.5 text-[13px] font-bold text-[#15803d]">مفتوح حتى ٢:٣٠ ص</span>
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
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-[17px] font-bold text-ink">تواصل معنا</h2>
          <a href={store.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-4">
            <span className="ig-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white">
              <IconInstagram size={20} />
            </span>
            <span className="flex-1 text-[15px] font-bold text-ink">Instagram</span>
            <IconChevronLeft size={18} />
          </a>
        </section>

        <section className="rounded-2xl border border-line bg-white p-4">
          <p className="text-[16px] font-bold text-ink">رأيك يهمنا</p>
          <button type="button" className="mt-3 flex h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-brand text-[15px] font-bold text-brand">
            <IconChat size={18} />
            ملاحظات أو تقييم
          </button>
        </section>

        <ReviewsBlock />
      </div>
    </div>
  );
}
