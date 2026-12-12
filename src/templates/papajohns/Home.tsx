"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { slides } from "./data";
import { container, PImg } from "./Shell";

function Slider() {
  const [i, setI] = useState(0);
  const n = slides.length;
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % n), 5000);
    return () => clearTimeout(t);
  }, [i, n]);
  return (
    <div className="relative aspect-[1200/440] w-full overflow-hidden bg-[#0d6b3a]">
      {slides.map((s, k) => (
        <Link key={s.image} href={s.href} className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <PImg src={s.image} alt="" eager={k === 0} className="h-full w-full object-cover" />
        </Link>
      ))}
      {/* the arrows are part of the artwork; these are their click targets */}
      <button type="button" aria-label="السابق" onClick={() => setI((i - 1 + n) % n)} className="absolute top-1/2 left-[2.7%] h-[11%] w-[4.2%] -translate-y-1/2" />
      <button type="button" aria-label="التالي" onClick={() => setI((i + 1) % n)} className="absolute top-1/2 right-[2.7%] h-[11%] w-[4.2%] -translate-y-1/2" />
    </div>
  );
}

const tiles = [
  { image: "/papajohns/home/careers.jpg", label: "عرض الوظائف", href: "/papajohns/" },
  { image: "/papajohns/home/quality.jpg", label: "عرض الجودة", href: "/papajohns/" },
  { image: "/papajohns/home/branches.jpg", label: "عرض الفروع", href: "/papajohns/" },
  { image: "/papajohns/home/menu.jpg", label: "عرض قائمة الطعام", href: "/papajohns/pizzas/" },
];

export default function PapaHome() {
  return (
    <div className={`${container} mt-[18px]`}>
      <Slider />
      <div className="mt-[9px] grid grid-cols-1 gap-[4px] px-0 sm:grid-cols-2 lg:grid-cols-4" dir="ltr">
        {tiles.map((t) => (
          <div key={t.label} className="border border-[#14946b] bg-white" dir="rtl">
            <Link href={t.href}>
              <PImg src={t.image} alt="" className="aspect-[295/213] w-full object-cover" />
            </Link>
            <div className="flex h-[43px] items-center justify-center">
              <Link href={t.href} className="pj-sans rounded-[2px] bg-[#05976a] px-[9px] py-[8px] text-[11px] font-bold text-white">
                {t.label}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
