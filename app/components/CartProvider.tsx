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
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const savedCart = window.localStorage.getItem(cartStorageKey);

    if (!savedCart) {
      return [];
    }

    try {
      const parsedItems = JSON.parse(savedCart) as CartItem[];

      if (Array.isArray(parsedItems)) {
        return parsedItems.map((item) => ({
            ...item,
            cartId: item.cartId ?? item.id,
        }));
      }
    } catch {
      window.localStorage.removeItem(cartStorageKey);
    }

    return [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(items));
  }, [items]);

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
