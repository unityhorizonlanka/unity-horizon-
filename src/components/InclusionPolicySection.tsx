import React from 'react';
import { ShieldCheck, Heart, UserCheck, Accessibility, ArrowRight } from 'lucide-react';

interface InclusionPolicySectionProps {
  onOpenPolicyModal: () => void;
}

export const InclusionPolicySection: React.FC<InclusionPolicySectionProps> = ({
  onOpenPolicyModal,
}) => {
  const policyPillars = [
    {
      icon: Heart,
      title: 'LGBTQ+ Affirming',
      description: 'Zero judgment. Vetted inclusive boutique lodgings and respectful private chauffeurs across all regions.'
    },
    {
      icon: UserCheck,
      title: 'Solo Female Safe',
      description: 'Fully vetted drivers, 24/7 GPS tracking support, and direct contact lines to female travel advisors.'
    },
    {
      icon: Accessibility,
      title: 'Universal Accessibility',
      description: 'Wheelchair-accessible luxury vans, step-free lodgings, and trained assistance for diverse physical needs.'
    },
    {
      icon: ShieldCheck,
      title: 'Cultural & Pluralistic Unity',
      description: 'Celebrating Sri Lanka’s Sinhala, Tamil, Muslim, and Burghers heritage with respectful community partnerships.'
    }
  ];

  return (
    <section id="safety" className="py-section-padding bg-[#f4fafd] px-margin-desktop">
      <div className="max-w-7xl mx-auto">
        
        <div className="bg-gradient-to-br from-[#002117] via-[#005f48] to-[#002117] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden border border-[#79d8b7]/30">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#79d8b7]/30">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#79d8b7] bg-[#002117]/80 px-3 py-1 rounded-full border border-[#79d8b7]/30 inline-block mb-3">
                Safety, Dignity & Hospitality
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
                A Safe Space for Every Traveler
              </h2>
            </div>

            <button
              onClick={onOpenPolicyModal}
              className="bg-[#79d8b7] hover:bg-[#95f5d2] text-[#002117] px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
            >
              READ OUR FULL INCLUSION POLICY
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {policyPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="bg-[#002117]/60 backdrop-blur-md p-6 rounded-2xl border border-[#79d8b7]/20 flex flex-col justify-between hover:border-[#79d8b7]/50 transition-colors">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#005f48] text-[#79d8b7] flex items-center justify-center mb-4 shadow-sm border border-[#79d8b7]/30">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#dde4e6] font-sans leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-[#79d8b7] font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Standard
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
