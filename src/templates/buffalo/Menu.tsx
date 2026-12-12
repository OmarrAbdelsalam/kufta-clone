"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { basePath } from "@/lib/asset";
import { byCat, categories, getItem, type BBItem } from "./data";
import Hero, { Pill } from "./Hero";
import { BImg } from "./Shell";
import { Plus } from "./icons";
import ProductDialog from "./ProductDialog";

function Card({ item, onOpen }: { item: BBItem; onOpen: (slug: string) => void }) {
  const href = `${basePath}/buffalo/menu/${item.slug}/`;
  const open = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpen(item.slug);
  };
  return (
    <div className="flex flex-col rounded-xl border border-[#2b2b2b] bg-[#fafafa] p-[13px] sm:p-[24px]">
      <a href={href} onClick={open} className="block">
        <BImg src={item.image} alt={item.name} className="aspect-[534/396] w-full" />
        <p className="mt-3 line-clamp-1 text-[15px] font-bold sm:mt-[13px] sm:text-[20px]">{item.name}</p>
        <p className="mt-3 h-[56px] overflow-hidden text-[13px] leading-[28px] text-[#222] sm:h-[64px] sm:text-[16px] sm:leading-[32px]">{item.desc}</p>
      </a>
      <div className="border-t-2 border-dashed border-[#e6e6e6]" />
      <div className="mt-auto flex items-center justify-between pt-[18px]">
        <span className="text-[14px] sm:text-[18px]">{item.price} ج.م</span>
        <a
          href={href}
          onClick={open}
          aria-label={`عرض ${item.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff6200] text-white shadow-[0_3px_8px_rgba(255,98,0,0.4)] sm:h-11 sm:w-11"
        >
          <Plus size={18} />
        </a>
      </div>
    </div>
  );
}

export default function BuffaloMenu({ initialSlug }: { initialSlug?: string }) {
  const [open, setOpen] = useState<string | undefined>(initialSlug);
  const [active, setActive] = useState(categories[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const lock = useRef(false);

  const openItem = useCallback((slug: string) => {
    setOpen(slug);
    window.history.pushState(null, "", `${basePath}/buffalo/menu/${slug}/`);
  }, []);
  const close = useCallback(() => {
    setOpen(undefined);
    window.history.pushState(null, "", `${basePath}/buffalo/menu/`);
  }, []);

  useEffect(() => {
    const onPop = () => {
      const m = window.location.pathname.match(/\/buffalo\/menu\/([^/]+)\/?$/);
      setOpen(m ? m[1] : undefined);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // jump to #category coming from the home tiles
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && document.getElementById(id)) setTimeout(() => scrollTo(id, false), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (lock.current) return;
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-160px 0px -60% 0px" },
    );
    categories.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const box = tabsRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!box || !el || box.scrollWidth <= box.clientWidth) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    box.scrollBy({ left: r.left + r.width / 2 - (b.left + b.width / 2), behavior: "smooth" });
  }, [active]);

  function scrollTo(id: string, smooth = true) {
    const el = document.getElementById(id);
    if (!el) return;
    lock.current = true;
    setActive(id);
    const header = window.innerWidth >= 1024 ? 86 : 82;
    const y = el.getBoundingClientRect().top + window.scrollY - header - 80;
    window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    setTimeout(() => (lock.current = false), 800);
  }

  const item = open ? getItem(open) : undefined;

  return (
    <>
      <Hero />
      <section className="mx-auto mt-10 max-w-[1016px] px-[14px] lg:px-0">
        <div className="text-center">
          <Pill className="h-[62px] px-[17px] text-[18px]">قائمتنا</Pill>
        </div>
        <div className="sticky top-[82px] z-20 -mx-[14px] mt-8 bg-[#f8f8f8] px-[14px] py-2 lg:top-[86px] lg:mx-0 lg:px-0">
          <div ref={tabsRef} className="no-scrollbar flex gap-1 overflow-x-auto rounded-[10px] bg-[#ececec] p-1">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                data-tab={c.id}
                onClick={() => scrollTo(c.id)}
                className={`h-10 shrink-0 rounded-lg px-[14px] text-[13px] whitespace-nowrap transition lg:flex-1 lg:text-[14px] ${
                  active === c.id ? "bg-white font-semibold text-[#111] shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "text-[#333]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
        {categories.map((c) => (
          <div key={c.id} id={c.id} className="scroll-mt-40 pt-6">
            <div className="text-center">
              <span className="inline-flex h-[64px] items-center rounded-lg bg-[#111] px-4 text-[22px] font-bold text-white lg:text-[26px]">{c.name}</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-[18px] lg:grid-cols-3 lg:gap-6">
              {byCat(c.id).map((it) => (
                <Card key={it.id} item={it} onOpen={openItem} />
              ))}
            </div>
          </div>
        ))}
      </section>
      {item && <ProductDialog item={item} onClose={close} />}
    </>
  );
}
