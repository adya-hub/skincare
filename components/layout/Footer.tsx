"use client";

import Link from "next/link";
import { Mail, MessageSquare, ShieldCheck } from "lucide-react";

const InstagramIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to Kynaraa updates!");
  };

  return (
    <footer className="bg-neutral-900 text-neutral-300 font-sans border-t border-neutral-800">
      {/* Top newsletter banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-neutral-800">
        <div>
          <h3 className="font-serif text-3xl text-white tracking-wide mb-3">
            Join the Kynaraa Circle
          </h3>
          <p className="text-neutral-400 text-sm max-w-md leading-relaxed">
            Subscribe to receive exclusive access to product launches, rituals, and skincare science updates.
          </p>
        </div>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Your Email Address"
            required
            className="flex-1 bg-neutral-950/60 border border-neutral-800 rounded-sm px-4 py-3.5 text-sm text-neutral-200 focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-600 transition-colors"
          />
          <button
            type="submit"
            className="bg-luxury-gold-400 text-neutral-950 font-medium text-xs tracking-[0.2em] uppercase px-8 py-3.5 rounded-sm hover:bg-luxury-gold-300 transition-colors duration-300"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="col-span-2 md:col-span-1 space-y-6">
          <h4 className="font-serif text-2xl text-white tracking-[0.15em] font-light">
            KYNARAA
          </h4>
          <p className="text-neutral-400 text-xs leading-relaxed max-w-xs">
            Botanical mastery meets scientific precision. Crafting high-performance skincare elixirs for timeless radiance.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-neutral-400 hover:text-luxury-gold-400 transition-colors">
              <InstagramIcon size={18} />
            </a>
            <a href="#" className="text-neutral-400 hover:text-luxury-gold-400 transition-colors">
              <TwitterIcon size={18} />
            </a>
            <a href="#" className="text-neutral-400 hover:text-luxury-gold-400 transition-colors">
              <MessageSquare size={18} />
            </a>
          </div>
        </div>

        {/* Links: SHOP */}
        <div>
          <h5 className="text-xs text-white tracking-[0.2em] font-semibold mb-6">SHOP</h5>
          <ul className="space-y-4 text-xs tracking-wider">
            <li>
              <Link href="/products" className="hover:text-luxury-gold-400 transition-colors">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/category/cleansers" className="hover:text-luxury-gold-400 transition-colors">
                Cleansers & Toners
              </Link>
            </li>
            <li>
              <Link href="/category/serums" className="hover:text-luxury-gold-400 transition-colors">
                Treatment Serums
              </Link>
            </li>
            <li>
              <Link href="/category/moisturizers" className="hover:text-luxury-gold-400 transition-colors">
                Moisturizers & Creams
              </Link>
            </li>
          </ul>
        </div>

        {/* Links: ABOUT */}
        <div>
          <h5 className="text-xs text-white tracking-[0.2em] font-semibold mb-6">JOURNEY</h5>
          <ul className="space-y-4 text-xs tracking-wider">
            <li>
              <Link href="/#about" className="hover:text-luxury-gold-400 transition-colors">
                Our Philosophy
              </Link>
            </li>
            <li>
              <Link href="/#ingredients" className="hover:text-luxury-gold-400 transition-colors">
                Ingredients Spotlight
              </Link>
            </li>
            <li>
              <Link href="/#rituals" className="hover:text-luxury-gold-400 transition-colors">
                Skincare Rituals
              </Link>
            </li>
            <li>
              <Link href="/#sustainability" className="hover:text-luxury-gold-400 transition-colors">
                Sustainability
              </Link>
            </li>
          </ul>
        </div>

        {/* Links: SUPPORT */}
        <div>
          <h5 className="text-xs text-white tracking-[0.2em] font-semibold mb-6">HELP</h5>
          <ul className="space-y-4 text-xs tracking-wider">
            <li>
              <Link href="/account/orders" className="hover:text-luxury-gold-400 transition-colors">
                Track Order
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-luxury-gold-400 transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="hover:text-luxury-gold-400 transition-colors">
                FAQs & Support
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-luxury-gold-400 transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="bg-neutral-950 py-8 text-center text-[10px] text-neutral-500 tracking-wider">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} KYNARAA. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <ShieldCheck size={14} className="text-luxury-gold-400" />
            <span>SECURE PAYMENT DEPLOYMENT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
