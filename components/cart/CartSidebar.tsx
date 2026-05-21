"use client";

import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/store/uiStore";
import { useCart } from "@/hooks/useCart";
import Link from "next/link";
import CartItem from "./CartItem";
import CouponInput from "./CouponInput";

export default function CartSidebar() {
  const { isCartOpen, setCartOpen } = useUIStore();
  const { items, getCartTotal, getCartCount } = useCart();

  const cartCount = getCartCount();
  const total = getCartTotal();

  const sidebarVariants = {
    closed: { x: "100%", transition: { type: "tween", duration: 0.3, ease: "easeInOut" } },
    open: { x: 0, transition: { type: "tween", duration: 0.35, ease: "easeOut" } },
  } as const;

  const backdropVariants = {
    closed: { opacity: 0, transition: { duration: 0.25 } },
    open: { opacity: 1, transition: { duration: 0.25 } },
  } as const;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={backdropVariants}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-xs"
          />

          {/* Drawer */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[450px] bg-white dark:bg-neutral-900 shadow-2xl z-50 flex flex-col p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-neutral-100 dark:border-neutral-800">
              <div className="flex items-center space-x-2 text-neutral-900 dark:text-white">
                <ShoppingBag size={20} />
                <span className="font-serif text-lg tracking-wide">
                  Your Cart ({cartCount})
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-6 space-y-4 pr-1">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="font-sans text-neutral-400 text-sm">
                    Your shopping cart is currently empty.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="bg-luxury-emerald-900 text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-luxury-emerald-800 transition-colors"
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))
              )}
            </div>

            {/* Checkout Area (Only if items exist) */}
            {items.length > 0 && (
              <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800 space-y-6">
                {/* Coupon Code Input */}
                <CouponInput />

                {/* Subtotal / Total */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-neutral-500 tracking-wider">
                    <span>SUBTOTAL</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold tracking-wider text-neutral-900 dark:text-white">
                    <span>ESTIMATED TOTAL</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="flex items-center justify-center space-x-2 w-full bg-luxury-gold-400 text-neutral-950 font-sans font-medium text-xs tracking-[0.2em] py-4 rounded-sm hover:bg-luxury-gold-300 transition-colors duration-300"
                  >
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="w-full text-center text-[10px] tracking-widest text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors py-2 uppercase"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
