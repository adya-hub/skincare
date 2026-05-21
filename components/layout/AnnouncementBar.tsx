'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('kynaraa-announcement-dismissed');
    if (!dismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('kynaraa-announcement-dismissed', 'true');
    window.dispatchEvent(new Event('kynaraa-announcement-changed'));
  };

  const messages = (
    <div className="flex items-center space-x-12 shrink-0 pr-12">
      <span>🚚 Free Shipping above ₹499</span>
      <span>·</span>
      <span>Use code KYNARAA10 for 10% off your first order</span>
      <span>·</span>
      <span>✓ Dermatologist Formulated · Clinically Tested</span>
      <span>·</span>
      <span>🌿 100% Cruelty Free · No Parabens · No Sulfates</span>
      <span>·</span>
    </div>
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: -44, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative bg-brand-navy h-[44px] flex items-center overflow-hidden z-50 text-white font-body text-[13px] font-normal"
        >
          {/* Marquee Container */}
          <div className="flex whitespace-nowrap animate-marquee items-center shrink-0">
            {messages}
            {messages}
          </div>

          {/* Dismiss Button */}
          <button
            onClick={handleDismiss}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors bg-brand-navy p-1"
            aria-label="Dismiss announcement"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
