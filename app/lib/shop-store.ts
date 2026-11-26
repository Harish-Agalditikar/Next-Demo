import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useMounted, type CartItem } from "./cart-store";

export type AddressInput = {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  pincode: string;
};

export type Address = AddressInput & { id: string };

export type Order = {
  id: string;
  placedAt: string;
  paymentMethod: string;
  address: Address;
  items: CartItem[];
  total: number;
};

type ShopState = {
  user: string | null;
  addresses: Address[];
  login: (username: string) => void;
  logout: () => void;
  addAddress: (values: AddressInput) => Address;
};

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      user: null,
      addresses: [],

      login: (username) => set({ user: username }),
      logout: () => set({ user: null }),

      addAddress: (values) => {
        const address = { id: crypto.randomUUID(), ...values };
        set((state) => ({ addresses: [...state.addresses, address] }));
        return address;
      },
    }),
    { name: "shopnest-data" }
  )
);

export function useUser() {
  const user = useShopStore((state) => state.user);
  return useMounted() ? user : null;
}

export function useAddresses() {
  const addresses = useShopStore((state) => state.addresses);
  return useMounted() ? addresses : [];
}
