"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../data/products";

export type CartItem = Pick<
  Product,
  "id" | "name" | "slug" | "code" | "price" | "image"
> & {
  cartId: string;
  quantity: number;
  selectedOption?: string;
};

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  addItem: (
    product: Product,
    option?: { id: string; name: string; price: number },
  ) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  removeItem: (cartId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const cartStorageKey = "teacher-eva-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedCart = window.localStorage.getItem(cartStorageKey);
        const parsedItems: unknown = savedCart ? JSON.parse(savedCart) : [];
        if (Array.isArray(parsedItems)) {
          setItems(parsedItems.filter((item) => item && typeof item === "object").map((item) => ({
            ...item,
            cartId: item.cartId ?? item.id,
          })));
        }
      } catch {
        // The cart still works when browser storage is unavailable or invalid.
      }
      setStorageLoaded(true);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    // Do not overwrite the saved cart with the empty hydration state.
    if (!storageLoaded) return;
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(items));
    } catch {
      // Storage may be disabled or full; keep the current cart in memory.
    }
  }, [items, storageLoaded]);

  const addItem = useCallback(
    (product: Product, option?: { id: string; name: string; price: number }) => {
      const cartId = option ? `${product.id}-${option.id}` : product.id;
      const selectedOption = option?.name;
      const price = option?.price ?? product.price;

      setItems((currentItems) => {
        const existingItem = currentItems.find((item) => item.cartId === cartId);

        if (existingItem) {
          return currentItems.map((item) =>
            item.cartId === cartId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }

        return [
          ...currentItems,
          {
            id: product.id,
            cartId,
            name: product.name,
            slug: product.slug,
            code: product.code,
            price,
            image: product.image,
            selectedOption,
            quantity: 1,
          },
        ];
      });
      setIsCartOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback((cartId: string, quantity: number) => {
    const nextQuantity = Math.max(0, Math.min(99, quantity));

    setItems((currentItems) =>
      nextQuantity === 0
        ? currentItems.filter((item) => item.cartId !== cartId)
        : currentItems.map((item) =>
            item.cartId === cartId ? { ...item, quantity: nextQuantity } : item,
          ),
    );
  }, []);

  const removeItem = useCallback((cartId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.cartId !== cartId),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo(
    () => ({
      items,
      totalItems: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
      isCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
    }),
    [addItem, clearCart, isCartOpen, items, removeItem, updateQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
