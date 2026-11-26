import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSyncExternalStore } from "react";

export type CartItem = {
  id: number;
  title: string;
  category: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (product: Omit<CartItem, "quantity">) => void;
  decrease: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      add: (product) =>
        set((state) => {
          const found = state.items.find((item) => item.id === product.id);

          if (found) {
            return {
              items: state.items.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
              ),
            };
          }

          const newItem = {
            id: product.id,
            title: product.title,
            category: product.category,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1,
          };
          return { items: [...state.items, newItem] };
        }),

      decrease: (id) =>
        set((state) => ({
          items: state.items
            .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
            .filter((item) => item.quantity > 0),
        })),

      remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),

      clear: () => set({ items: [] }),
    }),
    { name: "shopnest-cart" }
  )
);

// localStorage is only in the browser, so we wait for the browser.
// If not, the server html and browser html are different (hydration error).
export function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function useCartItems() {
  const items = useCartStore((state) => state.items);
  const mounted = useMounted();

  return mounted ? items : [];
}
