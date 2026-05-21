'use client';

export default function HowToUse() {
  const steps = [
    { num: 1, title: 'Wet Face', desc: 'Splash with lukewarm water' },
    { num: 2, title: 'Apply Face Wash', desc: 'Dime-sized amount' },
    { num: 3, title: 'Massage 60s', desc: 'Gentle circular motions' },
    { num: 4, title: 'Rinse Thoroughly', desc: 'Remove all residue' },
    { num: 5, title: 'Pat Dry', desc: 'Use a soft clean towel' }
  ];

  return (
    <section className="bg-brand-cream py-[60px] lg:py-[100px]">
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="tag-label text-brand-teal mb-4">HOW TO USE</span>
          <h2 className="font-display text-[42px] lg:text-[52px] text-brand-charcoal leading-[1.1]">
            Your Daily Ritual
          </h2>
        </div>

        {/* STEPS - Desktop (Horizontal with lines) */}
        <div className="max-w-[900px] mx-auto hidden md:flex items-start">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 flex flex-col items-center relative">
              {/* Line connector */}
              {index !== steps.length - 1 && (
                <div className="absolute top-[30px] left-[50%] w-full h-[1px] border-t border-dashed border-brand-lightgrey z-0" />
              )}
              
              {/* Circle */}
              <div className="w-[60px] h-[60px] rounded-full bg-brand-navy text-white font-display text-[24px] font-medium flex items-center justify-center z-10 shadow-sm relative">
                {step.num}
              </div>
              
              {/* Text */}
              <h3 className="font-body text-[14px] font-medium text-brand-charcoal mt-4 whitespace-nowrap">
                {step.title}
              </h3>
              <p className="font-body text-[12px] text-brand-grey mt-1 max-w-[100px] text-center leading-tight">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* STEPS - Mobile (Vertical list) */}
        <div className="md:hidden flex flex-col items-center gap-8 max-w-[300px] mx-auto relative">
          {/* Vertical dashed line */}
          <div className="absolute top-[30px] bottom-[30px] left-[30px] w-[1px] border-l border-dashed border-brand-lightgrey z-0" />
          
          {steps.map((step, index) => (
            <div key={index} className="flex w-full items-center relative z-10 gap-6">
              <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-brand-navy text-white font-display text-[24px] font-medium flex items-center justify-center shadow-sm">
                {step.num}
              </div>
              <div>
                <h3 className="font-body text-[16px] font-medium text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="font-body text-[13px] text-brand-grey mt-1">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PRODUCT IMAGE (Optional) */}
        <div className="mt-16 flex justify-center">
          <div className="relative w-[200px] h-[200px]">
            <img 
              src="https://placehold.co/400x400/transparent/1c1c1e?text=Face+Wash+Bottle" 
              alt="KYNARAA Face Wash"
              className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
