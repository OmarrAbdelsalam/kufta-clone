"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = {
  key: string;
  productId: string;
  qty: number;
  choices?: string[];
  extra?: number;
  /** Fixed unit price for lines built from options (sizes, crusts, extras). */
  unit?: number;
  /** Human-readable option labels shown under the line in the cart. */
  options?: string[];
  note?: string;
};

/** What each template plugs into the shared cart/order logic. */
export type StoreConfig = {
  storageKey: string;
  basePrice: (productId: string) => number;
  branchName?: (branchId: number) => string | undefined;
};

export type OrderOption = { method: "delivery" | "pickup"; branchId?: number; address?: string } | null;

export type SortKey = "price-asc" | "price-desc" | "name-asc" | "name-desc" | "date-new" | "date-old" | null;

type Ctx = {
  cart: CartLine[];
  count: number;
  subtotal: number;
  addItem: (
    productId: string,
    qty?: number,
    opts?: { choices?: string[]; extra?: number; unit?: number; options?: string[]; note?: string },
  ) => void;
  linePrice: (l: CartLine) => number;
  clearCart: () => void;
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

export function StoreProvider({ config, children }: { config: StoreConfig; children: React.ReactNode }) {
  const { storageKey, basePrice, branchName } = config;
  const priceOf = useCallback(
    (l: CartLine) => (l.unit ?? basePrice(l.productId) + (l.extra ?? 0)) * l.qty,
    [basePrice],
  );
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
      const c = localStorage.getItem(`${storageKey}-cart`);
      const o = localStorage.getItem(`${storageKey}-order`);
      if (c) setCart(JSON.parse(c));
      if (o) setOrderState(JSON.parse(o));
    } catch {}
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(`${storageKey}-cart`, JSON.stringify(cart));
  }, [cart, hydrated, storageKey]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(`${storageKey}-order`, JSON.stringify(order));
  }, [order, hydrated, storageKey]);

  const addItem: Ctx["addItem"] = useCallback((productId, qty = 1, opts) => {
    setCart((prev) => {
      const parts = [...(opts?.choices ?? []), ...(opts?.options ?? [])];
      const key = parts.length ? `${productId}#${parts.join("|")}` : productId;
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
      const name = order.branchId != null ? branchName?.(order.branchId) : undefined;
      return `استلام · ${name ?? ""}`;
    }
    return `توصيل · ${order.address ?? "موقعك"}`;
  }, [order, branchName]);

  const clearCart = useCallback(() => setCart([]), []);

  const value: Ctx = {
    cart,
    count,
    subtotal,
    addItem,
    linePrice: priceOf,
    clearCart,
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
