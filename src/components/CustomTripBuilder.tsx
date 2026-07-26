import React, { useState } from 'react';
import { CustomTripRequest } from '../types';
import { Sparkles, MapPin, Calendar, Users, Home, HeartHandshake, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';

interface CustomTripBuilderProps {
  onPlanGenerated?: (plan: any) => void;
}

export const CustomTripBuilder: React.FC<CustomTripBuilderProps> = () => {
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([
    'Cultural Triangle',
    'Hill Country Trails',
    'Southern Beaches'
  ]);
  const [durationDays, setDurationDays] = useState<number>(7);
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [accommodationStyle, setAccommodationStyle] = useState<'Eco Lodges' | 'Boutique Villas' | 'Luxury Resorts' | 'Mixed Luxury'>('Boutique Villas');
  const [specialRequirements, setSpecialRequirements] = useState<string[]>([
    'LGBTQ+ Affirming Vetted Staff',
    'Private English-Speaking Chauffeur'
  ]);
  const [dietaryPreferences, setDietaryPreferences] = useState<string>('Vegetarian / Fresh Seafood');

  const [loading, setLoading] = useState<boolean>(false);
  const [generatedResult, setGeneratedResult] = useState<any>(null);

  const destinationOptions = [
    { name: 'Cultural Triangle', label: 'Sigiriya & Anuradhapura' },
    { name: 'Hill Country Trails', label: 'Nuwara Eliya & Ella' },
    { name: 'Southern Beaches', label: 'Mirissa, Tangalle & Bentota' },
    { name: 'Wild Safari Parks', label: 'Yala & Wilpattu Safaris' },
    { name: 'Jaffna & Northern Culture', label: 'Pluralistic Heritage' },
    { name: 'Eastern Wilds', label: 'Trincomalee & Pasikudah' }
  ];

  const requirementOptions = [
    'LGBTQ+ Affirming Vetted Staff',
    'Wheelchair & Physical Accessibility Support',
    'Solo Female Safe Escort',
    'Private English-Speaking Chauffeur',
    'Quiet / Sensory-Friendly Accommodation',
    'Organic Farm-to-Table Focus'
  ];

  const toggleDestination = (dest: string) => {
    if (selectedDestinations.includes(dest)) {
      if (selectedDestinations.length > 1) {
        setSelectedDestinations(selectedDestinations.filter(d => d !== dest));
      }
    } else {
      setSelectedDestinations([...selectedDestinations, dest]);
    }
  };

  const toggleRequirement = (req: string) => {
    if (specialRequirements.includes(req)) {
      setSpecialRequirements(specialRequirements.filter(r => r !== req));
    } else {
      setSpecialRequirements([...specialRequirements, req]);
    }
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setGeneratedResult(null);

    const payload: CustomTripRequest = {
      destinations: selectedDestinations,
      durationDays,
      travelersCount,
      accommodationStyle,
      specialRequirements,
      dietaryPreferences
    };

    try {
      const res = await fetch('/api/custom-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        setGeneratedResult(data);
      } else {
        throw new Error('API request error');
      }
    } catch (err) {
      console.warn('Fallback to client calculation:', err);
      // Instant smart fallback
      setGeneratedResult({
        title: `Bespoke ${durationDays}-Day ${accommodationStyle} Horizon Journey`,
        summary: `Crafted specifically for ${travelersCount} traveler(s) exploring ${selectedDestinations.join(', ')}. Seamlessly integrated with inclusive care, private luxury transport, and vetted accommodations.`,
        estimatedPricePerPerson: Math.round(110 * durationDays + (accommodationStyle === 'Luxury Resorts' ? 650 : 380)),
        days: Array.from({ length: durationDays }, (_, i) => ({
          day: i + 1,
          title: i === 0 ? 'Arrival & Gentle Oceanfront Welcome' : i === durationDays - 1 ? 'Colombo Heritage & Private Departure' : `Exploring ${selectedDestinations[i % selectedDestinations.length]}`,
          description: `Enjoy a relaxed pace with private chauffeur transfers, curated dining options (${dietaryPreferences}), and inclusive hosts.`,
          location: selectedDestinations[i % selectedDestinations.length],
          activities: ['Private Luxury Vehicle Travel', 'Vetted Inclusive Dining', 'Guided Authentic Experience']
        }))
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="custom-trip" className="py-section-padding bg-[#eef5f7] px-margin-desktop border-y border-[#bdc9c2]/30">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005f48] bg-[#95f5d2]/40 px-3 py-1 rounded-full border border-[#005f48]/20 inline-inline-block mb-3">
            Tailor-Made Travel
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#161d1f] tracking-tight">
            Design Your Horizon
          </h2>
          <p className="mt-4 text-base text-[#3e4944] font-sans">
            Tell us your dream destinations, travel style, and special preferences. Our AI Travel Architect will construct a personalized, inclusive itinerary for you in seconds.
          </p>
        </div>

        {/* Builder Card */}
        <div className="bg-[#ffffff] rounded-3xl p-6 sm:p-10 border border-[#bdc9c2]/50 shadow-lg">
          <form onSubmit={handleGeneratePlan} className="space-y-8">
            
            {/* Step 1: Destination Selection */}
            <div>
              <label className="text-sm font-bold uppercase tracking-wider text-[#005f48] flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[#007a5e]" />
                1. Select Regions You Wish to Visit
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {destinationOptions.map((item) => {
                  const isSelected = selectedDestinations.includes(item.name);
                  return (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => toggleDestination(item.name)}
                      className={`p-3.5 rounded-2xl text-left border text-xs font-semibold transition-all flex items-start justify-between ${
                        isSelected
                          ? 'bg-[#005f48] text-white border-[#005f48] shadow-sm'
                          : 'bg-[#f4fafd] text-[#161d1f] border-[#bdc9c2]/50 hover:border-[#005f48]'
                      }`}
                    >
                      <div>
                        <span className="block font-bold text-sm mb-0.5">{item.name}</span>
                        <span className={`text-[11px] font-normal ${isSelected ? 'text-[#95f5d2]' : 'text-[#6e7a74]'}`}>
                          {item.label}
                        </span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-[#79d8b7] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Duration & Travelers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#e2e9ec]">
              <div>
                <label className="text-sm font-bold uppercase tracking-wider text-[#005f48] flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#007a5e]" />
                  2. Duration of Trip ({durationDays} Days)
                </label>
                <input
                  type="range"
                  min="3"
                  max="21"
                  value={durationDays}
                  onChange={(e) => setDurationDays(parseInt(e.target.value))}
                  className="w-full h-2 bg-[#dde4e6] rounded-lg appearance-none cursor-pointer accent-[#005f48]"
                />
                <div className="flex justify-between text-xs text-[#6e7a74] mt-2 font-medium">
                  <span>3 Days (Express)</span>
                  <span>7 Days (Balanced)</span>
                  <span>14 Days (Grand Odyssey)</span>
                  <span>21 Days (Total Island)</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-bold uppercase tracking-wider text-[#005f48] flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-[#007a5e]" />
                  3. Number of Travelers
                </label>
                <div className="flex items-center gap-3">
                  {[1, 2, 4, 6, 8].map((count) => (
                    <button
                      type="button"
                      key={count}
                      onClick={() => setTravelersCount(count)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        travelersCount === count
                          ? 'bg-[#005f48] text-white border-[#005f48]'
                          : 'bg-[#f4fafd] text-[#161d1f] border-[#bdc9c2]/50 hover:bg-[#e8eff1]'
                      }`}
                    >
                      {count === 1 ? 'Solo' : count === 8 ? '8+ Group' : `${count} Guests`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Accommodation Style */}
            <div className="pt-4 border-t border-[#e2e9ec]">
              <label className="text-sm font-bold uppercase tracking-wider text-[#005f48] flex items-center gap-2 mb-3">
                <Home className="w-4 h-4 text-[#007a5e]" />
                4. Preferred Accommodation Style
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(['Eco Lodges', 'Boutique Villas', 'Luxury Resorts', 'Mixed Luxury'] as const).map((style) => (
                  <button
                    type="button"
                    key={style}
                    onClick={() => setAccommodationStyle(style)}
                    className={`p-3 rounded-2xl border text-xs font-semibold text-center transition-all ${
                      accommodationStyle === style
                        ? 'bg-[#005f48] text-white border-[#005f48] shadow-sm'
                        : 'bg-[#f4fafd] text-[#161d1f] border-[#bdc9c2]/50 hover:border-[#005f48]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Special Inclusive Requirements */}
            <div className="pt-4 border-t border-[#e2e9ec]">
              <label className="text-sm font-bold uppercase tracking-wider text-[#005f48] flex items-center gap-2 mb-3">
                <HeartHandshake className="w-4 h-4 text-[#007a5e]" />
                5. Special Inclusive Care & Safety Preferences
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {requirementOptions.map((req) => {
                  const isChecked = specialRequirements.includes(req);
                  return (
                    <button
                      type="button"
                      key={req}
                      onClick={() => toggleRequirement(req)}
                      className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-all flex items-center gap-2 ${
                        isChecked
                          ? 'bg-[#95f5d2]/40 text-[#002117] border-[#005f48] font-semibold'
                          : 'bg-[#f4fafd] text-[#3e4944] border-[#bdc9c2]/40 hover:border-[#005f48]'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border ${isChecked ? 'bg-[#005f48] text-white border-[#005f48]' : 'border-[#bdc9c2]'}`}>
                        {isChecked && <CheckCircle2 className="w-3 h-3" />}
                      </div>
                      <span className="truncate">{req}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-6 border-t border-[#e2e9ec] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#6e7a74]">
                ⚡ AI Travel Architect will construct your custom day-by-day plan immediately.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto bg-[#005f48] hover:bg-[#007a5e] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Custom Plan...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-[#95f5d2]" />
                    GENERATE MY PERSONAL ITINERARY
                  </>
                )}
              </button>
            </div>

          </form>

          {/* Generated Result Display */}
          {generatedResult && (
            <div className="mt-10 p-6 sm:p-8 bg-[#f4fafd] rounded-2xl border-2 border-[#005f48] animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#bdc9c2]/40">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#005f48] bg-[#95f5d2]/50 px-3 py-1 rounded-full">
                    Custom Personalized Itinerary
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#161d1f] mt-2">
                    {generatedResult.title}
                  </h3>
                  <p className="text-sm text-[#3e4944] mt-1 font-sans">
                    {generatedResult.summary}
                  </p>
                </div>
              </div>

              {/* Day-by-Day Breakdown */}
              <div className="mt-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#005f48]">
                  Day-By-Day Outline
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {generatedResult.days?.map((dayItem: any, idx: number) => (
                    <div key={idx} className="bg-[#ffffff] p-4 rounded-xl border border-[#e2e9ec] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-[#005f48] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            DAY {dayItem.day}
                          </span>
                          <span className="font-serif font-bold text-sm text-[#161d1f]">
                            {dayItem.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#3e4944] mt-1">
                          {dayItem.description}
                        </p>
                      </div>
                      <span className="text-xs text-[#005f48] font-semibold bg-[#e8eff1] px-3 py-1 rounded-full shrink-0 self-start sm:self-auto">
                        📍 {dayItem.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#bdc9c2]/40 flex justify-end">
                <a
                  href={`https://wa.me/94715562333?text=${encodeURIComponent(`Hello Unity Horizon Lanka! I generated a custom ${durationDays}-day trip plan (${generatedResult.title}). I would like to lock in this reservation.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#005f48] hover:bg-[#007a5e] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
                >
                  Finalize This Custom Trip With Concierge
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
