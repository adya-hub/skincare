import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";

export const useCart = () => {
  const [mounted, setMounted] = useState(false);
  const cartStore = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    ...cartStore,
    isMounted: mounted,
    items: mounted ? cartStore.items : [],
    coupon: mounted ? cartStore.coupon : null,
  };
};
