'use client';

import { Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReviewsSection() {
  const ratings = [
    { stars: 5, percent: 78 },
    { stars: 4, percent: 15 },
    { stars: 3, percent: 5 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Priya S.',
      date: 'March 2025',
      title: 'Completely cleared my texture',
      body: 'I have tried everything for my closed comedones and this is the only face wash that worked without stripping my skin. The 4 week claim is real.',
      rating: 5,
      verified: true
    },
    {
      id: 2,
      name: 'Ananya R.',
      date: 'February 2025',
      title: 'Gentle but effective',
      body: 'Love the ingredients! Glycolic and salicylic acid usually dry me out, but the green tea and vitamin E keep my skin so calm. My new holy grail.',
      rating: 5,
      verified: true
    },
    {
      id: 3,
      name: 'Megha V.',
      date: 'January 2025',
      title: 'Noticeable glow',
      body: 'Been using this for a month. My pores look smaller and my overall complexion is much brighter. Only giving 4 stars because it goes out of stock quickly!',
      rating: 4,
      verified: true
    }
  ];

  return (
    <section className="bg-brand-cream py-[100px]">
      <div className="container mx-auto px-4">
        
        {/* HEADER */}
        <div className="text-center flex flex-col items-center">
          <span className="tag-label text-brand-teal mb-4">REAL RESULTS</span>
          <h2 className="font-display text-[56px] lg:text-[72px] text-brand-navy leading-none mb-4">
            4.8 <span className="text-[32px] lg:text-[40px]">out of 5</span>
          </h2>
          <div className="flex items-center gap-1.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} className="fill-brand-teal text-brand-teal" />
            ))}
          </div>
          <p className="font-body text-[14px] text-brand-grey mt-2">
            Based on 847 verified reviews
          </p>
        </div>

        {/* PROGRESS BARS */}
        <div className="max-w-[360px] mx-auto mt-10 mb-16 space-y-3">
          {ratings.map((row) => (
            <div key={row.stars} className="flex items-center gap-3">
              <span className="font-body text-[13px] text-brand-grey w-6 text-right">
                {row.stars}★
              </span>
              <div className="flex-1 h-2 rounded-full bg-brand-lightgrey overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${row.percent}%` }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute top-0 left-0 bottom-0 bg-brand-teal rounded-full"
                />
              </div>
              <span className="font-body text-[13px] text-brand-grey w-8 text-right">
                {row.percent}%
              </span>
            </div>
          ))}
        </div>

        {/* REVIEW CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(review => (
            <div key={review.id} className="bg-white rounded-card p-6 shadow-card flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-1 text-brand-teal">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-brand-teal" />
                  ))}
                </div>
                {review.verified && (
                  <div className="bg-badge-greenbg text-badge-greentext rounded-pill px-3 py-1 flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    <span className="tag-label text-[10px]">Verified Purchase</span>
                  </div>
                )}
              </div>
              
              <h3 className="font-body text-[15px] font-semibold text-brand-charcoal mb-2 mt-3">
                "{review.title}"
              </h3>
              <p className="font-body text-[14px] text-brand-grey leading-[1.7] mb-4 flex-1">
                {review.body}
              </p>
              
              <div className="h-[1px] bg-brand-lightgrey mb-4" />
              
              <div className="flex justify-between items-center">
                <span className="font-body text-[13px] font-medium text-brand-charcoal">
                  {review.name}
                </span>
                <span className="font-body text-[12px] text-brand-grey">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* LOAD MORE */}
        <div className="mt-12 flex justify-center">
          <button className="border border-brand-navy rounded-pill px-8 py-3.5 font-body text-[14px] font-medium text-brand-navy hover:bg-brand-navy hover:text-white transition-all duration-300">
            Read More Reviews
          </button>
        </div>

      </div>
    </section>
  );
}
