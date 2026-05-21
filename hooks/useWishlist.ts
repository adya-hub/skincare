import { useEffect, useState } from "react";
import { useWishlistStore } from "@/store/wishlistStore";

export const useWishlist = () => {
  const [mounted, setMounted] = useState(false);
  const wishlistStore = useWishlistStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    ...wishlistStore,
    isMounted: mounted,
    items: mounted ? wishlistStore.items : [],
  };
};
