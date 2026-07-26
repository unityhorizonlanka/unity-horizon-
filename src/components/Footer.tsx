import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, Heart, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenPolicy: () => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy, onOpenBooking }) => {
  return (
    <footer className="bg-[#002117] text-white pt-16 pb-12 px-margin-desktop border-t border-[#005f48]/60">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#005f48]/60">
          
          {/* Col 1: Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuj1jMTz31MA_n8G9epennLL-rNLYRoyEcoyNmOSNK0eCms3TqCFjUOzpEwOqj7lY-c3bbLjZq2fpcUS1Mjvkeh7tq6TQqKbDKdwfMf_KyGYdlPPNCVwTr9Ha_NmEH8KbiQU9uQPI3P20V8N3qvIgmhP-9eH2AnitHQOLJ-D3gwGk6FI-xgzVAE8CLo9u9lVv0OYYSUcDVwSY6y8tYAUVbEV01tQEuqEDcysTVOIdfqB0A1eo3OHOomi2kqxEiysdocyWiFci1_YzU"
                alt="Unity Horizon Lanka Logo"
                className="w-12 h-12 rounded-full border border-[#79d8b7]/40 object-contain"
              />
              <div>
                <h3 className="font-serif font-bold text-xl text-white">
                  Unity Horizon Lanka
                </h3>
                <span className="text-[10px] text-[#79d8b7] uppercase tracking-wider block font-semibold">
                  Sustainable & Inclusive Luxury Travel
                </span>
              </div>
            </div>

            <p className="text-xs text-[#dde4e6] font-sans leading-relaxed mb-6 max-w-sm">
              Sri Lanka’s premier destination management operator dedicated to sustainable luxury, cultural authenticity, LGBTQ+ inclusive hospitality, and zero-barrier accessibility.
            </p>

            <div className="inline-flex items-center gap-2 bg-[#005f48]/50 p-2.5 rounded-xl border border-[#79d8b7]/30 text-xs text-[#95f5d2]">
              <ShieldCheck className="w-4 h-4 text-[#79d8b7]" />
              SLTDA License #TL/2026/0942
            </div>
          </div>

          {/* Col 2: Exploration */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#79d8b7] uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-[#dde4e6]">
              <li>
                <a href="#packages" className="hover:text-[#79d8b7] transition-colors">
                  Trending Tour Packages
                </a>
              </li>
              <li>
                <a href="#custom-trip" className="hover:text-[#79d8b7] transition-colors">
                  Custom Trip Builder
                </a>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-[#79d8b7] transition-colors text-left">
                  Reserve Luxury Transport
                </button>
              </li>
              <li>
                <a href="#hero" className="hover:text-[#79d8b7] transition-colors">
                  Highland & Coastal Resorts
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Inclusion & Safety */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#79d8b7] uppercase tracking-wider mb-4">
              Inclusion & Safety
            </h4>
            <ul className="space-y-2.5 text-xs text-[#dde4e6]">
              <li>
                <button onClick={onOpenPolicy} className="hover:text-[#79d8b7] transition-colors text-left flex items-center gap-1">
                  Diversity Policy Document <ExternalLink className="w-3 h-3 text-[#79d8b7]" />
                </button>
              </li>
              <li>
                <span className="text-[#dde4e6]">LGBTQ+ Safe Passage</span>
              </li>
              <li>
                <span className="text-[#dde4e6]">Solo Female Traveler Protocol</span>
              </li>
              <li>
                <span className="text-[#dde4e6]">Wheelchair Accessibility Support</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#79d8b7] uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-xs text-[#dde4e6]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#79d8b7] shrink-0 mt-0.5" />
                <span>Nandana, Getamanna West, Beliatta, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#79d8b7] shrink-0" />
                <span>
                  <a href="tel:+94715562333" className="hover:text-[#79d8b7] transition-colors">+94 71 556 2333</a> / <a href="tel:+94786034287" className="hover:text-[#79d8b7] transition-colors">+94 78 603 4287</a>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#79d8b7] shrink-0" />
                <a href="mailto:unityhorizonlanka@gmail.com" className="hover:text-[#79d8b7] transition-colors">unityhorizonlanka@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#95f5d2] gap-4">
          <p>© 2026 Unity Horizon Lanka. All Rights Reserved.</p>
          <p className="flex items-center gap-1 text-[11px] text-[#dde4e6]">
            Crafted with <Heart className="w-3 h-3 text-[#79d8b7] fill-[#79d8b7]" /> for sustainable, inclusive travel in Sri Lanka.
          </p>
        </div>

      </div>
    </footer>
  );
};
