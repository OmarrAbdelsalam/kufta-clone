"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { StoreProvider, useStore, type StoreConfig } from "@/lib/store";
import { asset } from "@/lib/asset";
import { branches, getItemById, menuLinks } from "./data";
import CartDrawer from "./CartDrawer";
import OrderDialog from "./OrderDialog";

const config: StoreConfig = {
  storageKey: "papajohns",
  basePrice: (id) => {
    const it = getItemById(id);
    return it?.rows?.[0].price ?? it?.tabs?.[0].groups[0].rows[0].price ?? 0;
  },
  branchName: (id) => branches.find((b) => b.id === id)?.name,
};

export function PImg({ src, alt = "", className, eager }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(src)} alt={alt} className={className} loading={eager ? "eager" : "lazy"} draggable={false} />;
}

export const container = "mx-auto w-full md:w-[750px] lg:w-[84.4%] lg:max-w-[1158px]";

function TopLinks() {
  return (
    <div className={`${container} flex h-[55px] items-center justify-end gap-[14px] px-[14px] md:h-[58px] md:px-[11px]`}>
      <a href="tel:19277" aria-label="19277" className="shrink-0">
        <PImg src="/papajohns/phone.png" alt="19277" eager className="h-[30px] w-[115px] md:h-[32px] md:w-[115px]" />
      </a>
      <span className="pj-sans text-[11px] text-[#d51230] md:text-[14px] md:font-bold">وظائف</span>
      <span className="pj-sans text-[11px] text-[#d51230] md:text-[14px] md:font-bold">اتصل بنا</span>
      <span className="pr-[6px] text-[15px] font-bold text-[#11a37f] md:text-[17px]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }} dir="ltr">
        English
      </span>
    </div>
  );
}

const navItems = [
  { title: "الصفحة الرئيسية", href: "/papajohns/" },
  { title: "القائمة", href: "/papajohns/pizzas/", menu: true },
  { title: "الجودة", href: "/papajohns/" },
  { title: "الفروع", href: "/papajohns/" },
  { title: "خدمة العملاء", href: "/papajohns/" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const path = usePathname();
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);
  return (
    <>
      {/* mobile: big centered logo, then the red bar with the toggle */}
      <div className="flex h-[165px] items-center justify-center md:hidden">
        <Link href="/papajohns/" aria-label="بابا جونز">
          <PImg src="/papajohns/logo-red.png" alt="باباجونز" eager className="h-[37px] w-[150px]" />
        </Link>
      </div>
      <nav className={`${container} relative z-30 bg-[#a8121a] md:h-[68px]`}>
        <div className="flex h-[46px] items-center px-[14px] md:hidden">
          <button type="button" aria-label="القائمة" onClick={() => setOpen((v) => !v)} className="flex h-[30px] w-[30px] flex-col justify-between py-[3px]">
            <span className="h-[5px] w-full bg-white" />
            <span className="h-[5px] w-full bg-white" />
            <span className="h-[5px] w-full bg-white" />
          </button>
        </div>
        <div className="hidden h-full items-center justify-between md:flex">
          <Link href="/papajohns/" aria-label="بابا جونز" className="pr-[6px]">
            <PImg src="/papajohns/logo-white.png" alt="باباجونز" eager className="h-[37px] w-[145px]" />
          </Link>
          <ul className="flex h-full items-stretch pl-[4px]">
            {navItems.map((n) =>
              n.menu ? (
                <li key={n.title} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                  <button type="button" onClick={() => setDrop((v) => !v)} className={`pj-sans flex h-full items-center px-[9px] text-[14px] text-white ${drop ? "bg-[#8d0e15]" : ""}`}>
                    {n.title}
                  </button>
                  {drop && (
                    <ul className="absolute top-[103px] right-[-87px] w-[144px] rounded-b-xl bg-[#a8121a] py-1 shadow-lg">
                      {menuLinks.map((m) => (
                        <li key={m.title}>
                          <Link href={m.href} className="pj-sans block py-[10px] text-center text-[14px] text-white hover:bg-[#8d0e15]">
                            {m.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={n.title}>
                  <Link href={n.href} className="pj-sans flex h-full items-center px-[9px] text-[14px] text-white hover:bg-[#8d0e15]">
                    {n.title}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
        {open && (
          <ul className="border-t border-[#c2242c] pb-2 md:hidden">
            {navItems.map((n) =>
              n.menu ? (
                <li key={n.title}>
                  <button type="button" onClick={() => setDrop((v) => !v)} className="pj-sans block w-full px-[15px] py-[10px] text-right text-[14px] text-white">
                    {n.title} ▾
                  </button>
                  {drop && (
                    <ul className="bg-[#8d0e15]">
                      {menuLinks.map((m) => (
                        <li key={m.title}>
                          <Link href={m.href} className="pj-sans block px-[30px] py-[9px] text-[14px] text-white">
                            {m.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={n.title}>
                  <Link href={n.href} className="pj-sans block px-[15px] py-[10px] text-[14px] text-white">
                    {n.title}
                  </Link>
                </li>
              ),
            )}
          </ul>
        )}
      </nav>
    </>
  );
}

function Footer() {
  const row1 = [
    ["العروض", "/papajohns/"],
    ["البيتزا", "/papajohns/pizzas/"],
    ["المقبلات", "/papajohns/appetizers/"],
    ["الحلويات و المشروبات", "/papajohns/desserts/"],
  ];
  const row2 = ["الصفحة الرئيسية", "الجودة", "الفروع", "وظائف", "خدمة العملاء", "اتصل بنا", "سياسة الخصوصية"];
  return (
    <footer className={`${container} mt-[38px] bg-[#a8121a] px-4 pt-[4px] pb-[18px] text-center text-white`}>
      <div className="pj-sans flex flex-wrap justify-center gap-x-[14px] text-[13px] leading-[22px]">
        {row1.map(([t, h]) => (
          <Link key={t} href={h}>
            {t}
          </Link>
        ))}
      </div>
      <div className="pj-sans flex flex-wrap justify-center gap-x-[14px] text-[13px] leading-[22px]">
        {row2.map((t) => (
          <Link key={t} href={t === "الصفحة الرئيسية" ? "/papajohns/" : "/papajohns/"}>
            {t}
          </Link>
        ))}
      </div>
      <div className="mt-[6px] flex justify-center gap-[6px]" dir="ltr">
        <span aria-label="Instagram" className="flex h-[35px] w-[35px] items-center justify-center rounded-md bg-[#6f0b10]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="#fff" /></svg>
        </span>
        <span aria-label="Facebook" className="flex h-[35px] w-[35px] items-center justify-center rounded-md bg-[#6f0b10]">
          <svg width="20" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M14 8V6c0-.9.6-1.2 1.1-1.2H18V1h-4C9.9 1 9 3.9 9 5.8V8H6v4h3v11h5V12h3.6l.4-4H14Z" /></svg>
        </span>
      </div>
      <p className="mt-[10px] text-[14px]" style={{ fontFamily: "'Times New Roman', serif" }}>© 2026 بابا جونز مصر</p>
    </footer>
  );
}

function CartButton() {
  const { count, setCartOpen, hydrated } = useStore();
  return (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      aria-label="سلة الطلبات"
      className="fixed bottom-5 left-5 z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#00783e] text-white shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7H6" /></svg>
      {hydrated && count > 0 && (
        <span className="absolute -top-1 -right-1 flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#c8102e] px-1 text-[12px] font-bold">{count}</span>
      )}
    </button>
  );
}

export default function PapaShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider config={config}>
      <div className="pj min-h-dvh bg-white pb-[20px] text-black">
        <TopLinks />
        <Nav />
        <main>{children}</main>
        <Footer />
        <CartButton />
        <CartDrawer />
        <OrderDialog />
      </div>
    </StoreProvider>
  );
}
