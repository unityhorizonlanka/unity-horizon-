import React from 'react';
import { TourPackage } from '../types';
import { Sparkles, ShieldCheck, Heart, Users, ArrowRight, Check } from 'lucide-react';

interface SignaturePackageSectionProps {
  signaturePackage: TourPackage;
  onSelectPackage: (pkg: TourPackage) => void;
  onBookPackage: (packageId: string) => void;
}

export const SignaturePackageSection: React.FC<SignaturePackageSectionProps> = ({
  signaturePackage,
  onSelectPackage,
  onBookPackage,
}) => {
  return (
    <section className="py-section-padding bg-[#002117] text-white px-margin-desktop relative overflow-hidden">
      
      {/* Background Decorative Gradient Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#005f48]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#79d8b7]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            <div className="inline-flex items-center gap-2 bg-[#005f48] text-[#95f5d2] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-[#79d8b7]/30 mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#79d8b7]" />
              Flagship Signature Experience
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {signaturePackage.title}
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#dde4e6] font-sans leading-relaxed">
              {signaturePackage.fullDescription}
            </p>

            {/* Badges List */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {signaturePackage.inclusiveBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="bg-[#005f48]/80 text-[#95f5d2] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#79d8b7]/30 flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#79d8b7]" />
                  {badge}
                </span>
              ))}
            </div>

            {/* Highlights List */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {signaturePackage.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-[#005f48]/30 p-3 rounded-xl border border-[#79d8b7]/20">
                  <div className="w-5 h-5 rounded-full bg-[#79d8b7] text-[#002117] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 font-bold" />
                  </div>
                  <span className="text-xs text-[#f4fafd] font-medium leading-snug">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => onSelectPackage(signaturePackage)}
                className="bg-[#79d8b7] hover:bg-[#95f5d2] text-[#002117] px-8 py-3.5 rounded-full font-sans font-bold text-xs uppercase tracking-widest shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                VIEW ITINERARY
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onBookPackage(signaturePackage.id)}
                className="bg-[#005f48] hover:bg-[#007a5e] text-white px-8 py-3.5 rounded-full font-sans font-bold text-xs uppercase tracking-widest border border-[#79d8b7]/40 shadow-md transition-all flex items-center justify-center"
              >
                Reserve
              </button>
            </div>

          </div>

          {/* Right Column Featured Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#79d8b7]/40 shadow-2xl group">
              <img
                src={signaturePackage.image}
                alt={signaturePackage.title}
                className="w-full h-[450px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002117] via-transparent to-transparent opacity-60" />

              {/* Verified Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#002117]/90 backdrop-blur-md p-4 rounded-2xl border border-[#79d8b7]/40 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#005f48] text-[#79d8b7] flex items-center justify-center shrink-0 border border-[#79d8b7]/40">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">
                    Inclusive Excellence Certified
                  </h4>
                  <p className="text-xs text-[#dde4e6] font-light">
                    Tested safe routes, vetted hotels, and respectful private chauffeurs.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
