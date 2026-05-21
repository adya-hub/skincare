'use client';

import { Droplets, Leaf, Shield, Star } from 'lucide-react';

export default function IngredientSpotlight() {
  const cards = [
    {
      name: "Glycolic Acid",
      role: "AHA Exfoliant",
      description: "Gently dissolves dead skin cells, revealing brighter, smoother skin underneath.",
      benefit: "Brighter Skin",
      bgColor: "bg-[#2D7D8F]/15",
      iconBg: "bg-[#2D7D8F]/25",
      icon: Droplets
    },
    {
      name: "Salicylic Acid",
      role: "Pore Cleanser",
      description: "Oil-soluble acid that penetrates deep into pores to dissolve excess sebum and debris.",
      benefit: "Clearer Pores",
      bgColor: "bg-[#4A7C59]/15",
      iconBg: "bg-[#4A7C59]/25",
      icon: Leaf
    },
    {
      name: "Green Tea Extract",
      role: "Antioxidant Shield",
      description: "Rich in EGCG, neutralizes free radicals and reduces inflammation for calm skin.",
      benefit: "Calm Skin",
      bgColor: "bg-[#4A7C59]/10",
      iconBg: "bg-[#4A7C59]/25",
      icon: Shield
    },
    {
      name: "Vitamin E Acetate",
      role: "Deep Nourishment",
      description: "Strengthens the skin barrier and provides lasting hydration after every cleanse.",
      benefit: "Nourished Skin",
      bgColor: "bg-[#2D7D8F]/10",
      iconBg: "bg-[#2D7D8F]/25",
      icon: Star
    }
  ];

  return (
    <section className="bg-brand-navy py-[60px] lg:py-[100px] overflow-hidden">
      <div className="container mx-auto px-4 text-center flex flex-col items-center mb-12">
        <span className="tag-label text-brand-teal mb-4">WHAT'S INSIDE</span>
        <h2 className="font-display text-[42px] lg:text-[52px] text-white leading-[1.1] mb-4">
          Every Ingredient Has a Purpose
        </h2>
        <p className="font-body text-[15px] text-white/60">
          No fillers. No fluff. Just science.
        </p>
      </div>

      {/* Horizontal scroll container */}
      <div className="flex gap-6 px-[5vw] overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-8">
        {cards.map((card, idx) => (
          <div 
            key={idx} 
            className={`flex-shrink-0 w-[280px] snap-center ${card.bgColor} border border-white/5 rounded-card px-7 py-8 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 ease-out`}
          >
            <div className={`w-[60px] h-[60px] rounded-full ${card.iconBg} flex items-center justify-center mb-5`}>
              <card.icon size={24} className="text-white" strokeWidth={1.5} />
            </div>
            
            <h3 className="font-display text-[26px] text-white font-medium mb-1">
              {card.name}
            </h3>
            
            <p className="tag-label text-brand-teal mb-4">
              {card.role}
            </p>
            
            <div className="w-full h-[1px] bg-white/5 mb-4" />
            
            <p className="font-body text-[14px] text-white/60 leading-[1.7] mb-6">
              {card.description}
            </p>
            
            <div className="border border-brand-teal/40 rounded-pill px-4 py-1.5 w-fit">
              <span className="tag-label text-brand-teal">
                {card.benefit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
