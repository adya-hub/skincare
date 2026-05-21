"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types";
import { useCart } from "@/hooks/useCart";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  const price = product.discountPrice || product.price;

  return (
    <div className="flex items-center space-x-4 p-3 bg-neutral-50 dark:bg-neutral-950/40 rounded-sm border border-neutral-100 dark:border-neutral-800/40">
      {/* Product Image */}
      <div className="relative w-16 h-16 bg-neutral-200 dark:bg-neutral-800 rounded-sm overflow-hidden flex-shrink-0">
        <Image
          src={product.images[0] || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><rect width='100' height='100' fill='%23e5e5e5'/></svg>"}
          alt={product.name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 space-y-1 min-w-0">
        <h4 className="font-serif text-sm text-neutral-950 dark:text-white truncate">
          {product.name}
        </h4>
        <p className="font-sans text-[11px] text-neutral-500 tracking-wider">
          ${price.toFixed(2)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center space-x-2 pt-1">
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="w-6 h-6 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus size={10} />
          </button>
          <span className="font-sans text-xs w-6 text-center text-neutral-800 dark:text-neutral-200">
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="w-6 h-6 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label="Increase quantity"
          >
            <Plus size={10} />
          </button>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeItem(product.id)}
        className="text-neutral-400 hover:text-red-500 transition-colors p-1"
        aria-label={`Remove ${product.name} from cart`}
      >
        <Trash2 size={16} strokeWidth={1.5} />
      </button>
    </div>
  );
}
