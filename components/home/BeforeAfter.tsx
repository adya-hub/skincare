"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles } from "lucide-react";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 0) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    return () => window.removeEventListener("mouseup", handleMouseUp);
  }, []);

  return (
    <section className="py-24 bg-neutral-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text panel (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-luxury-gold-400 font-sans text-xs tracking-[0.3em] font-semibold uppercase block">
              CLINICAL COMPARISON
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-wide leading-tight">
              Visible Results: <br />
              <span className="italic font-light text-luxury-sand-200">Before & After</span>
            </h2>
            <p className="font-sans text-neutral-400 text-sm leading-relaxed">
              Drag the slider to observe the structural improvement. In 28-day blind clinical trials, 94% of participants reported a marked increase in skin density, reduced fine lines, and restored natural luminosity.
            </p>
            <div className="space-y-4 pt-2 text-xs">
              <div className="flex items-center space-x-3">
                <div className="text-luxury-gold-400">
                  <Sparkles size={16} />
                </div>
                <span>94% saw improved elasticity and firmness</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-luxury-gold-400">
                  <Sparkles size={16} />
                </div>
                <span>89% noted a visible reduction in hyperpigmentation</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-luxury-gold-400">
                  <Sparkles size={16} />
                </div>
                <span>97% reported long-lasting hydration balance</span>
              </div>
            </div>
          </div>

          {/* Interactive Slider Container (Right) */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
              className="relative w-full max-w-[550px] aspect-[4/3] rounded-sm overflow-hidden select-none cursor-ew-resize border border-neutral-800 shadow-2xl"
            >
              {/* After Image (Background) */}
              <div className="absolute inset-0 bg-gradient-to-tr from-luxury-emerald-950 to-neutral-900 flex items-center justify-center">
                {/* SVG mock for After state: glowing, healthy skin */}
                <div className="text-center p-8 space-y-3 z-10">
                  <span className="font-serif text-3xl md:text-4xl text-luxury-gold-200 tracking-wide font-light block">
                    Restored Radiance
                  </span>
                  <span className="text-[10px] tracking-widest text-luxury-gold-400 font-semibold bg-luxury-emerald-900/60 border border-luxury-emerald-800/40 px-3 py-1 rounded-full">
                    DAY 28
                  </span>
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15),transparent_70%)] animate-pulse" />
              </div>

              {/* Before Image (Foreground overlay with clipping width) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-tr from-neutral-800 to-neutral-950 flex items-center justify-center border-r border-white/20"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* SVG mock for Before state: dull, dry skin */}
                <div
                  className="text-center p-8 space-y-3 z-10"
                  style={{ width: containerRef.current?.getBoundingClientRect().width || 550 }}
                >
                  <span className="font-serif text-3xl md:text-4xl text-neutral-400 tracking-wide font-light block">
                    Dull & Dehydrated
                  </span>
                  <span className="text-[10px] tracking-widest text-neutral-400 font-semibold bg-neutral-900/60 border border-neutral-800/60 px-3 py-1 rounded-full">
                    DAY 0
                  </span>
                </div>
              </div>

              {/* Divider Bar & Handle */}
              <div
                className="absolute inset-y-0 z-30 w-0.5 bg-white pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-neutral-950 flex items-center justify-center shadow-lg font-sans font-bold text-xs">
                  ↔
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
