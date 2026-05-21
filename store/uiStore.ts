import { create } from "zustand";
import { Product } from "@/types";

interface UIState {
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileNavOpen: boolean;
  quickViewProduct: Product | null;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCartOpen: false,
  isSearchOpen: false,
  isMobileNavOpen: false,
  quickViewProduct: null,

  setCartOpen: (open) => set({ isCartOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),
}));
