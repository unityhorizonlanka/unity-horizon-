import React, { useState } from 'react';
import { X, ShieldCheck, Heart, UserCheck, Accessibility, Phone, FileText, CheckCircle2 } from 'lucide-react';

interface InclusionPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InclusionPolicyModal: React.FC<InclusionPolicyModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'lgbtq' | 'female' | 'accessibility' | 'cultural'>('lgbtq');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#ffffff] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-[#bdc9c2]/50 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-[#002117] text-white p-6 sm:p-8 shrink-0 relative border-b border-[#005f48]">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 bg-[#005f48] hover:bg-[#007a5e] text-white p-2.5 rounded-full border border-[#79d8b7]/30 transition-colors shadow-md"
            aria-label="Close policy modal"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-xs font-bold uppercase tracking-widest text-[#79d8b7] bg-[#005f48]/60 px-3 py-1 rounded-full border border-[#79d8b7]/30 inline-block mb-3">
            Official Guidelines
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Diversity, Inclusion & Safety Policy
          </h2>
          <p className="font-serif italic text-sm text-[#95f5d2] mt-1">
            Unity Horizon Lanka - Equal Rights & Guaranteed Safety
          </p>
        </div>

        {/* Tab Selection Bar */}
        <div className="bg-[#e8eff1] p-2 flex flex-wrap gap-2 border-b border-[#bdc9c2]/40 shrink-0">
          <button
            onClick={() => setActiveTab('lgbtq')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'lgbtq'
                ? 'bg-[#005f48] text-white shadow-xs'
                : 'text-[#3e4944] hover:bg-[#eef5f7]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-[#79d8b7]" />
            LGBTQ+ Affirming
          </button>

          <button
            onClick={() => setActiveTab('female')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'female'
                ? 'bg-[#005f48] text-white shadow-xs'
                : 'text-[#3e4944] hover:bg-[#eef5f7]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-[#79d8b7]" />
            Solo Female Safety
          </button>

          <button
            onClick={() => setActiveTab('accessibility')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'accessibility'
                ? 'bg-[#005f48] text-white shadow-xs'
                : 'text-[#3e4944] hover:bg-[#eef5f7]'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5 text-[#79d8b7]" />
            Accessibility & Care
          </button>

          <button
            onClick={() => setActiveTab('cultural')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'cultural'
                ? 'bg-[#005f48] text-white shadow-xs'
                : 'text-[#3e4944] hover:bg-[#eef5f7]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#79d8b7]" />
            Cultural & Pluralism
          </button>
        </div>

        {/* Policy Details Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-[#3e4944] font-sans leading-relaxed">
          
          {activeTab === 'lgbtq' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-lg text-[#161d1f] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#005f48]" />
                1. LGBTQ+ Affirming Travel Guarantee
              </h3>
              <p>
                Unity Horizon Lanka enforces a strict non-discrimination mandate across all operations. While local legal nuances exist in South Asia, our private tours guarantee safe spaces, verified inclusive boutique properties, and double-bed accommodations for same-sex couples without questioning or awkward encounters.
              </p>
              <div className="bg-[#eef5f7] p-4 rounded-xl border border-[#e2e9ec] space-y-2">
                <h4 className="font-bold text-[#005f48] uppercase tracking-wider text-[11px]">
                  Key Standards
                </h4>
                <ul className="space-y-1.5 text-[#161d1f]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>All partner hotels, villas, and lodges are pre-vetted for inclusive welcoming staff behavior.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Private driver-chauffeurs complete professional anti-bias and inclusive hospitality training.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>24/7 discrete safety concierge helpline available for real-time guest assistance.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'female' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-lg text-[#161d1f] flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#005f48]" />
                2. Solo Female Traveler Safety Protocol
              </h3>
              <p>
                We provide solo female travelers with peace of mind. Every element of your trip is monitored by our central operations team, ensuring trusted chauffeurs, verified accommodations, and private secure transfers.
              </p>
              <div className="bg-[#eef5f7] p-4 rounded-xl border border-[#e2e9ec] space-y-2">
                <h4 className="font-bold text-[#005f48] uppercase tracking-wider text-[11px]">
                  Safety Pillars
                </h4>
                <ul className="space-y-1.5 text-[#161d1f]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Background-checked, certified tourist chauffeurs with impeccable safety credentials.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>GPS-monitored private vehicles and direct line to female travel concierges upon request.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Verified safe neighborhood hotel selections with 24-hour reception desk support.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-lg text-[#161d1f] flex items-center gap-2">
                <Accessibility className="w-5 h-5 text-[#005f48]" />
                3. Universal Physical & Sensory Accessibility
              </h3>
              <p>
                Travel should have zero barriers. We arrange luxury wheelchair-accessible vans with hydraulic ramps, step-free boutique hotel rooms, and adjusted climbing schedules for ancient sites like Sigiriya and Polonnaruwa.
              </p>
              <div className="bg-[#eef5f7] p-4 rounded-xl border border-[#e2e9ec] space-y-2">
                <h4 className="font-bold text-[#005f48] uppercase tracking-wider text-[11px]">
                  Accessibility Provisions
                </h4>
                <ul className="space-y-1.5 text-[#161d1f]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Wheelchair-accessible luxury vans available upon request.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Palanquin or chair assistant arrangements at major heritage rock stairs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Special dietary preferences (vegan, celiac gluten-free, halal, Jain) pre-arranged with hotel chefs.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'cultural' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h3 className="font-serif font-bold text-lg text-[#161d1f] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#005f48]" />
                4. Cultural Pluralism & Community Equity
              </h3>
              <p>
                Sri Lanka is a rich tapestry of Sinhala, Tamil, Muslim, and Burgher cultures. Unity Horizon Lanka honors this pluralism by partnering directly with indigenous guides, female culinary collectives, and local village artisans.
              </p>
              <div className="bg-[#eef5f7] p-4 rounded-xl border border-[#e2e9ec] space-y-2">
                <h4 className="font-bold text-[#005f48] uppercase tracking-wider text-[11px]">
                  Community Impact
                </h4>
                <ul className="space-y-1.5 text-[#161d1f]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Fair wage compensation above local market rates for all drivers and guides.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Direct financial contributions to wildlife conservation & marine sanctuaries.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#005f48] shrink-0 mt-0.5" />
                    <span>Respectful engagement protocols at sacred Buddhist, Hindu, Christian, and Islamic sites.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-6 bg-[#e8eff1] border-t border-[#bdc9c2]/40 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#005f48] font-bold">
            <Phone className="w-4 h-4" />
            24/7 Safety Helpline: +94 71 556 2333 / +94 78 603 4287
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto bg-[#005f48] hover:bg-[#007a5e] text-white px-8 py-3 rounded-full font-bold text-xs uppercase tracking-wider"
          >
            I Understand & Accept
          </button>
        </div>

      </div>
    </div>
  );
};
