'use client';

import { Heart, Star } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

export default function ProductCard({ product, index }: { product: any, index: number }) {
  const addItem = useCartStore(state => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore(state => ({
    toggleItem: state.toggleItem,
    isInWishlist: state.isInWishlist
  }));

  const isWished = isInWishlist(product.id);
  const bgColor = index % 2 === 0 ? 'bg-ingredient-green' : 'bg-ingredient-teal';

  return (
    <div className="group bg-white rounded-card shadow-card hover:shadow-card-hover hover:-translate-y-[6px] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden cursor-pointer flex flex-col h-full">
      {/* IMAGE ZONE */}
      <div className={`relative aspect-square w-full ${bgColor} overflow-hidden shrink-0`}>
        {/* Mock image fallback if no product.images */}
        <div className="absolute inset-0 p-6 flex items-center justify-center">
          <img 
            src={product.images?.[0] || 'https://placehold.co/400x400/transparent/1c1c1e?text=Product'} 
            alt={product.name} 
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-600"
          />
        </div>

        {/* Badges */}
        {product.isBestSeller && (
          <span className="absolute top-3 left-3 bg-brand-navy text-white rounded-pill px-3 py-1 tag-label z-10">
            Best Seller
          </span>
        )}
        {!product.isBestSeller && product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-brand-teal text-white rounded-pill px-3 py-1 tag-label z-10">
            New Arrival
          </span>
        )}
        {product.comparePrice > product.price && !product.isBestSeller && !product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-badge-peachbg text-badge-peachtext rounded-pill px-3 py-1 tag-label z-10">
            {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% Off
          </span>
        )}

        {/* Wishlist */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleItem(product); }}
          className="absolute top-3 right-3 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm hover:scale-110 active:scale-95 transition-transform z-10"
        >
          <Heart size={16} className={isWished ? 'fill-red-500 text-red-500' : 'text-brand-grey'} />
        </button>

        {/* Quick View */}
        <div className="absolute bottom-0 left-0 right-0 bg-brand-navy/90 backdrop-blur-sm text-white text-center py-3 font-body text-[13px] tracking-wide translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10">
          Quick View
        </div>
      </div>

      {/* CONTENT ZONE */}
      <div className="p-4 pt-4 pb-5 flex flex-col flex-1">
        {/* Category */}
        <span className="tag-label text-brand-teal mb-1">
          {product.category?.name || 'Skincare'}
        </span>
        
        {/* Name */}
        <h3 className="font-display text-[20px] text-brand-charcoal font-medium line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* Key Ingredient Badge */}
        {product.ingredients && (
          <div className="mb-3">
            <span className="inline-block bg-ingredient-green px-2 py-0.5 rounded text-[11px] text-[#2E7D32] font-body font-medium">
              with {typeof product.ingredients === 'string'
                ? product.ingredients.split(',')[0]
                : Array.isArray(product.ingredients)
                ? product.ingredients[0]
                : ''}
            </span>
          </div>
        )}

        {/* Stars */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex text-brand-teal">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="fill-current" />
            ))}
          </div>
          <span className="font-body text-[12px] text-brand-grey">
            (124)
          </span>
        </div>

        <div className="mt-auto">
          {/* Price Row */}
          <div className="flex items-baseline mb-4 flex-wrap">
            <span className="font-body text-[18px] font-semibold text-brand-navy">
              ₹{product.price}
            </span>
            {product.comparePrice > product.price && (
              <>
                <span className="font-body text-[14px] text-brand-grey line-through ml-2">
                  ₹{product.comparePrice}
                </span>
                <span className="tag-label text-badge-peachtext bg-badge-peachbg px-2 py-0.5 rounded ml-2 normal-case font-body tracking-normal">
                  {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% off
                </span>
              </>
            )}
          </div>

          {/* Add to Cart */}
          <button 
            onClick={(e) => { e.stopPropagation(); addItem(product); }}
            className="w-full bg-brand-navy text-white rounded-card-sm h-[44px] font-body text-[14px] font-medium lg:translate-y-2 lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out delay-100 flex items-center justify-center"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
