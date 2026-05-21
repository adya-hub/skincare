"use client";

import { useState } from "react";
import { Heart, ShoppingBag, Award, ShieldCheck, Check } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { toast } from "react-hot-toast";
import ImageGallery from "./ImageGallery";
import * as Tabs from "@radix-ui/react-tabs";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const isFavorite = isInWishlist(product.id);
  const price = product.price;
  const discountPrice = product.discountPrice;
  const currentPrice = discountPrice || price;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`${quantity} x ${product.name} added to cart!`);
  };

  const handleToggleWishlist = () => {
    toggleItem(product);
    toast.success(
      isFavorite
        ? `${product.name} removed from wishlist`
        : `${product.name} added to wishlist!`
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
      {/* Left: Image Gallery */}
      <div className="lg:col-span-7">
        <ImageGallery images={product.images} name={product.name} />
      </div>

      {/* Right: Product Info Details */}
      <div className="lg:col-span-5 space-y-8 py-2">
        <div className="space-y-4">
          <span className="text-[10px] text-luxury-gold-500 font-sans tracking-[0.25em] font-semibold uppercase block">
            {product.category?.name || "SKINCARE"}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-neutral-900 dark:text-white tracking-wide">
            {product.name}
          </h1>

          {/* Pricing */}
          <div className="flex items-center space-x-3 text-lg font-sans font-semibold text-neutral-900 dark:text-white">
            {discountPrice ? (
              <>
                <span>${discountPrice.toFixed(2)}</span>
                <span className="text-neutral-400 line-through text-sm font-normal">
                  ${price.toFixed(2)}
                </span>
              </>
            ) : (
              <span>${price.toFixed(2)}</span>
            )}
          </div>
        </div>

        {/* Short details card */}
        <div className="bg-neutral-50 dark:bg-neutral-900 p-4 rounded-sm border border-neutral-200/40 dark:border-neutral-800/40 grid grid-cols-2 gap-4 text-xs font-sans text-neutral-600 dark:text-neutral-300">
          <div className="flex items-center space-x-2">
            <Award size={16} className="text-luxury-gold-500 flex-shrink-0" />
            <span>94% Dermatologist Tested</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck size={16} className="text-luxury-gold-500 flex-shrink-0" />
            <span>100% Biodegradable</span>
          </div>
        </div>

        {/* Quantity and Actions */}
        <div className="space-y-4">
          {product.stock > 0 ? (
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Quantity Select */}
              <div className="flex items-center border border-neutral-200 dark:border-neutral-800 rounded-sm w-full sm:w-32 justify-between p-3">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="font-sans text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center space-x-2 bg-luxury-gold-400 text-neutral-950 font-sans font-medium text-xs tracking-[0.25em] py-4 rounded-sm hover:bg-luxury-gold-300 transition-colors duration-300 uppercase"
              >
                <ShoppingBag size={14} />
                <span>ADD TO CART</span>
              </button>
            </div>
          ) : (
            <button
              disabled
              className="w-full bg-neutral-200 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500 font-sans font-medium text-xs tracking-[0.25em] py-4 rounded-sm cursor-not-allowed uppercase text-center"
            >
              OUT OF STOCK
            </button>
          )}

          {/* Add to Wishlist Toggle Link */}
          <button
            onClick={handleToggleWishlist}
            className={`flex items-center justify-center space-x-2 w-full border py-3.5 rounded-sm font-sans font-semibold text-[11px] tracking-wider transition-colors ${
              isFavorite
                ? "bg-red-50 dark:bg-red-950/20 border-red-200 text-red-500"
                : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-450 hover:bg-neutral-50 dark:hover:bg-neutral-900"
            }`}
          >
            <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
            <span>{isFavorite ? "ADDED TO WISHLIST" : "ADD TO WISHLIST"}</span>
          </button>
        </div>

        {/* Tabs for Details, Ingredients, Rituals */}
        <Tabs.Root defaultValue="description" className="w-full font-sans text-xs">
          <Tabs.List className="flex border-b border-neutral-100 dark:border-neutral-800">
            <Tabs.Trigger
              value="description"
              className="flex-1 py-3 text-center tracking-wider font-semibold text-neutral-500 border-b-2 border-transparent data-[state=active]:border-luxury-gold-400 data-[state=active]:text-neutral-900 dark:data-[state=active]:text-white transition-all uppercase"
            >
              Description
            </Tabs.Trigger>
            <Tabs.Trigger
              value="ingredients"
              className="flex-1 py-3 text-center tracking-wider font-semibold text-neutral-500 border-b-2 border-transparent data-[state=active]:border-luxury-gold-400 data-[state=active]:text-neutral-900 dark:data-[state=active]:text-white transition-all uppercase"
            >
              Ingredients
            </Tabs.Trigger>
            <Tabs.Trigger
              value="ritual"
              className="flex-1 py-3 text-center tracking-wider font-semibold text-neutral-500 border-b-2 border-transparent data-[state=active]:border-luxury-gold-400 data-[state=active]:text-neutral-900 dark:data-[state=active]:text-white transition-all uppercase"
            >
              The Ritual
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="description" className="py-6 space-y-4 leading-relaxed text-neutral-500 dark:text-neutral-400">
            <p>{product.description}</p>
          </Tabs.Content>

          <Tabs.Content value="ingredients" className="py-6 space-y-4">
            <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Formulated without synthetic fragrances, silicones, or parabens. Crafted with key bio-active nutrients:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-neutral-700 dark:text-neutral-300 font-semibold">
              {typeof product.ingredients === "string"
                ? product.ingredients
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((ing, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Check size={12} className="text-luxury-gold-400 flex-shrink-0" />
                        <span>{ing}</span>
                      </div>
                    ))
                : Array.isArray(product.ingredients)
                ? product.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <Check size={12} className="text-luxury-gold-400 flex-shrink-0" />
                      <span>{ing}</span>
                    </div>
                  ))
                : null}
            </div>
          </Tabs.Content>

          <Tabs.Content value="ritual" className="py-6 space-y-4 leading-relaxed text-neutral-500 dark:text-neutral-400">
            <p>{product.howToUse || "Apply 3-4 drops morning and evening onto cleansed, damp skin. Press lightly into face and neck."}</p>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </div>
  );
}
