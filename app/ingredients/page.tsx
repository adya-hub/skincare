'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, X as XIcon, Leaf, Droplets, Sun, Shield } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const INGREDIENTS = [
  {
    icon: Droplets,
    shortName: 'Glycolic Acid',
    concentration: '2% AHA',
    fullName: 'Glycolic Acid — 2% AHA Exfoliant',
    whatItIs: 'An alpha-hydroxy acid derived from sugarcane that works by dissolving the bonds between dead skin cells, allowing them to shed more easily for a smoother, more radiant complexion.',
    benefits: ['Resurfaces dull skin', 'Reduces dark spots', 'Improves skin texture', 'Boosts radiance'],
    skinTypes: ['Oily', 'Combination', 'Normal'],
    bg: 'bg-ingredient-teal',
  },
  {
    icon: Shield,
    shortName: 'Salicylic Acid',
    concentration: '1% BHA',
    fullName: 'Salicylic Acid — BHA Pore Cleanser',
    whatItIs: 'A beta-hydroxy acid that is oil-soluble, allowing it to penetrate deep into pores to dissolve excess sebum and debris that cause congestion and breakouts.',
    benefits: ['Unclogs pores', 'Reduces blackheads', 'Controls excess oil', 'Prevents breakouts'],
    skinTypes: ['Oily', 'Acne-prone', 'Combination'],
    bg: 'bg-ingredient-green',
  },
  {
    icon: Leaf,
    shortName: 'Green Tea',
    concentration: 'Antioxidant',
    fullName: 'Green Tea Extract — Antioxidant Shield',
    whatItIs: 'Rich in polyphenols and EGCG, green tea extract is one of the most powerful plant-derived antioxidants in skincare science, offering broad-spectrum environmental protection.',
    benefits: ['Neutralizes free radicals', 'Reduces inflammation', 'Soothes irritation', 'Protects from environmental damage'],
    skinTypes: ['All skin types', 'Sensitive'],
    bg: 'bg-ingredient-peach',
  },
  {
    icon: Sun,
    shortName: 'Vitamin E',
    concentration: 'Barrier Repair',
    fullName: 'Vitamin E Acetate — Barrier Nourishment',
    whatItIs: 'A stable form of Vitamin E that strengthens the skin barrier, seals in moisture, and protects against oxidative stress caused by pollution and UV exposure.',
    benefits: ['Strengthens skin barrier', 'Seals in moisture', 'Reduces dryness', 'Soothes post-cleanse tightness'],
    skinTypes: ['Dry', 'Normal', 'Sensitive'],
    bg: 'bg-ingredient-yellow',
  },
];

const NEVER_USE = [
  { name: 'Parabens', reason: 'Potential hormone disruptors' },
  { name: 'Sulfates (SLS/SLES)', reason: 'Strips natural skin oils' },
  { name: 'Artificial Fragrances', reason: 'Common irritant and allergen' },
  { name: 'Mineral Oil', reason: 'Clogs pores and blocks skin breathing' },
  { name: 'Formaldehyde', reason: 'Toxic preservative' },
  { name: 'Phthalates', reason: 'Harmful to skin microbiome' },
];

export default function IngredientsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy py-24 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-3xl mx-auto px-4">
          <p className="tag-label text-brand-teal mb-4 tracking-widest">WHAT'S INSIDE</p>
          <h1 className="font-display text-[52px] lg:text-[64px] text-white font-medium leading-tight mb-6">
            Every Ingredient. Every Purpose.
          </h1>
          <p className="font-body text-[16px] text-white/60 max-w-2xl mx-auto leading-relaxed">
            We believe in complete transparency. Here is exactly what goes into KYNARAA and why.
          </p>
        </motion.div>
      </section>

      {/* Philosophy Strip */}
      <section className="bg-brand-teal/10 border-y border-brand-teal/20 py-10">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: Shield, label: 'No Fillers', desc: 'Every ingredient earns its place' },
            { icon: XIcon, label: 'No Harmful Chemicals', desc: 'Clean formulations, always' },
            { icon: CheckCircle2, label: '100% Transparency', desc: 'Full ingredient disclosure' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <Icon size={32} className="text-brand-teal" />
              <p className="font-body text-[16px] font-600 text-brand-charcoal">{label}</p>
              <p className="font-body text-[13px] text-brand-grey">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Ingredients */}
      <section className="bg-brand-cream py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-[48px] text-brand-charcoal text-center mb-16 font-medium">
            Key Active Ingredients
          </motion.h2>

          {INGREDIENTS.map(({ icon: Icon, shortName, concentration, fullName, whatItIs, benefits, skinTypes, bg }, i) => (
            <motion.div key={shortName} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
              className="bg-white rounded-card shadow-card p-8 lg:p-10 mb-8 flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
              {/* Left */}
              <div className="flex flex-col items-center flex-shrink-0 lg:w-[200px] w-full">
                <div className={`w-40 h-40 ${bg} rounded-full flex items-center justify-center mb-4`}>
                  <Icon size={64} className="text-brand-teal" />
                </div>
                <p className="font-display text-[22px] text-brand-navy text-center font-medium mb-2">{shortName}</p>
                <span className="tag-label bg-badge-tealbg text-badge-tealtext rounded-pill px-3 py-1 text-center">
                  {concentration}
                </span>
              </div>

              {/* Right */}
              <div className="flex-1">
                <p className="tag-label text-brand-teal mb-2">WHAT IT IS</p>
                <h3 className="font-display text-[28px] lg:text-[32px] text-brand-charcoal mb-4 font-medium leading-snug">{fullName}</h3>
                <p className="font-body text-[15px] text-brand-grey leading-relaxed mb-5">{whatItIs}</p>

                <p className="tag-label text-brand-teal mb-3">WHAT IT DOES FOR YOUR SKIN</p>
                <div className="flex flex-col gap-2 mb-5">
                  {benefits.map(b => (
                    <div key={b} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-badge-greenbg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 size={12} className="text-brand-green" />
                      </span>
                      <span className="font-body text-[14px] text-brand-charcoal">{b}</span>
                    </div>
                  ))}
                </div>

                <p className="tag-label text-brand-teal mb-3">SKIN TYPES</p>
                <div className="flex flex-wrap gap-2">
                  {skinTypes.map(s => (
                    <span key={s} className="bg-ingredient-teal rounded-pill px-4 py-1.5 font-body text-[13px] text-brand-teal">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Never Use */}
      <section className="bg-brand-navy py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-[48px] text-white text-center mb-12 font-medium">
            What We Never Put In
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NEVER_USE.map(({ name, reason }) => (
              <motion.div key={name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-card p-6 text-center">
                <XIcon size={28} className="text-brand-teal mx-auto mb-3" />
                <p className="font-body text-[16px] text-white font-medium mb-2">{name}</p>
                <p className="font-body text-[13px] text-white/50">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
