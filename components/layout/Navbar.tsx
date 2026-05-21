'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import CartSidebar from './CartSidebar';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [hasAnnouncement, setHasAnnouncement] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
    };

    const checkAnnouncement = () => {
      const dismissed = localStorage.getItem('kynaraa-announcement-dismissed');
      setHasAnnouncement(!dismissed);
    };

    checkAnnouncement();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('kynaraa-announcement-changed', checkAnnouncement);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('kynaraa-announcement-changed', checkAnnouncement);
    };
  }, []);

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Ingredients', href: '/ingredients' },
    { name: 'Our Story', href: '/our-story' },
    { name: 'Results', href: '/results' },
    { name: 'Blog', href: '/blog' },
  ];

  const cartCount = 3;

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? 'bg-[rgba(248,246,242,0.92)] backdrop-blur-[20px] border-b border-[rgba(0,0,0,0.06)] shadow-[0_2px_20px_rgba(0,0,0,0.04)] h-[60px] lg:h-[72px]'
            : 'bg-transparent h-[60px] lg:h-[72px]'
        }`}
        style={{
          top: hasAnnouncement ? `${Math.max(0, 44 - scrollY)}px` : '0px',
        }}
      >
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          
          {/* Logo (Left on desktop) / Hamburger (Left on mobile) */}
          <div className="flex-1 lg:flex-none lg:w-[200px] flex items-center justify-start gap-4">
            {/* Hamburger on mobile */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}
              aria-label="Open menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>

            {/* Logo on desktop */}
            <div className="hidden lg:block">
              <Link href="/" className="relative inline-flex items-start">
                <span
                  className={`font-display text-[28px] font-medium tracking-[4px] uppercase ${
                    isScrolled ? 'text-brand-navy' : 'text-white'
                  }`}
                >
                  KYNARAA
                </span>
                <span
                  className={`text-[10px] leading-none mt-1 ${
                    isScrolled ? 'text-brand-navy' : 'text-white'
                  }`}
                >
                  ™
                </span>
              </Link>
            </div>
          </div>

          {/* Logo in center on mobile ONLY */}
          <div className="lg:hidden flex-1 flex justify-center">
            <Link href="/" className="relative inline-flex items-start">
              <span
                className={`font-display text-[24px] font-medium tracking-[3px] uppercase ${
                  isScrolled ? 'text-brand-navy' : 'text-white'
                }`}
              >
                KYNARAA
              </span>
              <span
                className={`text-[8px] leading-none mt-1 ${
                  isScrolled ? 'text-brand-navy' : 'text-white'
                }`}
              >
                ™
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links (Center) */}
          <nav className="hidden lg:flex flex-1 justify-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              if (link.name === 'Shop') {
                return (
                  <button key="shop-dummy" type="button" className={`font-body text-[13px] font-medium tracking-[0.5px] transition-colors duration-200 relative pb-1 whitespace-nowrap ${isScrolled ? 'text-brand-charcoal hover:text-brand-teal' : 'text-white/85 hover:text-brand-teal'}`}>
                    Shop Now
                  </button>
                )
              }
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-body text-[13px] font-medium tracking-[0.5px] transition-colors duration-200 relative pb-1 whitespace-nowrap ${
                    isActive
                      ? 'text-brand-teal border-b-2 border-brand-teal'
                      : isScrolled
                      ? 'text-brand-charcoal hover:text-brand-teal'
                      : 'text-white/85 hover:text-brand-teal'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons (Right) */}
          <div className="flex-1 lg:flex-none lg:w-[200px] flex items-center justify-end gap-5">
            <button className={`hidden lg:block ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}>
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className={`hidden lg:block relative ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}>
              <Heart size={20} strokeWidth={1.5} />
            </button>
            <button 
              className={`relative ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-brand-teal text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className={`hidden lg:block ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}>
              <User size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-full max-w-sm bg-brand-navy z-50 p-6 flex flex-col lg:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} className="relative inline-flex items-start">
                  <span className="font-display text-[28px] font-medium tracking-[4px] uppercase text-white">
                    KYNARAA
                  </span>
                  <span className="text-[10px] leading-none mt-1 text-white">™</span>
                </Link>
                <button onClick={() => setMobileMenuOpen(false)} className="text-white/50 hover:text-white">
                  <X size={24} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display text-[40px] text-white hover:text-brand-teal transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-white/10 flex items-center space-x-6 text-white/70">
                <a href="#" className="font-body text-sm hover:text-white">Instagram</a>
                <a href="#" className="font-body text-sm hover:text-white">Facebook</a>
                <a href="#" className="font-body text-sm hover:text-white">Twitter</a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
