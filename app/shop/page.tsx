'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/shop/ProductCard';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const MOCK_PRODUCTS = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  name: ['Skin Rejuvenating Face Wash', 'Brightening Vitamin C Serum', 'Hydra Boost Moisturiser', 'SPF 50 Sunscreen Gel', 'AHA BHA Exfoliating Toner', 'Retinol Night Cream'][i % 6],
  price: [399, 799, 599, 499, 649, 899][i % 6],
  comparePrice: [599, 999, 799, 699, 849, 1099][i % 6],
  category: { name: ['Face Wash', 'Serums', 'Moisturizers', 'Sunscreen', 'Cleansers', 'Moisturizers'][i % 6] },
  ingredients: 'Glycolic Acid, Salicylic Acid, Green Tea',
  isBestSeller: i === 0 || i === 6,
  isNewArrival: i === 2 || i === 8,
  images: [],
}));

const CATEGORIES = ['All Products', 'Face Wash', 'Serums', 'Moisturizers', 'Sunscreen', 'Cleansers'];
const SKIN_TYPES = ['Normal', 'Oily', 'Dry', 'Combination', 'Sensitive'];
const SORT_OPTIONS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Newest', 'Best Seller'];

function FilterSidebar({ onClose }: { onClose?: () => void }) {
  const [selectedCats, setSelectedCats] = useState<string[]>(['All Products']);
  const [priceRange, setPriceRange] = useState(2000);
  const [selectedSkin, setSelectedSkin] = useState<string[]>([]);
  const [rating, setRating] = useState('all');

  const toggleCat = (cat: string) => setSelectedCats(p => p.includes(cat) ? p.filter(c => c !== cat) : [...p, cat]);
  const toggleSkin = (s: string) => setSelectedSkin(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);

  return (
    <div className="bg-white rounded-card p-6 shadow-card">
      {onClose && (
        <div className="flex justify-between items-center mb-6">
          <span className="font-body font-semibold text-brand-charcoal text-[16px]">Filters</span>
          <button onClick={onClose} className="text-brand-grey hover:text-brand-charcoal"><X size={20} /></button>
        </div>
      )}

      {/* Categories */}
      <p className="tag-label text-brand-teal mb-3">CATEGORIES</p>
      <div className="flex flex-col gap-2 mb-1">
        {CATEGORIES.map(cat => (
          <label key={cat} className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={selectedCats.includes(cat)} onChange={() => toggleCat(cat)}
              className="accent-[#2D7D8F] w-4 h-4 rounded" />
            <span className="font-body text-[14px] text-brand-charcoal">{cat}</span>
          </label>
        ))}
      </div>

      <div className="h-px bg-brand-lightgrey my-4" />

      {/* Price Range */}
      <p className="tag-label text-brand-teal mb-3">PRICE RANGE</p>
      <p className="font-body text-[13px] text-brand-grey mb-2">₹0 — ₹{priceRange.toLocaleString()}</p>
      <input type="range" min={0} max={2000} value={priceRange} onChange={e => setPriceRange(Number(e.target.value))}
        className="w-full accent-[#2D7D8F]" />

      <div className="h-px bg-brand-lightgrey my-4" />

      {/* Skin Type */}
      <p className="tag-label text-brand-teal mb-3">SKIN TYPE</p>
      <div className="flex flex-col gap-2 mb-1">
        {SKIN_TYPES.map(s => (
          <label key={s} className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={selectedSkin.includes(s)} onChange={() => toggleSkin(s)}
              className="accent-[#2D7D8F] w-4 h-4 rounded" />
            <span className="font-body text-[14px] text-brand-charcoal">{s}</span>
          </label>
        ))}
      </div>

      <div className="h-px bg-brand-lightgrey my-4" />

      {/* Rating */}
      <p className="tag-label text-brand-teal mb-3">RATING</p>
      <div className="flex flex-col gap-2">
        {[{ val: '4', label: '4★ & above' }, { val: '3', label: '3★ & above' }, { val: 'all', label: 'All' }].map(r => (
          <label key={r.val} className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="rating" value={r.val} checked={rating === r.val} onChange={() => setRating(r.val)}
              className="accent-[#2D7D8F] w-4 h-4" />
            <span className="font-body text-[14px] text-brand-charcoal">{r.label}</span>
          </label>
        ))}
      </div>

      <button
        onClick={() => { setSelectedCats(['All Products']); setPriceRange(2000); setSelectedSkin([]); setRating('all'); }}
        className="mt-6 text-brand-teal font-body text-[13px] hover:underline"
      >
        Clear All Filters
      </button>
    </div>
  );
}

export default function ShopPage() {
  const [sort, setSort] = useState('Relevance');
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const totalPages = 3;

  return (
    <main className="min-h-screen bg-brand-cream">
      {/* Hero */}
      <section className="bg-brand-navy py-20 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <p className="tag-label text-brand-teal mb-4 tracking-widest">ALL PRODUCTS</p>
          <h1 className="font-display text-[56px] lg:text-[64px] text-white font-medium leading-tight mb-4">
            Shop KYNARAA
          </h1>
          <p className="font-body text-[16px] text-white/60">
            Dermatologist formulated for every skin type
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-[5vw] py-12">
        <div className="flex gap-8">
          {/* Sidebar — desktop */}
          <aside className="hidden lg:block w-[240px] flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Right Column */}
          <div className="flex-1 min-w-0">
            {/* Sort Bar */}
            <div className="flex justify-between items-center mb-6">
              <span className="font-body text-[14px] text-brand-grey">Showing {MOCK_PRODUCTS.length} products</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="appearance-none font-body text-[14px] text-brand-charcoal border border-brand-navy rounded-card-sm px-4 py-2 pr-8 bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20 cursor-pointer"
                >
                  {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-charcoal pointer-events-none" />
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {MOCK_PRODUCTS.map((p, i) => (
                <motion.div key={p.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} transition={{ delay: (i % 3) * 0.1 }}>
                  <ProductCard product={p} index={i} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-12">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} className="w-10 h-10 flex items-center justify-center rounded-full border border-brand-lightgrey text-brand-charcoal hover:border-brand-navy transition-colors">
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setPage(n)}
                  className={`w-10 h-10 flex items-center justify-center rounded-pill font-body text-[14px] transition-colors ${page === n ? 'bg-brand-navy text-white' : 'text-brand-charcoal hover:bg-brand-lightgrey'}`}>
                  {n}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="w-10 h-10 flex items-center justify-center rounded-full border border-brand-lightgrey text-brand-charcoal hover:border-brand-navy transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Filter & Sort Button */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 bg-brand-navy text-white rounded-pill px-6 py-3 font-body text-[14px] font-medium shadow-btn min-h-[44px]">
          <SlidersHorizontal size={16} />
          Filter &amp; Sort
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden" onClick={() => setDrawerOpen(false)} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-brand-cream z-50 rounded-t-[24px] max-h-[85vh] overflow-y-auto p-6 lg:hidden">
              <div className="w-12 h-1 bg-brand-lightgrey rounded-full mx-auto mb-6" />
              <FilterSidebar onClose={() => setDrawerOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
