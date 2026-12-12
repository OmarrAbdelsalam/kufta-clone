"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { allBranches, getById, store } from "@/data/menu";

export type CartLine = {
  key: string;
  productId: string;
  qty: number;
  choices?: string[];
  extra?: number;
  note?: string;
};

export type OrderOption = { method: "delivery" | "pickup"; branchId?: number; address?: string } | null;

export type SortKey = "price-asc" | "price-desc" | "name-asc" | "name-desc" | "date-new" | "date-old" | null;

type Ctx = {
  cart: CartLine[];
  count: number;
  subtotal: number;
  addItem: (productId: string, qty?: number, opts?: { choices?: string[]; extra?: number; note?: string }) => void;
  setQty: (key: string, qty: number) => void;
  qtyOf: (productId: string) => number;
  keyOf: (productId: string) => string | undefined;
  order: OrderOption;
  setOrder: (o: OrderOption) => void;
  orderLabel: string | null;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  optionsOpen: boolean;
  setOptionsOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  filterOpen: boolean;
  setFilterOpen: (v: boolean) => void;
  sort: SortKey;
  setSort: (s: SortKey) => void;
  promoApplied: boolean;
  setPromoApplied: (v: boolean) => void;
  hydrated: boolean;
};

const StoreCtx = createContext<Ctx | null>(null);

const priceOf = (l: CartLine) => ((getById(l.productId)?.price ?? 0) + (l.extra ?? 0)) * l.qty;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [order, setOrderState] = useState<OrderOption>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>(null);
  const [promoApplied, setPromoApplied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem("kufta-cart");
      const o = localStorage.getItem("kufta-order");
      if (c) setCart(JSON.parse(c));
      if (o) setOrderState(JSON.parse(o));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("kufta-cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem("kufta-order", JSON.stringify(order));
  }, [order, hydrated]);

  const addItem: Ctx["addItem"] = useCallback((productId, qty = 1, opts) => {
    setCart((prev) => {
      const key = opts?.choices?.length ? `${productId}#${opts.choices.join("|")}` : productId;
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty, note: opts?.note ?? l.note } : l));
      return [...prev, { key, productId, qty, ...opts }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))));
  }, []);

  const qtyOf = useCallback(
    (productId: string) => cart.filter((l) => l.productId === productId).reduce((a, l) => a + l.qty, 0),
    [cart],
  );
  const keyOf = useCallback((productId: string) => cart.find((l) => l.productId === productId)?.key, [cart]);

  const count = cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = cart.reduce((a, l) => a + priceOf(l), 0);

  const orderLabel = useMemo(() => {
    if (!order) return null;
    if (order.method === "pickup") {
      const b = allBranches.find((x) => x.id === order.branchId);
      return `استلام · ${b?.name ?? ""}`;
    }
    return `توصيل · ${order.address ?? "موقعك"}`;
  }, [order]);

  const value: Ctx = {
    cart,
    count,
    subtotal,
    addItem,
    setQty,
    qtyOf,
    keyOf,
    order,
    setOrder: setOrderState,
    orderLabel,
    cartOpen,
    setCartOpen,
    optionsOpen,
    setOptionsOpen,
    searchOpen,
    setSearchOpen,
    filterOpen,
    setFilterOpen,
    sort,
    setSort,
    promoApplied,
    setPromoApplied,
    hydrated,
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside provider");
  return c;
}

export const serviceFee = store.serviceFee;
export const linePrice = priceOf;
