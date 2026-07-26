import React, { useState } from 'react';
import { MAP_HOTSPOTS } from '../data/mapLocations';
import { MapHotspot } from '../types';
import { MapPin, ShieldCheck, Heart, Accessibility, Eye, ExternalLink } from 'lucide-react';

interface InteractiveMapSectionProps {
  onSelectLocationForBooking?: (locationName: string) => void;
}

export const InteractiveMapSection: React.FC<InteractiveMapSectionProps> = ({
  onSelectLocationForBooking
}) => {
  const [selectedHotspot, setSelectedHotspot] = useState<MapHotspot>(MAP_HOTSPOTS[1]); // Sigiriya default
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredHotspots = MAP_HOTSPOTS.filter(spot => {
    if (categoryFilter === 'all') return true;
    return spot.category === categoryFilter;
  });

  return (
    <section className="py-section-padding bg-[#f4fafd] px-margin-desktop">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005f48] bg-[#95f5d2]/40 px-3 py-1 rounded-full border border-[#005f48]/20 inline-block mb-3">
              Interactive Route Map
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#161d1f] tracking-tight">
              The Horizon Route
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 bg-[#e8eff1] p-1.5 rounded-2xl border border-[#bdc9c2]/40">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === 'all'
                  ? 'bg-[#005f48] text-white shadow-xs'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              All Destinations
            </button>
            <button
              onClick={() => setCategoryFilter('safe-zone')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === 'safe-zone'
                  ? 'bg-[#005f48] text-white shadow-xs'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              Safe Hubs
            </button>
            <button
              onClick={() => setCategoryFilter('heritage-site')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === 'heritage-site'
                  ? 'bg-[#005f48] text-white shadow-xs'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              Heritage Sites
            </button>
            <button
              onClick={() => setCategoryFilter('inclusive-lodging')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === 'inclusive-lodging'
                  ? 'bg-[#005f48] text-white shadow-xs'
                  : 'text-[#3e4944] hover:text-[#005f48]'
              }`}
            >
              Inclusive Lodgings
            </button>
          </div>
        </div>

        {/* Map + Detail Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Map Container */}
          <div className="lg:col-span-7 bg-[#002117] rounded-3xl p-6 border border-[#79d8b7]/30 shadow-xl relative overflow-hidden min-h-[480px] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 border-b border-[#005f48] pb-3 text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#79d8b7] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#79d8b7]" /> Sri Lanka Interactive Map
              </span>
              <span className="text-[11px] text-[#dde4e6]">Click any marker to view location details</span>
            </div>

            {/* Stylized Map Viewport */}
            <div className="relative w-full h-[380px] sm:h-[420px] bg-[#001710] rounded-2xl border border-[#005f48]/60 overflow-hidden flex items-center justify-center">
              
              {/* Teardrop Sri Lanka Outline SVG Graphic */}
              <svg viewBox="0 0 300 400" className="w-full h-full opacity-30 text-[#79d8b7] p-4 pointer-events-none">
                <path
                  d="M140,20 C180,40 210,100 210,180 C210,260 180,340 140,370 C100,340 70,260 70,180 C70,100 100,40 140,20 Z"
                  fill="currentColor"
                  stroke="#95f5d2"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Hotspot Markers */}
              {filteredHotspots.map((spot) => {
                const isSelected = selectedHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedHotspot(spot)}
                    style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 focus:outline-none z-20`}
                    title={spot.name}
                  >
                    <div className="relative flex items-center justify-center">
                      {isSelected && (
                        <span className="absolute w-10 h-10 bg-[#79d8b7]/40 rounded-full animate-ping pointer-events-none" />
                      )}
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-lg transition-transform ${
                          isSelected
                            ? 'bg-[#79d8b7] text-[#002117] scale-125 ring-4 ring-[#005f48]'
                            : 'bg-[#005f48] text-white hover:scale-110 hover:bg-[#79d8b7] hover:text-[#002117]'
                        }`}
                      >
                        <MapPin className="w-5 h-5" />
                      </div>
                      
                      <span className="absolute top-10 whitespace-nowrap bg-[#002117]/95 text-white text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#79d8b7]/40 shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {spot.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Map Footer Legend */}
            <div className="mt-4 pt-3 border-t border-[#005f48] flex flex-wrap items-center justify-between text-xs text-[#95f5d2]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#79d8b7]"></span> Selected Spot
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#79d8b7]" /> Certified Inclusive
              </span>
              <span className="flex items-center gap-1">
                <Accessibility className="w-3.5 h-3.5 text-[#79d8b7]" /> High Accessibility
              </span>
            </div>
          </div>

          {/* Location Detail Card */}
          <div className="lg:col-span-5 bg-[#ffffff] rounded-3xl p-6 sm:p-8 border border-[#bdc9c2]/50 shadow-xl flex flex-col justify-between">
            <div>
              <div className="relative h-56 rounded-2xl overflow-hidden mb-6 bg-[#e8eff1]">
                <img
                  src={selectedHotspot.image}
                  alt={selectedHotspot.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#005f48] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                  {selectedHotspot.category.replace('-', ' ')}
                </div>
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#161d1f]">
                {selectedHotspot.name}
              </h3>

              <p className="text-xs text-[#3e4944] font-sans mt-3 leading-relaxed">
                {selectedHotspot.description}
              </p>

              {/* Status Badges */}
              <div className="mt-5 space-y-2.5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#eef5f7] border border-[#e2e9ec]">
                  <span className="text-xs font-semibold text-[#161d1f] flex items-center gap-2">
                    <Accessibility className="w-4 h-4 text-[#005f48]" /> Physical Accessibility
                  </span>
                  <span className="text-xs font-bold text-[#005f48] bg-[#95f5d2]/50 px-2.5 py-0.5 rounded-full">
                    {selectedHotspot.accessibilityScore}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#eef5f7] border border-[#e2e9ec]">
                  <span className="text-xs font-semibold text-[#161d1f] flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#005f48]" /> LGBTQ+ Inclusive Safe Zone
                  </span>
                  <span className="text-xs font-bold text-[#005f48] bg-[#95f5d2]/50 px-2.5 py-0.5 rounded-full">
                    {selectedHotspot.lgbtqSafe ? 'Verified Safe' : 'Standard'}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedHotspot.tags.map((tag, idx) => (
                  <span key={idx} className="text-[11px] font-semibold text-[#005f48] bg-[#e8eff1] px-2.5 py-1 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#e2e9ec]">
              <button
                onClick={() => onSelectLocationForBooking?.(selectedHotspot.name)}
                className="w-full bg-[#005f48] hover:bg-[#007a5e] text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
              >
                Plan A Trip To {selectedHotspot.name}
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
