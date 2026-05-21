"use client";

import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { Trash2, ShoppingBag, ArrowLeft, Heart } from "lucide-react";
import Image from "next/image";
import { toast } from "react-hot-toast";

export default function WishlistPage() {
  const { items, removeItem, isMounted } = useWishlist();
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    addItem(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleRemove = (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    removeItem(productId);
    toast.success("Item removed from wishlist");
  };

  if (!isMounted) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen text-center text-xs tracking-wider">
        Loading your wishlist...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen font-sans">
      <div className="space-y-8">
        {/* Header Back Link */}
        <div className="flex items-center space-x-2 text-xs text-neutral-400">
          <Link href="/account" className="hover:text-luxury-gold-400 transition-colors flex items-center space-x-1">
            <ArrowLeft size={12} />
            <span>BACK TO PROFILE</span>
          </Link>
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
            Your Wishlist
          </h1>
          <p className="text-xs text-neutral-450 dark:text-neutral-400">
            Keep track of your favorite botanical formulas and elixirs.
          </p>
        </div>

        {/* Wishlist Items List */}
        {items.length === 0 ? (
          <div className="text-center py-20 bg-neutral-50 dark:bg-neutral-900 border border-neutral-250/40 dark:border-neutral-850/40 rounded-sm">
            <Heart className="mx-auto text-neutral-350 dark:text-neutral-600 mb-4" size={40} />
            <p className="font-sans text-neutral-450 dark:text-neutral-400 text-sm tracking-wider mb-4">
              Your wishlist is empty.
            </p>
            <Link
              href="/products"
              className="inline-block bg-luxury-emerald-900 text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-luxury-emerald-800 transition-colors"
            >
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((product) => {
              const price = product.price;
              const discountPrice = product.discountPrice;

              return (
                <div
                  key={product.id}
                  className="bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm overflow-hidden flex flex-col justify-between shadow-sm relative group"
                >
                  <div className="relative aspect-square bg-neutral-50 dark:bg-neutral-950 overflow-hidden">
                    <Image
                      src={product.images[0] || ""}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Remove button (Top Right) */}
                    <button
                      onClick={(e) => handleRemove(e, product.id)}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 dark:bg-neutral-900/90 text-neutral-500 hover:text-red-500 shadow-sm flex items-center justify-center border border-neutral-200/50 dark:border-neutral-800/50 transition-colors"
                      title="Remove from wishlist"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="p-4 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[9px] text-neutral-400 tracking-widest block uppercase font-semibold">
                        {product.category?.name || "SKINCARE"}
                      </span>
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="font-serif text-base text-neutral-900 dark:text-white tracking-wide truncate">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center space-x-2 text-xs font-semibold">
                        {discountPrice ? (
                          <>
                            <span className="text-neutral-900 dark:text-white">
                              ${discountPrice.toFixed(2)}
                            </span>
                            <span className="text-neutral-400 line-through">
                              ${price.toFixed(2)}
                            </span>
                          </>
                        ) : (
                          <span className="text-neutral-900 dark:text-white">
                            ${price.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(e, product)}
                      className="w-full flex items-center justify-center space-x-2 bg-luxury-gold-400 text-neutral-950 hover:bg-luxury-gold-300 font-sans font-medium text-[10px] tracking-[0.25em] py-3 rounded-sm transition-colors uppercase"
                    >
                      <ShoppingBag size={12} />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
