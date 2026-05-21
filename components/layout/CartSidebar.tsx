'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  // Mock data for UI demonstration
  const cartItems = [
    { id: 1, name: 'Radiance Serum', variant: '30ml', price: 1500, quantity: 1, image: 'https://placehold.co/80x80/e8e5e0/1c1c1e?text=Serum' },
    { id: 2, name: 'Hydrating Cleanser', variant: '100ml', price: 800, quantity: 2, image: 'https://placehold.co/80x80/e8e5e0/1c1c1e?text=Cleanser' }
  ];

  const isEmpty = false;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full md:w-[420px] bg-brand-cream z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-black/5">
              <h2 className="font-display font-medium text-2xl text-brand-navy">Your Cart ({cartItems.length})</h2>
              <button onClick={onClose} className="p-2 -mr-2 text-brand-charcoal hover:bg-black/5 rounded-full transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {isEmpty ? (
              /* Empty State */
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-24 h-24 bg-brand-teal/10 rounded-full flex items-center justify-center mb-6 text-brand-teal">
                  <ShoppingBag size={48} strokeWidth={1} />
                </div>
                <h3 className="font-display text-[24px] text-brand-navy mb-4">Your cart is empty</h3>
                <button 
                  onClick={onClose}
                  className="px-8 py-3 bg-brand-navy text-white rounded-pill font-body font-medium hover:bg-brand-navy/90 transition-colors"
                >
                  Discover our products
                </button>
              </div>
            ) : (
              /* Populated Cart */
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Items */}
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="bg-white rounded-[12px] p-4 flex gap-4 shadow-sm border border-black/5">
                        <div className="w-[80px] h-[80px] rounded-[8px] bg-brand-lightgrey overflow-hidden shrink-0 relative">
                          {/* Standard img tag used here to bypass Next.js image domain config requirements for placeholders */}
                          <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                        </div>
                        <div className="flex-1 flex flex-col">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-body text-[14px] font-bold text-brand-navy">{item.name}</h4>
                              <p className="font-body text-[12px] text-brand-grey mt-0.5">{item.variant}</p>
                            </div>
                            <button className="text-[12px] text-brand-grey hover:text-red-500 transition-colors">
                              Remove
                            </button>
                          </div>
                          
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <button className="w-[28px] h-[28px] rounded-full border border-black/10 flex items-center justify-center text-brand-charcoal hover:bg-black/5">
                                <Minus size={14} />
                              </button>
                              <span className="font-body font-medium text-[14px]">{item.quantity}</span>
                              <button className="w-[28px] h-[28px] rounded-full border border-black/10 flex items-center justify-center text-brand-charcoal hover:bg-black/5">
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="font-body font-bold text-[15px] text-brand-navy">₹{item.price * item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon */}
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Enter coupon code" 
                      className="flex-1 bg-white border border-black/10 rounded-[8px] px-4 py-3 font-body text-[14px] focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal"
                    />
                    <button className="bg-brand-charcoal text-white px-6 rounded-[8px] font-body font-medium text-[14px] hover:bg-black transition-colors">
                      Apply
                    </button>
                  </div>
                  
                  {/* Price Breakdown */}
                  <div className="bg-black/[0.03] rounded-[12px] p-5 space-y-3 font-body text-[14px] text-brand-charcoal">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-medium">₹3,100</span>
                    </div>
                    <div className="flex justify-between text-[#2E7D32]">
                      <span>Discount</span>
                      <span className="font-medium">-₹310</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="font-medium text-[#2E7D32]">FREE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (18%)</span>
                      <span className="font-medium">₹502</span>
                    </div>
                    <div className="border-t border-black/10 pt-3 mt-1 flex justify-between items-center text-brand-navy">
                      <span className="font-bold">Total</span>
                      <span className="font-bold text-[18px]">₹3,292</span>
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-black/5 bg-brand-cream">
                  <button className="w-full h-[52px] bg-brand-navy text-white rounded-pill font-body text-[15px] font-medium hover:bg-brand-navy/90 hover:-translate-y-[1px] transition-all shadow-btn flex items-center justify-center">
                    Proceed to Checkout
                  </button>
                  <div className="text-center mt-4">
                    <button onClick={onClose} className="font-body text-[13px] text-brand-grey hover:text-brand-navy underline underline-offset-4 transition-colors">
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
