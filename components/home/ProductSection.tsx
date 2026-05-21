'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/shop/ProductCard';

export default function ProductSection() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Face Wash', 'Serums', 'Moisturizers', 'Sunscreen'];

  const fetchProducts = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setProducts(data.products || data || []);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = activeTab === 'All' 
    ? products 
    : products.filter(p => p.category?.name === activeTab || p.category === activeTab);

  return (
    <section className="bg-brand-cream py-[60px] lg:py-[100px] px-4">
      <div className="container mx-auto">
        {/* HEADER */}
        <div className="text-center flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-brand-teal/30" />
            <span className="tag-label text-brand-teal">OUR FORMULATIONS</span>
            <div className="w-8 h-[1px] bg-brand-teal/30" />
          </div>
          <h2 className="font-display text-[42px] lg:text-[56px] text-brand-charcoal font-medium leading-[1.1] mb-4">
            Crafted for Your Skin
          </h2>
          <p className="font-body text-[16px] text-brand-grey max-w-[400px]">
            Every product. Every ingredient. Every formula. Dermatologist approved.
          </p>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap justify-center gap-2 mt-12 mb-12">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-pill font-body text-[14px] font-medium transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-brand-navy text-white border border-brand-navy'
                  : 'bg-transparent text-brand-grey border border-brand-lightgrey hover:border-brand-navy hover:text-brand-navy'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-12">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-card overflow-hidden shadow-sm border border-black/5">
                <div className="aspect-square bg-black/5 animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-3 w-16 bg-black/5 rounded animate-pulse" />
                  <div className="h-5 w-3/4 bg-black/5 rounded animate-pulse" />
                  <div className="h-4 w-1/2 bg-black/5 rounded animate-pulse" />
                  <div className="h-4 w-1/4 bg-black/5 rounded animate-pulse" />
                  <div className="h-11 w-full bg-black/5 rounded-card-sm mt-4 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-red-400 mb-4">
              <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="font-display text-[24px] text-brand-charcoal mb-2">Oops! Something went wrong</h3>
            <p className="font-body text-[15px] text-brand-grey mb-6">We couldn't load our formulations.</p>
            <button 
              onClick={fetchProducts}
              className="px-8 py-3 rounded-pill bg-brand-navy text-white font-body font-medium hover:bg-brand-navy/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-brand-teal/20 mb-6">
              {/* Botanical SVG mockup */}
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4-4 4-10 0-14-4 4-4 10 0 14z" />
                <path d="M12 22c4-4 4-10 0-14" />
                <path d="M12 22V8" />
                <path d="M12 15c-3-3-3-7 0-10-3 3-3 7 0 10z" />
                <path d="M12 15c-3-3-3-7 0-10" />
                <path d="M12 8c2-2 2-5 0-7 2 2 2 5 0 7z" />
                <path d="M12 8c2-2 2-5 0-7" />
              </svg>
            </div>
            <h3 className="font-display text-[24px] text-brand-charcoal mb-2">No products found</h3>
            <p className="font-body text-[15px] text-brand-grey mb-6">Check back later or try another category.</p>
            <button 
              onClick={() => setActiveTab('All')}
              className="px-8 py-3 rounded-pill border border-brand-navy text-brand-navy font-body font-medium hover:bg-brand-navy/5 transition-colors"
            >
              View All Products
            </button>
          </div>
        ) : (
          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-12"
          >
            <AnimatePresence>
              {filteredProducts.map((product, i) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                >
                  <ProductCard product={product} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
