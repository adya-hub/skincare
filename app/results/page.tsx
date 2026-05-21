'use client';

import { motion } from 'framer-motion';
import { Stethoscope, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const STATS = [
  { value: '94%', label: 'reported visibly clearer skin', sub: 'in consumer study' },
  { value: '89%', label: 'noticed reduced pore appearance', sub: 'in consumer study' },
  { value: '97%', label: 'saw improved skin glow', sub: 'in consumer study' },
  { value: '4 Weeks', label: 'average time to visible results', sub: 'in consumer study' },
];

const BEFORE_AFTER = [
  { result: 'Noticeably clearer skin, reduced pore appearance', desc: 'Oily skin, daily use morning & night' },
  { result: 'Brightened complexion, even skin tone', desc: 'Combination skin, used with moisturiser' },
  { result: 'Smoother texture, reduced blackheads', desc: 'Acne-prone skin, paired with sunscreen' },
];

const TIMELINE = [
  { week: 1, label: 'Week 1', desc: 'Initial cleanse — skin adjusting to actives' },
  { week: 2, label: 'Week 2', desc: 'Pores appear less congested' },
  { week: 3, label: 'Week 3', desc: 'Visible reduction in dullness and uneven tone' },
  { week: 4, label: 'Week 4', desc: 'Noticeably clearer, smoother, glowing skin' },
];

export default function ResultsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy py-24 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-3xl mx-auto px-4">
          <p className="tag-label text-brand-teal mb-4 tracking-widest">CLINICAL RESULTS</p>
          <h1 className="font-display text-[52px] lg:text-[64px] text-white font-medium leading-tight mb-6">
            The Numbers Don&apos;t Lie
          </h1>
          <p className="font-body text-[16px] text-white/60 max-w-xl mx-auto leading-relaxed">
            Independent consumer perception study. 200 participants. 4 weeks.
          </p>
        </motion.div>
      </section>

      {/* Big Stats Row */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-0">
            {STATS.map((stat, i) => (
              <motion.div key={stat.value} variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex-1 text-center relative"
              >
                {/* Divider (not on first) */}
                {i > 0 && (
                  <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-20 bg-brand-lightgrey" />
                )}
                <p className="font-display text-[64px] lg:text-[80px] text-brand-teal font-medium leading-none mb-3">
                  {stat.value}
                </p>
                <p className="font-body text-[15px] text-brand-grey mb-1">{stat.label}</p>
                <p className="font-body text-[11px] text-brand-grey/50">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="bg-brand-cream py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="font-display text-[48px] text-brand-charcoal font-medium mb-4">See the Transformation</h2>
            <p className="font-body text-[15px] text-brand-grey">Real users. Real results. No filters.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BEFORE_AFTER.map((item, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-card shadow-card overflow-hidden"
              >
                <div className="flex">
                  {/* Before */}
                  <div className="flex-1">
                    <p className="tag-label text-brand-grey text-center py-2">BEFORE</p>
                    <div className="bg-brand-lightgrey aspect-square flex items-center justify-center">
                      <span className="font-body text-[13px] text-brand-grey">Week 0</span>
                    </div>
                  </div>
                  {/* After */}
                  <div className="flex-1">
                    <p className="tag-label text-brand-teal text-center py-2">AFTER</p>
                    <div className="bg-ingredient-teal aspect-square flex items-center justify-center">
                      <span className="font-body text-[13px] text-brand-teal">Week 4</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-body text-[14px] font-medium text-brand-charcoal mb-1">Week 4 Results</p>
                  <p className="font-body text-[13px] text-brand-grey leading-relaxed">{item.result}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-brand-navy py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-[48px] text-white text-center font-medium mb-16">
            Week by Week Journey
          </motion.h2>

          {/* Desktop horizontal timeline */}
          <div className="hidden sm:flex items-start justify-between relative">
            {/* Connecting line */}
            <div className="absolute top-[30px] left-[60px] right-[60px] h-px bg-white/20" />

            {TIMELINE.map((step, i) => (
              <motion.div key={step.week} variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center relative z-10 flex-1"
              >
                <div className="w-[60px] h-[60px] rounded-full bg-brand-teal text-white font-display text-[24px] font-medium flex items-center justify-center mb-4">
                  {step.week}
                </div>
                <p className="font-body text-[13px] text-white font-medium mb-2">{step.label}</p>
                <p className="font-body text-[13px] text-white/60 max-w-[160px] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile vertical timeline */}
          <div className="sm:hidden flex flex-col gap-8">
            {TIMELINE.map((step, i) => (
              <motion.div key={step.week} variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true }} className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-brand-teal text-white font-display text-[20px] font-medium flex items-center justify-center flex-shrink-0">
                  {step.week}
                </div>
                <div>
                  <p className="font-body text-[14px] text-white font-medium mb-1">{step.label}</p>
                  <p className="font-body text-[13px] text-white/60 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dermatologist Quote */}
      <section className="bg-brand-cream py-20">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-card shadow-card p-8 lg:p-10 text-center">
            <div className="w-16 h-16 bg-ingredient-teal rounded-full flex items-center justify-center mx-auto mb-6">
              <Stethoscope size={32} className="text-brand-teal" />
            </div>
            <blockquote className="font-display text-[24px] lg:text-[28px] text-brand-charcoal italic leading-relaxed mb-6 font-medium">
              &ldquo;The combination of Glycolic and Salicylic Acid at these concentrations is well-established in
              dermatology for improving skin clarity and texture.&rdquo;
            </blockquote>
            <p className="font-body text-[16px] font-semibold text-brand-navy">Dr. Priya Mehta</p>
            <p className="font-body text-[13px] text-brand-grey">Consultant Dermatologist</p>
            <p className="font-body text-[12px] text-brand-grey/70">MD, DVD — 15 years experience</p>
          </div>
        </motion.div>
      </section>

      {/* Reviews CTA */}
      <section className="bg-brand-navy py-16 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="fill-brand-teal text-brand-teal" />
            ))}
          </div>
          <h2 className="font-display text-[36px] lg:text-[40px] text-white font-medium mb-6">
            4.8★ Average Rating from 847 Reviews
          </h2>
          <Link href="/shop"
            className="inline-flex items-center gap-2 bg-white text-brand-navy rounded-pill px-8 py-3.5 font-body text-[15px] font-medium hover:shadow-btn transition-shadow min-h-[44px]">
            Shop Now <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
