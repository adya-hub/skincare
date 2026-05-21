"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, ShoppingBag } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { useCart } from "@/hooks/useCart";
import Image from "next/image";
import { toast } from "react-hot-toast";

export default function QuickView() {
  const { quickViewProduct, setQuickViewProduct } = useUIStore();
  const { addItem } = useCart();

  if (!quickViewProduct) return null;

  const price = quickViewProduct.price;
  const discountPrice = quickViewProduct.discountPrice;

  const handleAddToCart = () => {
    addItem(quickViewProduct, 1);
    toast.success(`${quickViewProduct.name} added to cart!`);
    setQuickViewProduct(null);
  };

  return (
    <Dialog.Root
      open={!!quickViewProduct}
      onOpenChange={(open) => !open && setQuickViewProduct(null)}
    >
      <Dialog.Portal>
        {/* Backdrop */}
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50 backdrop-blur-xs animate-fade-in" />

        {/* Modal content container */}
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[800px] bg-white dark:bg-neutral-900 z-50 rounded-sm border border-neutral-200/40 dark:border-neutral-800/40 shadow-2xl p-6 md:p-10 animate-slide-up focus:outline-none overflow-hidden max-h-[90vh] overflow-y-auto">
          {/* Close Trigger */}
          <Dialog.Close className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
            <X size={20} />
          </Dialog.Close>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Image (Left) */}
            <div className="relative aspect-square w-full bg-neutral-50 dark:bg-neutral-950 rounded-sm overflow-hidden border border-neutral-100 dark:border-neutral-800/30">
              <Image
                src={quickViewProduct.images[0] || ""}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            {/* Info (Right) */}
            <div className="flex flex-col justify-between py-2 space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] text-luxury-gold-500 font-sans tracking-[0.25em] font-semibold uppercase block">
                  {quickViewProduct.category?.name || "SKINCARE"}
                </span>
                <Dialog.Title className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
                  {quickViewProduct.name}
                </Dialog.Title>

                {/* Price */}
                <div className="flex items-center space-x-3 text-base font-sans font-semibold text-neutral-900 dark:text-white">
                  {discountPrice ? (
                    <>
                      <span>${discountPrice.toFixed(2)}</span>
                      <span className="text-neutral-400 line-through text-xs font-normal">
                        ${price.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span>${price.toFixed(2)}</span>
                  )}
                </div>

                <Dialog.Description className="font-sans text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed">
                  {quickViewProduct.description}
                </Dialog.Description>
              </div>

              {/* Add To Cart */}
              <div className="space-y-4">
                {quickViewProduct.stock > 0 ? (
                  <button
                    onClick={handleAddToCart}
                    className="flex items-center justify-center space-x-2 w-full bg-luxury-gold-400 text-neutral-950 font-sans font-medium text-xs tracking-[0.25em] py-4 rounded-sm hover:bg-luxury-gold-300 transition-colors duration-300"
                  >
                    <ShoppingBag size={14} />
                    <span>ADD TO CART</span>
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full bg-neutral-250 dark:bg-neutral-800 text-neutral-450 dark:text-neutral-500 font-sans font-medium text-xs tracking-[0.25em] py-4 rounded-sm cursor-not-allowed text-center uppercase"
                  >
                    Sold Out
                  </button>
                )}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
