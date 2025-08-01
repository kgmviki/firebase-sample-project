"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types";
import { toast } from "./use-toast";

type WishlistState = {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        const { items } = get();
        const exists = items.some((item) => item.id === product.id);

        if (exists) {
            get().removeItem(product.id);
        } else {
          set({ items: [...items, product] });
          toast({
            title: "Added to wishlist",
            description: `${product.name} has been added to your wishlist.`,
          });
        }
      },
      removeItem: (productId) => {
        set({
          items: get().items.filter((item) => item.id !== productId),
        });
        toast({
          title: "Removed from wishlist",
          description: "The item has been removed from your wishlist.",
        });
      },
      isWishlisted: (productId) => {
          return get().items.some((item) => item.id === productId);
      },
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "wishlist-storage", // Key name in localStorage
    }
  )
);