import React, { useState } from 'react';
import { TourPackage } from '../types';
import { Clock, CheckCircle2, ArrowRight, Calendar, Sparkles, MapPin } from 'lucide-react';

interface TourPackagesSectionProps {
  packages: TourPackage[];
  onSelectPackage: (pkg: TourPackage) => void;
  onBookPackage: (packageId: string) => void;
}

export const TourPackagesSection: React.FC<TourPackagesSectionProps> = ({
  packages,
  onSelectPackage,
  onBookPackage,
}) => {
  const [filter, setFilter] = useState<'all' | 'trending' | 'signature'>('all');

  const filteredPackages = packages.filter((pkg) => {
    if (filter === 'all') return true;
    if (filter === 'trending') return pkg.category === 'trending';
    if (filter === 'signature') return pkg.isSignature;
    return true;
  });

  return (
    <section id="packages" className="py-section-padding bg-[#f4fafd] px-margin-desktop">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005f48] bg-[#95f5d2]/40 px-3 py-1 rounded-full border border-[#005f48]/20 inline-block mb-3">
              Curated Journeys
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#161d1f] tracking-tight">
              Trending Tour Packages
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-[#e8eff1] p-1.5 rounded-full border border-[#bdc9c2]/40 self-start md:self-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-[#005f48] text-white shadow-sm'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              All Packages ({packages.length})
            </button>
            <button
              onClick={() => setFilter('trending')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                filter === 'trending'
                  ? 'bg-[#005f48] text-white shadow-sm'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              Trending Tours
            </button>
            <button
              onClick={() => setFilter('signature')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                filter === 'signature'
                  ? 'bg-[#005f48] text-white shadow-sm'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              Signature Experience
            </button>
          </div>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group bg-[#ffffff] rounded-2xl border border-[#bdc9c2]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image & Duration Badge */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#e8eff1]">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Duration Badge */}
                  <div className="absolute top-4 left-4 bg-[#002117]/85 backdrop-blur-md text-[#95f5d2] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-[#79d8b7]/30 flex items-center gap-1.5 shadow-md">
                    <Clock className="w-3.5 h-3.5 text-[#79d8b7]" />
                    {pkg.duration}
                  </div>

                  {/* Signature Tag if applicable */}
                  {pkg.isSignature && (
                    <div className="absolute top-4 right-4 bg-[#005f48] text-[#ffffff] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-3.5 h-3.5 text-[#95f5d2]" />
                      Signature Package
                    </div>
                  )}

                  {/* Bottom Image Overlay Title */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs text-[#95f5d2] font-semibold uppercase tracking-wider flex items-center gap-1 mb-1">
                      <MapPin className="w-3 h-3 text-[#79d8b7]" /> Sri Lanka Private Tour
                    </span>
                    <h3 className="font-serif text-2xl font-bold leading-tight drop-shadow-sm">
                      {pkg.title}
                    </h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6">
                  <p className="text-sm text-[#3e4944] font-sans leading-relaxed mb-4">
                    {pkg.shortDescription}
                  </p>

                  {/* Highlights List */}
                  <div className="mb-6 bg-[#eef5f7] p-4 rounded-xl border border-[#e2e9ec]">
                    <span className="text-xs font-bold uppercase text-[#005f48] tracking-wider block mb-2">
                      Key Journey Highlights
                    </span>
                    <ul className="space-y-2">
                      {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                        <li key={idx} className="text-xs text-[#161d1f] flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer: CTAs */}
              <div className="p-6 pt-0 border-t border-[#e2e9ec] mt-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  onClick={() => onSelectPackage(pkg)}
                  className="flex-1 sm:flex-none border border-[#005f48] text-[#005f48] hover:bg-[#005f48] hover:text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  View Itinerary
                </button>

                <button
                  onClick={() => onBookPackage(pkg.id)}
                  className="flex-1 sm:flex-none bg-[#005f48] hover:bg-[#007a5e] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Book
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
