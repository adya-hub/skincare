'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

const CATEGORIES = ['All', 'Ingredients', 'Skincare Tips', 'Routines', 'Science', 'Brand News'];

const BLOG_POSTS = [
  {
    title: 'How to Build a Simple 3-Step Skincare Routine',
    category: 'Routines',
    excerpt: 'You don\'t need 10 products for great skin. Here\'s how to build a routine that actually works with just three essentials.',
    readTime: '4 min read',
    date: 'March 20, 2025',
  },
  {
    title: 'Understanding AHAs and BHAs: A Complete Guide',
    category: 'Ingredients',
    excerpt: 'Chemical exfoliants can transform your skin — but only if you use the right one. Learn the difference between AHAs and BHAs.',
    readTime: '6 min read',
    date: 'March 12, 2025',
  },
  {
    title: 'Why pH Balance Matters in Your Face Wash',
    category: 'Science',
    excerpt: 'Your skin\'s acid mantle has a pH of 4.5–5.5. Using a face wash outside this range can compromise your skin barrier.',
    readTime: '3 min read',
    date: 'March 5, 2025',
  },
  {
    title: 'Morning vs Night Skincare: What Your Skin Needs',
    category: 'Skincare Tips',
    excerpt: 'Your skin has different needs depending on the time of day. Here\'s how to optimise your AM and PM routines.',
    readTime: '5 min read',
    date: 'February 28, 2025',
  },
  {
    title: 'Green Tea in Skincare: More Than Just Antioxidants',
    category: 'Ingredients',
    excerpt: 'Green tea extract is one of the most studied botanical ingredients. Discover why it\'s a cornerstone of modern formulations.',
    readTime: '4 min read',
    date: 'February 18, 2025',
  },
  {
    title: 'Introducing KYNARAA: Our Formulation Story',
    category: 'Brand News',
    excerpt: '18 months of research. 40+ formulation attempts. Here\'s how we built a face wash that actually delivers on its promises.',
    readTime: '7 min read',
    date: 'February 1, 2025',
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');

  const filtered = activeCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy py-20 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-3xl mx-auto px-4">
          <p className="tag-label text-brand-teal mb-4 tracking-widest">KYNARAA JOURNAL</p>
          <h1 className="font-display text-[52px] lg:text-[64px] text-white font-medium leading-tight">
            Skin Knowledge Worth Having
          </h1>
        </motion.div>
      </section>

      {/* Featured Post */}
      <section className="bg-brand-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-10 items-center">
            {/* Image */}
            <div className="flex-1 w-full">
              <div className="bg-ingredient-teal rounded-card aspect-video flex items-center justify-center">
                <span className="font-body text-brand-teal text-[15px]">Featured Article Image</span>
              </div>
            </div>
            {/* Content */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex gap-3 mb-4">
                <span className="tag-label bg-brand-teal text-white rounded-pill px-3 py-1">FEATURED</span>
                <span className="tag-label text-brand-teal">INGREDIENTS</span>
              </div>
              <h2 className="font-display text-[32px] lg:text-[40px] text-brand-charcoal font-medium leading-tight mb-4">
                Glycolic Acid vs Salicylic Acid: Which One Is Right for Your Skin?
              </h2>
              <p className="font-body text-[15px] text-brand-grey leading-relaxed mb-6">
                Both are proven exfoliating actives, but they work in very different ways. Here is everything
                you need to know before choosing.
              </p>
              <p className="font-body text-[13px] text-brand-grey mb-6">5 min read · March 15, 2025</p>
              <Link href="#" className="inline-flex items-center gap-2 text-brand-teal font-body text-[14px] font-medium hover:underline">
                Read Article <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-brand-cream pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`font-body text-[13px] px-4 py-2 rounded-pill transition-colors min-h-[36px] ${
                  activeCategory === cat
                    ? 'bg-brand-navy text-white'
                    : 'bg-white text-brand-charcoal hover:bg-brand-lightgrey border border-brand-lightgrey'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <motion.article key={post.title} variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: '-60px' }} transition={{ delay: (i % 3) * 0.1 }}
                className="bg-white rounded-card shadow-card overflow-hidden group hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Image placeholder */}
                <div className="aspect-video bg-ingredient-teal flex items-center justify-center flex-shrink-0">
                  <span className="font-body text-brand-teal text-[13px]">Article Image</span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="tag-label text-brand-teal mb-2">{post.category.toUpperCase()}</p>
                  <h3 className="font-display text-[22px] text-brand-charcoal font-medium line-clamp-2 mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="font-body text-[14px] text-brand-grey line-clamp-3 leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="font-body text-[12px] text-brand-grey">{post.readTime}</span>
                    <ArrowRight size={16} className="text-brand-teal" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-brand-cream pb-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="bg-brand-navy rounded-card p-8 lg:p-10 text-center">
            <h3 className="font-display text-[32px] lg:text-[36px] text-white font-medium mb-3 leading-tight">
              Get Skincare Knowledge Delivered Weekly
            </h3>
            <p className="font-body text-[14px] text-white/60 mb-6">
              No spam. Just useful, dermatologist-backed tips.
            </p>
            <form onSubmit={e => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/20 rounded-pill px-5 py-3 text-white placeholder-white/40 font-body text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-teal/40 min-h-[44px]"
              />
              <button type="submit"
                className="bg-white text-brand-navy rounded-pill px-6 py-3 font-body text-[14px] font-medium hover:shadow-btn transition-shadow min-h-[44px] whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
