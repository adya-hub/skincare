'use client';

import { useState, useEffect } from 'react';

export default function OfferBanner() {
  const [timeLeft, setTimeLeft] = useState({ hours: 47, minutes: 59, seconds: 59 });

  useEffect(() => {
    // Basic 48h countdown logic
    const targetDate = new Date();
    targetDate.setHours(targetDate.getHours() + 48);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-brand-navy rounded-t-[40px] overflow-hidden lg:mx-4 relative z-20">
      <div className="container mx-auto flex flex-col lg:flex-row">
        
        {/* LEFT COLUMN */}
        <div className="lg:w-[60%] px-6 py-16 lg:p-[80px_60px]">
          <div className="border border-white/20 rounded-pill px-4 py-1.5 w-fit mb-6">
            <span className="tag-label text-white/70">LIMITED TIME OFFER</span>
          </div>
          
          <h2 className="font-display text-[42px] lg:text-[56px] text-white leading-[1.1]">
            Buy 2 Get 1<br/>Absolutely Free
          </h2>
          
          <p className="font-body text-[15px] text-white/60 mt-4 mb-8 max-w-[400px]">
            Mix any KYNARAA products. Discount auto-applied at checkout.
          </p>
          
          {/* Countdown */}
          <div className="flex items-center gap-2 lg:gap-4 mb-8">
            <div className="bg-white/10 rounded-card-sm px-4 lg:px-5 py-3 lg:py-4 text-center min-w-[64px] lg:min-w-[72px]">
              <div className="font-body text-[28px] lg:text-[32px] text-white font-semibold leading-none mb-1">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="font-body text-[10px] lg:text-[11px] text-white/50 uppercase tracking-[1px]">Hours</div>
            </div>
            <span className="text-white/30 text-[24px] font-bold pb-4">:</span>
            <div className="bg-white/10 rounded-card-sm px-4 lg:px-5 py-3 lg:py-4 text-center min-w-[64px] lg:min-w-[72px]">
              <div className="font-body text-[28px] lg:text-[32px] text-white font-semibold leading-none mb-1">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="font-body text-[10px] lg:text-[11px] text-white/50 uppercase tracking-[1px]">Mins</div>
            </div>
            <span className="text-white/30 text-[24px] font-bold pb-4">:</span>
            <div className="bg-white/10 rounded-card-sm px-4 lg:px-5 py-3 lg:py-4 text-center min-w-[64px] lg:min-w-[72px]">
              <div className="font-body text-[28px] lg:text-[32px] text-white font-semibold leading-none mb-1">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="font-body text-[10px] lg:text-[11px] text-white/50 uppercase tracking-[1px]">Secs</div>
            </div>
          </div>
          
          <button className="bg-white text-brand-navy rounded-pill px-10 py-4 font-body text-[15px] font-medium hover:shadow-btn hover:-translate-y-[1px] transition-all duration-300">
            Shop the Offer →
          </button>
        </div>
        
        {/* RIGHT COLUMN */}
        <div className="lg:w-[40%] relative flex items-center justify-center py-20 lg:py-0 overflow-hidden">
          {/* Radial Glow */}
          <div className="absolute w-[300px] lg:w-[400px] h-[300px] lg:h-[400px] rounded-full bg-[radial-gradient(circle,rgba(45,125,143,0.3)_0%,transparent_70%)] blur-3xl -z-10" />
          
          {/* Overlapping Bottles */}
          <div className="relative w-[300px] h-[350px] flex items-center justify-center">
            
            {/* Left Bottle */}
            <div className="absolute -rotate-[20deg] -translate-x-[60px] opacity-80 z-0 h-[220px] lg:h-[260px] w-auto">
              <img src="https://placehold.co/200x400/transparent/1c1c1e?text=Item+1" alt="Bottle 1" className="h-full w-auto object-contain filter drop-shadow-xl" />
            </div>
            
            {/* Right Bottle */}
            <div className="absolute rotate-[20deg] translate-x-[60px] opacity-80 z-0 h-[220px] lg:h-[260px] w-auto">
              <img src="https://placehold.co/200x400/transparent/1c1c1e?text=Item+2" alt="Bottle 2" className="h-full w-auto object-contain filter drop-shadow-xl" />
            </div>
            
            {/* Main Center Bottle */}
            <div className="relative z-10 h-[260px] lg:h-[320px] w-auto">
              <img src="https://placehold.co/200x400/transparent/1c1c1e?text=Free+Item" alt="Main Bottle" className="h-full w-auto object-contain filter drop-shadow-2xl" />
            </div>

            {/* FREE Badge */}
            <div className="absolute top-[20%] right-[-10%] lg:right-[0%] bg-badge-peachbg text-badge-peachtext rounded-full w-14 h-14 lg:w-16 lg:h-16 flex items-center justify-center font-body font-bold text-[14px] lg:text-[16px] z-20 animate-bounce shadow-lg border border-badge-peachtext/20">
              FREE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
