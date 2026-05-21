import { Stethoscope, Heart, Shield, Droplets, Flag } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    { icon: Stethoscope, label: "Dermatologist Formulated" },
    { icon: Heart, label: "Cruelty Free" },
    { icon: Shield, label: "No Parabens" },
    { icon: Droplets, label: "No Sulfates" },
    { icon: Flag, label: "Made in India" }
  ];

  return (
    <section className="bg-white py-[60px] border-t border-b border-brand-lightgrey">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center max-w-[900px] mx-auto gap-y-10 gap-x-6">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center gap-3 w-[120px] lg:w-auto">
                <badge.icon size={40} className="text-brand-teal" strokeWidth={1.5} />
                <span className="font-body text-[13px] font-medium text-brand-charcoal text-center leading-tight">
                  {badge.label}
                </span>
              </div>
              
              {/* Divider - hidden on mobile, visible on md+ */}
              {index !== badges.length - 1 && (
                <div className="hidden md:block w-[1px] h-10 bg-brand-lightgrey ml-[40px] lg:ml-[60px] self-center" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
