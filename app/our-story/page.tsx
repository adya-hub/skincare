'use client';

import { motion } from 'framer-motion';
import { Shield, Leaf, Heart, ChevronDown } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const STORY_SECTIONS = [
  {
    number: '01',
    heading: 'The Problem We Faced',
    body: 'Struggling with dull, congested skin and finding that most face washes either stripped skin completely or did nothing at all — we knew there had to be a better way. Every product we tried made bold claims, but none delivered what our skin actually needed.',
    imageLabel: 'The Problem',
    bg: 'bg-brand-cream',
    reverse: false,
  },
  {
    number: '02',
    heading: 'The Research',
    body: 'We spent 18 months working with dermatologists to formulate a face wash that actually works. Every ingredient was chosen for a specific reason. Nothing was included without clinical backing. We tested over 40 formulation combinations before we found the one.',
    imageLabel: 'The Research',
    bg: 'bg-white',
    reverse: true,
  },
  {
    number: '03',
    heading: 'The Formula',
    body: 'The result was KYNARAA Skin Rejuvenating Face Wash — a pH-balanced formula with four clinically proven actives that work together to cleanse, exfoliate, and nourish in a single step. No compromise. No fillers.',
    imageLabel: 'The Formula',
    bg: 'bg-brand-cream',
    reverse: false,
  },
];

const VALUES = [
  {
    icon: Shield,
    title: 'Clinical Efficacy',
    desc: 'Every formula is dermatologist tested with measurable, proven results.',
  },
  {
    icon: Leaf,
    title: 'Clean Ingredients',
    desc: 'No harmful chemicals. No unnecessary fillers. Just what your skin actually needs.',
  },
  {
    icon: Heart,
    title: 'Accessible Luxury',
    desc: 'Premium skincare science at a price that makes sense for everyday use.',
  },
];

export default function OurStoryPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="min-h-screen bg-brand-navy flex flex-col items-center justify-center text-center px-4 relative">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-4xl mx-auto">
          <p className="tag-label text-brand-teal mb-5 tracking-widest">OUR STORY</p>
          <h1 className="font-display text-[56px] sm:text-[72px] lg:text-[80px] text-white font-medium leading-[1.0] mb-8">
            Born From a Skin Problem.{' '}
            <br className="hidden sm:block" />
            Built on Science.
          </h1>
        </motion.div>
        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="absolute bottom-10"
        >
          <ChevronDown size={28} className="text-white/40" />
        </motion.div>
      </section>

      {/* Alternating Story Sections */}
      {STORY_SECTIONS.map(({ number, heading, body, imageLabel, bg, reverse }) => (
        <section key={number} className={`${bg} py-20 lg:py-28`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-16 items-center`}>
              {/* Text Side */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="flex-1">
                <span className="font-display text-[100px] lg:text-[120px] text-brand-lightgrey font-medium leading-none select-none block mb-2">
                  {number}
                </span>
                <h2 className="font-display text-[36px] lg:text-[44px] text-brand-charcoal font-medium mb-6 leading-tight">
                  {heading}
                </h2>
                <p className="font-body text-[16px] text-brand-grey leading-relaxed max-w-[520px]">{body}</p>
              </motion.div>

              {/* Image Placeholder */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
                className="flex-1 w-full max-w-[440px]">
                <div className="bg-ingredient-teal rounded-card aspect-square flex items-center justify-center">
                  <span className="font-body text-brand-teal text-[15px]">{imageLabel}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Mission Quote */}
      <section className="bg-brand-navy py-24 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4">
          <blockquote className="font-display text-[36px] lg:text-[48px] text-white italic font-medium leading-tight mb-6">
            "We believe great skin shouldn't require a 10-step routine or a luxury budget."
          </blockquote>
          <p className="font-body text-[14px] text-white/50">— KYNARAA Founders</p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-brand-cream py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-[44px] text-brand-charcoal text-center font-medium mb-12">
            What We Stand For
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="bg-white rounded-card p-8 shadow-card text-center">
                <div className="w-14 h-14 bg-ingredient-teal rounded-full flex items-center justify-center mx-auto mb-5">
                  <Icon size={26} className="text-brand-teal" />
                </div>
                <h3 className="font-display text-[24px] text-brand-charcoal font-medium mb-3">{title}</h3>
                <p className="font-body text-[14px] text-brand-grey leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
