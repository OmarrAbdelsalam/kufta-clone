"use client";

import { useState } from "react";
import { products } from "@/data/menu";
import { useStore } from "@/lib/store";
import { Overlay } from "./CartDrawer";
import { ProductCard } from "./ui";
import { IconArrowRight, IconSearch } from "./icons";

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState("");
  if (!searchOpen) return null;
  const close = () => setSearchOpen(false);
  const term = q.trim().toLowerCase();
  const results = term ? products.filter((p) => p.name.includes(q.trim()) || p.nameEn.toLowerCase().includes(term)) : [];
  return (
    <Overlay onClose={close}>
      <header className="flex h-[64px] shrink-0 items-center gap-3 border-b border-line px-4">
        <button type="button" aria-label="رجوع" onClick={close} className="text-ink">
          <IconArrowRight size={22} />
        </button>
        <div className="flex h-[44px] flex-1 items-center gap-2 rounded-xl bg-page px-3">
          <IconSearch size={20} className="text-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن منتج"
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint"
          />
        </div>
      </header>
      <div className="flex-1 overflow-y-auto bg-page p-3" onClick={(e) => (e.target as HTMLElement).closest("[role=button]") && close()}>
        {term && results.length === 0 && <p className="pt-16 text-center text-[15px] text-muted">لا توجد نتائج</p>}
        <div className="grid grid-cols-2 gap-3">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </Overlay>
  );
}
