
"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

export const CartContext = createContext(null);

const STORAGE_KEY = "pizzahub-cart";

function getItemKey(item) {
  const id = item?._id;

  if (typeof id !== "string" || !/^[a-fA-F0-9]{24}$/.test(id)) {
    return "";
  }

  return id;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item) =>
                item &&
                typeof item === "object" &&
                getItemKey(item) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            )
          );
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const addToCart = useCallback((item, quantity = 1) => {
    const cartKey = getItemKey(item);

    if (!cartKey || !Number.isInteger(quantity) || quantity <= 0) {
      return false;
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);

      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }

      return [...prev, { ...item, cartKey, quantity }];
    });

    return true;
  }, []);

  const updateQuantity = useCallback((cartKey, quantity) => {
    if (!Number.isInteger(quantity)) return;

    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.cartKey !== cartKey)
        : prev.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity } : i
          )
    );
  }, []);

  const removeFromCart = useCallback((cartKey) => {
    setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCartItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      ready,
      totalCartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      ready,
      totalCartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
