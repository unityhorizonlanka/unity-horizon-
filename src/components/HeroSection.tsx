import React from 'react';
import { Compass, Sparkles, ShieldCheck, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onExplorePackages: () => void;
  onCustomTrip: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplorePackages,
  onCustomTrip,
}) => {
  return (
    <section id="hero" className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPs47DoYNM6ui5TdAZPRWd_ZRcLrMbYGT0p-juinWwhc87zVrQOLre7QyxF7ijSV1kBxPTN0PkN6efupim7Ax-hUOu4ptuAOc64nj0_EbWoDsaE7SGBFDuZxNW3dRelvPGF17kW8LEj6I1hTwo4V2kQxW_Ca9hwlVkcm8P-QuYarvdWFP5M4GrJzMpQddLiptT2q-XmtMicslGW1xVgTEHL2sMO8qsVcIkHPE2NURgUgvHljX7DaWaYnmIR-FTnf5xBZlkUo10QEwK"
          alt="Sigiriya Rock Fortress at Sunrise in Sri Lanka"
          className="w-full h-full object-cover object-center scale-105 animate-fade-in"
        />
        {/* Dark Cinematic Vignette & Gradient for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#002117]/95 via-[#002117]/70 to-[#002117]/40" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#002117]/30 to-[#002117]/80" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Brand Logo Watermark / Emblem Badge */}
        <div className="mb-6 flex flex-col items-center group">
          <div className="relative mb-3">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLtkK16xU14SoqNKwon-rsqnqaqU6EQmpMR1sFmR7gCzm4KNhNwelSJ1iL4IiRIz3sQAD7wxUDfZ-_Xn-2eNxj4HB3w6ew-w-uuIiYz7gvLe-gFWQ1u4IuHId05ee4ks8z_grlDNRHiXzP0Ezlh1YBPdx6Dz-J71rQLpIqJ3kr6DYUi8awamM-dPpLut3rCQ8WQg9ynASyEyOnGpb_uN5UX4VajtevgHX4Jbu4XC8Df_kC0larurwdG1t5to"
              alt="Unity Horizon Lanka Emblem"
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:rotate-6"
            />
            <div className="absolute inset-0 bg-[#79d8b7]/20 rounded-full blur-xl -z-10"></div>
          </div>
          
          <div className="inline-flex items-center gap-2 bg-[#005f48]/80 backdrop-blur-md border border-[#79d8b7]/40 text-[#95f5d2] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest shadow-lg">
            <ShieldCheck className="w-3.5 h-3.5 text-[#79d8b7]" />
            UNITY HORIZON LANKA
          </div>
        </div>

        {/* Main Display Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl drop-shadow-md">
          Experience the Magic of{' '}
          <span className="text-[#79d8b7] font-serif italic underline decoration-[#79d8b7]/40 underline-offset-8">
            Paradise
          </span>
        </h1>

        {/* Description Body */}
        <p className="mt-6 text-base sm:text-xl text-[#dde4e6] max-w-2xl font-sans leading-relaxed drop-shadow-sm font-light">
          Embark on a journey where luxury meets soul. From misty tea trails to golden shores, discover a Sri Lanka that is safe, inclusive, and breathtakingly beautiful.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onExplorePackages}
            className="w-full sm:w-auto bg-[#005f48] hover:bg-[#007a5e] text-white px-8 py-4 rounded-full font-sans font-bold text-sm tracking-widest uppercase shadow-xl hover:shadow-[#005f48]/40 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2 border border-[#79d8b7]/30"
          >
            <Compass className="w-5 h-5 text-[#79d8b7]" />
            EXPLORE PACKAGES
          </button>

          <button
            onClick={onCustomTrip}
            className="w-full sm:w-auto bg-[#002117]/80 hover:bg-[#005f48]/90 backdrop-blur-md text-[#95f5d2] border border-[#79d8b7]/50 px-8 py-4 rounded-full font-sans font-bold text-sm tracking-widest uppercase shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-[#79d8b7]" />
            CUSTOM TRIP
          </button>
        </div>

        {/* Trust pill chips below hero */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-[#e2e9ec]/90">
          <span className="flex items-center gap-1.5 bg-[#002117]/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-[#79d8b7]" /> SLTDA Certified Operator
          </span>
          <span className="flex items-center gap-1.5 bg-[#002117]/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-[#79d8b7]" /> 100% Inclusive & Safe Spaces
          </span>
          <span className="flex items-center gap-1.5 bg-[#002117]/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#79d8b7]" /> Private Luxury Chauffeurs
          </span>
        </div>

      </div>
    </section>
  );
};
