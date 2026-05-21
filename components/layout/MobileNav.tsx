"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { X, ShoppingBag, Heart, User, LogOut } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/store/uiStore";

export default function MobileNav() {
  const { isMobileNavOpen, setMobileNavOpen } = useUIStore();
  const { data: session } = useSession();

  const handleLinkClick = () => {
    setMobileNavOpen(false);
  };

  const navVariants = {
    closed: { x: "-100%", transition: { type: "tween", duration: 0.35, ease: "easeInOut" } },
    open: { x: 0, transition: { type: "tween", duration: 0.4, ease: "easeOut" } },
  } as const;

  const backdropVariants = {
    closed: { opacity: 0, transition: { duration: 0.3 } },
    open: { opacity: 1, transition: { duration: 0.3 } },
  } as const;

  return (
    <AnimatePresence>
      {isMobileNavOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={backdropVariants}
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-black/45 z-50 backdrop-blur-xs md:hidden"
          />

          {/* Drawer Menu */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={navVariants}
            className="fixed top-0 left-0 bottom-0 w-[80%] max-w-[320px] bg-white dark:bg-neutral-900 shadow-2xl z-50 flex flex-col p-6 md:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-neutral-100 dark:border-neutral-800">
              <span className="font-serif text-xl tracking-[0.15em] text-neutral-900 dark:text-white font-light">
                KYNARAA
              </span>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links List */}
            <nav className="flex flex-col space-y-6 mt-8 font-sans text-sm tracking-[0.15em] font-medium text-neutral-800 dark:text-neutral-200">
              <Link href="/products" onClick={handleLinkClick} className="hover:text-luxury-gold-400 transition-colors">
                SHOP ALL
              </Link>
              <Link href="/category/skincare" onClick={handleLinkClick} className="hover:text-luxury-gold-400 transition-colors">
                CATEGORIES
              </Link>
              <Link href="/#ingredients" onClick={handleLinkClick} className="hover:text-luxury-gold-400 transition-colors">
                INGREDIENTS
              </Link>
              <Link href="/account/wishlist" onClick={handleLinkClick} className="flex items-center space-x-2 hover:text-luxury-gold-400 transition-colors">
                <Heart size={16} />
                <span>WISHLIST</span>
              </Link>
            </nav>

            {/* Footer / Account section in mobile menu */}
            <div className="mt-auto pt-6 border-t border-neutral-100 dark:border-neutral-800 font-sans text-xs tracking-wider">
              {session ? (
                <div className="space-y-4">
                  <Link
                    href="/account"
                    onClick={handleLinkClick}
                    className="flex items-center space-x-2 text-neutral-800 dark:text-neutral-200 hover:text-luxury-gold-400"
                  >
                    <User size={16} />
                    <span className="truncate">{session.user?.email}</span>
                  </Link>
                  <button
                    onClick={() => {
                      signOut({ callbackUrl: "/" });
                      handleLinkClick();
                    }}
                    className="flex items-center space-x-2 text-red-500 hover:text-red-700"
                  >
                    <LogOut size={16} />
                    <span>LOGOUT</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <Link
                    href="/login"
                    onClick={handleLinkClick}
                    className="py-2.5 text-center border border-neutral-200 dark:border-neutral-800 rounded-md text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                  >
                    LOGIN
                  </Link>
                  <Link
                    href="/signup"
                    onClick={handleLinkClick}
                    className="py-2.5 text-center bg-luxury-emerald-900 text-white rounded-md hover:bg-luxury-emerald-800"
                  >
                    SIGN UP
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
