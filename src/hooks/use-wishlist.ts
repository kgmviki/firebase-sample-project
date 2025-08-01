"use client";

import { create } from "zustand";
import { Product } from "@/types";
import { toast } from "./use-toast";

type WishlistState = {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

export const useWishlist = create<WishlistState>((set, get) => ({
  items: [],
  addItem: (product) => {
    const { items } = get();
    if (items.find((item) => item.id === product.id)) {
      // Item is already in wishlist, so remove it
      get().removeItem(product.id);
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      });
    } else {
      // Add item to wishlist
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
  },
  isWishlisted: (productId) => {
    return get().items.some((item) => item.id === productId);
  },
}));
