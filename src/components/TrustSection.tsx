import React from 'react';
import { ShieldCheck, Truck, Leaf, Headphones } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    {
      icon: ShieldCheck,
      title: 'SLTDA Certified',
      subtitle: 'Official Sri Lanka Tourism Development Authority License #TL/2026/0942.'
    },
    {
      icon: Truck,
      title: 'Insured Fleet',
      subtitle: 'Luxury air-conditioned vehicles with full insurance & accessibility options.'
    },
    {
      icon: Leaf,
      title: '100% Sustainable',
      subtitle: 'Carbon-offset travel supporting local island wildlife & communities.'
    },
    {
      icon: Headphones,
      title: '24/7 Concierge',
      subtitle: 'Live multi-lingual safety concierge reachable on WhatsApp anytime.'
    }
  ];

  return (
    <section className="bg-[#002117] text-white py-12 px-margin-desktop border-y border-[#005f48]/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-[#005f48]/20 border border-[#79d8b7]/20">
                <div className="p-3 rounded-xl bg-[#005f48] text-[#79d8b7] shrink-0 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-white">
                    {point.title}
                  </h4>
                  <p className="text-xs text-[#dde4e6] font-sans mt-1 leading-relaxed">
                    {point.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
