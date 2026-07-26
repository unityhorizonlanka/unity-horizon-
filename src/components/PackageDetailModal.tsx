import React, { useState } from 'react';
import { TourPackage, ItineraryDay } from '../types';
import { X, Clock, MapPin, CheckCircle2, XCircle, Calendar, ShieldCheck, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface PackageDetailModalProps {
  tourPackage: TourPackage | null;
  onClose: () => void;
  onBookNow: (packageId: string) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  tourPackage,
  onClose,
  onBookNow,
}) => {
  if (!tourPackage) return null;

  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const toggleDay = (dayNum: number) => {
    setExpandedDay(expandedDay === dayNum ? null : dayNum);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#ffffff] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-[#bdc9c2]/50 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Hero Banner */}
        <div className="relative h-64 sm:h-80 bg-[#002117] shrink-0">
          <img
            src={tourPackage.image}
            alt={tourPackage.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#002117] via-[#002117]/50 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-[#002117]/80 hover:bg-[#002117] text-white p-2.5 rounded-full border border-white/20 transition-colors shadow-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Duration Badge */}
          <div className="absolute top-4 left-4 bg-[#005f48] text-[#95f5d2] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-[#79d8b7]/30 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {tourPackage.duration}
          </div>

          {/* Bottom Title Info */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-xs text-[#79d8b7] uppercase tracking-wider font-semibold block mb-1">
              Curated Itinerary Overview
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              {tourPackage.title}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          {/* Package Description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#005f48] mb-2">
              About This Tour
            </h3>
            <p className="text-sm text-[#3e4944] font-sans leading-relaxed">
              {tourPackage.fullDescription}
            </p>

            {/* Badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {tourPackage.inclusiveBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="bg-[#e8eff1] text-[#005f48] text-xs font-semibold px-3 py-1 rounded-full border border-[#bdc9c2]/40 flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#005f48]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Day-by-Day Itinerary Accordion */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#005f48]">
                Day-By-Day Detailed Route ({tourPackage.itinerary.length} Days)
              </h3>
              <button
                onClick={() => setExpandedDay(expandedDay === null ? 1 : null)}
                className="text-xs text-[#005f48] font-semibold underline hover:text-[#007a5e]"
              >
                {expandedDay === null ? 'Expand Days' : 'Collapse All'}
              </button>
            </div>

            <div className="space-y-3">
              {tourPackage.itinerary.map((dayItem) => {
                const isExpanded = expandedDay === dayItem.day;
                return (
                  <div
                    key={dayItem.day}
                    className={`rounded-2xl border transition-all ${
                      isExpanded
                        ? 'bg-[#f4fafd] border-[#005f48] shadow-sm'
                        : 'bg-[#ffffff] border-[#e2e9ec] hover:border-[#bdc9c2]'
                    }`}
                  >
                    <button
                      onClick={() => toggleDay(dayItem.day)}
                      className="w-full p-4 flex items-center justify-between text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-[#005f48] text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {dayItem.day}
                        </span>
                        <div>
                          <h4 className="font-serif font-bold text-base text-[#161d1f]">
                            {dayItem.title}
                          </h4>
                          <span className="text-xs text-[#005f48] font-medium flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {dayItem.location}
                          </span>
                        </div>
                      </div>

                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-[#005f48]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#6e7a74]" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4 pt-0 text-xs text-[#3e4944] border-t border-[#e2e9ec] mt-2 space-y-3">
                        <p className="mt-2 font-sans leading-relaxed text-sm">
                          {dayItem.description}
                        </p>

                        <div className="bg-[#ffffff] p-3 rounded-xl border border-[#e2e9ec] space-y-1.5">
                          <div className="font-semibold text-[#161d1f]">
                            <span className="text-[#005f48]">Activities:</span> {dayItem.activities.join(' • ')}
                          </div>
                          <div>
                            <span className="font-semibold text-[#005f48]">Meals Included:</span> {dayItem.meals}
                          </div>
                          <div>
                            <span className="font-semibold text-[#005f48]">Lodging Stay:</span> {dayItem.accommodation}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#eef5f7] p-6 rounded-2xl border border-[#e2e9ec]">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#005f48] flex items-center gap-1.5 mb-3">
                <CheckCircle2 className="w-4 h-4 text-[#007a5e]" /> What's Included
              </h4>
              <ul className="space-y-2 text-xs text-[#161d1f]">
                {tourPackage.inclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#005f48] shrink-0 mt-1.5"></span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#883c31] flex items-center gap-1.5 mb-3">
                <XCircle className="w-4 h-4 text-[#883c31]" /> Exclusions
              </h4>
              <ul className="space-y-2 text-xs text-[#3e4944]">
                {tourPackage.exclusions.map((exc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#883c31] shrink-0 mt-1.5"></span>
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="p-6 bg-[#e8eff1] border-t border-[#bdc9c2]/40 shrink-0 flex flex-col sm:flex-row items-center justify-end gap-4">
          <button
            onClick={() => {
              onClose();
              onBookNow(tourPackage.id);
            }}
            className="w-full sm:w-auto bg-[#005f48] hover:bg-[#007a5e] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            BOOK THIS ITINERARY NOW
          </button>
        </div>

      </div>
    </div>
  );
};
