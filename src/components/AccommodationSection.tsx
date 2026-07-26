import React from 'react';
import { AccommodationOption } from '../types';
import { MapPin, Check, Leaf, ShieldCheck } from 'lucide-react';

interface AccommodationSectionProps {
  accommodations: AccommodationOption[];
  onSelectOption: (acc: AccommodationOption) => void;
}

export const AccommodationSection: React.FC<AccommodationSectionProps> = ({
  accommodations,
  onSelectOption,
}) => {
  return (
    <section className="py-section-padding bg-[#e8eff1] px-margin-desktop">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005f48] bg-[#95f5d2]/40 px-3 py-1 rounded-full border border-[#005f48]/20 inline-block mb-3">
            Island Stays
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#161d1f] tracking-tight">
            Refined Island Living
          </h2>
          <p className="mt-3 text-sm text-[#3e4944] font-sans">
            Handpicked sanctuaries where luxury, safety, and eco-conscious sustainability coexist.
          </p>
        </div>

        {/* Accommodation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {accommodations.map((item) => (
            <div
              key={item.id}
              className="bg-[#ffffff] rounded-3xl border border-[#bdc9c2]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-60 overflow-hidden bg-[#dde4e6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-[#005f48] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                    {item.type}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] text-[#95f5d2] font-semibold uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#79d8b7]" /> {item.location}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-[#161d1f]">
                    {item.title}
                  </h3>
                  <p className="font-serif italic text-xs text-[#005f48] mt-0.5 font-medium">
                    {item.tagline}
                  </p>
                  <p className="text-xs text-[#3e4944] mt-3 leading-relaxed font-sans">
                    {item.description}
                  </p>

                  {/* Features List */}
                  <div className="mt-4 pt-4 border-t border-[#e2e9ec]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#005f48] block mb-2">
                      Key Highlights
                    </span>
                    <ul className="space-y-1.5">
                      {item.features.map((feat, idx) => (
                        <li key={idx} className="text-xs text-[#161d1f] flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#005f48] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer Badges & CTA */}
              <div className="p-6 pt-0 border-t border-[#e2e9ec] mt-auto">
                <div className="flex items-center justify-between text-[10px] text-[#3e4944] font-medium mb-4 bg-[#eef5f7] p-2.5 rounded-xl">
                  <span className="flex items-center gap-1 text-[#005f48]">
                    <Leaf className="w-3 h-3 text-[#007a5e]" /> {item.sustainabilityRating}
                  </span>
                  <span className="flex items-center gap-1 text-[#005f48]">
                    <ShieldCheck className="w-3 h-3 text-[#005f48]" /> Verified Inclusive
                  </span>
                </div>

                <button
                  onClick={() => onSelectOption(item)}
                  className="w-full bg-[#005f48] hover:bg-[#007a5e] text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition-all text-center block"
                >
                  Explore {item.type} Properties
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
