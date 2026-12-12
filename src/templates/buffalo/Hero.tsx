"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "./data";
import { BImg } from "./Shell";

export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-lg border border-[#dcdcdc] bg-white font-bold text-[#111] ${className}`}>
      {children}
    </span>
  );
}

function Carousel() {
  const n = slides.length;
  const [i, setI] = useState(n); // index inside the tripled list
  const [anim, setAnim] = useState(true);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const go = useCallback((d: number) => {
    setAnim(true);
    setI((v) => v + d);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [go, i]);

  const onEnd = () => {
    if (i >= 2 * n || i < n) {
      setAnim(false);
      setI(((i % n) + n) % n + n);
    }
  };

  const list = [...slides, ...slides, ...slides];
  const active = ((i % n) + n) % n;

  return (
    <div className="[--gap:24px] [--sw:287px] sm:[--sw:560px] lg:[--gap:22px] lg:[--sw:768px]">
      <div
        className="overflow-hidden"
        dir="ltr"
        onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
        onPointerUp={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          drag.current = null;
        }}
      >
        <div
          onTransitionEnd={onEnd}
          className="flex gap-[var(--gap)]"
          style={{
            transform: `translateX(calc(50vw - var(--sw) / 2 - ${i} * (var(--sw) + var(--gap))))`,
            transition: anim ? "transform 0.5s ease" : "none",
          }}
        >
          {list.map((s, k) => (
            <Link
              key={k}
              href={s.href}
              draggable={false}
              className="block aspect-[768/439] w-[var(--sw)] shrink-0 overflow-hidden rounded-[10px] lg:rounded-2xl"
              onClick={(e) => drag.current?.moved && e.preventDefault()}
            >
              <BImg src={s.image} alt="offer" eager={k >= n && k < 2 * n} className="h-full w-full object-cover" />
            </Link>
          ))}
        </div>
      </div>
      <div className="mt-[26px] flex items-center justify-center gap-[7px]" dir="ltr">
        {slides.map((_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`slide ${k + 1}`}
            onClick={() => {
              setAnim(true);
              setI(n + k);
            }}
            className={`h-2 rounded-full transition-all ${active === k ? "w-[30px] bg-[#111]" : "w-2 bg-[#8a8a8a]"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="pt-10 lg:pt-10">
      <div className="text-center">
        <Pill className="h-[62px] px-[17px] text-[17px] lg:h-[60px] lg:text-[18px]">الطعم الأصلي</Pill>
        <h2 className="mt-5 mb-10 text-[34px] leading-tight font-extrabold lg:mt-3 lg:mb-8 lg:text-[64px]">نفسك في أكتر؟</h2>
      </div>
      <Carousel />
    </section>
  );
}
