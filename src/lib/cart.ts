import { useEffect, useState, useCallback } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

const KEY = "devine-cart";

const read = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
};

const write = (items: CartItem[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("devine-cart-change"));
};

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(read());
    const sync = () => setItems(read());
    window.addEventListener("devine-cart-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("devine-cart-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const add = useCallback((item: Omit<CartItem, "qty">) => {
    const cur = read();
    const i = cur.findIndex((c) => c.id === item.id);
    if (i >= 0) cur[i].qty += 1; else cur.push({ ...item, qty: 1 });
    write(cur);
  }, []);

  const remove = useCallback((id: string) => {
    write(read().filter((c) => c.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    const cur = read().map((c) => (c.id === id ? { ...c, qty: Math.max(1, qty) } : c));
    write(cur);
  }, []);

  const clear = useCallback(() => write([]), []);

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return { items, add, remove, setQty, clear, total, count };
}