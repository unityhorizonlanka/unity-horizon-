import React, { useState } from 'react';
import { Menu, X, Calendar, User, ShieldCheck, Heart, Sparkles, MessageSquare } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (packageId?: string) => void;
  onOpenCustomTrip: () => void;
  onOpenPolicy: () => void;
  onOpenChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenCustomTrip,
  onOpenPolicy,
  onOpenChat,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f4fafd]/90 backdrop-blur-md border-b border-[#bdc9c2]/30 shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <a 
          href="#" 
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#005f48] rounded-lg p-1"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuj1jMTz31MA_n8G9epennLL-rNLYRoyEcoyNmOSNK0eCms3TqCFjUOzpEwOqj7lY-c3bbLjZq2fpcUS1Mjvkeh7tq6TQqKbDKdwfMf_KyGYdlPPNCVwTr9Ha_NmEH8KbiQU9uQPI3P20V8N3qvIgmhP-9eH2AnitHQOLJ-D3gwGk6FI-xgzVAE8CLo9u9lVv0OYYSUcDVwSY6y8tYAUVbEV01tQEuqEDcysTVOIdfqB0A1eo3OHOomi2kqxEiysdocyWiFci1_YzU"
            alt="Unity Horizon Lanka"
            className="w-10 h-10 object-contain rounded-full border border-[#005f48]/20 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg sm:text-xl text-[#005f48] tracking-tight leading-none group-hover:text-[#007a5e] transition-colors">
              Unity Horizon Lanka
            </span>
            <span className="text-[10px] sm:text-xs font-sans text-[#3e4944] tracking-wider uppercase mt-1 font-medium">
              Sustainable & Inclusive Travel
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-sm font-medium text-[#161d1f] hover:text-[#005f48] transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('packages')}
            className="text-sm font-medium text-[#161d1f] hover:text-[#005f48] transition-colors"
          >
            Tour Packages
          </button>
          <button
            onClick={() => scrollToSection('custom-trip')}
            className="text-sm font-medium text-[#161d1f] hover:text-[#005f48] transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-[#007a5e]" />
            Custom Trip
          </button>
          <button
            onClick={onOpenPolicy}
            className="text-sm font-medium text-[#161d1f] hover:text-[#005f48] transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-[#005f48]" />
            Inclusion Policy
          </button>
          <button
            onClick={() => scrollToSection('safety')}
            className="text-sm font-medium text-[#161d1f] hover:text-[#005f48] transition-colors"
          >
            Safety & Guidelines
          </button>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenChat}
            className="p-2.5 rounded-full text-[#005f48] hover:bg-[#005f48]/10 transition-colors relative"
            title="AI Travel Concierge"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#007a5e] rounded-full animate-ping"></span>
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#007a5e] rounded-full"></span>
          </button>

          <button
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 bg-[#005f48] hover:bg-[#007a5e] text-white px-5 py-2.5 rounded-full font-sans font-semibold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Calendar className="w-4 h-4" />
            Book Now
          </button>

          <div className="w-9 h-9 rounded-full bg-[#95f5d2] text-[#002117] flex items-center justify-center font-semibold text-sm shadow-xs border border-[#005f48]/20">
            <User className="w-4 h-4 text-[#005f48]" />
          </div>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenChat}
            className="p-2 text-[#005f48] rounded-full hover:bg-[#005f48]/10"
            aria-label="Open Chat Concierge"
          >
            <MessageSquare className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg text-[#161d1f] hover:bg-[#e8eff1] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#ffffff] border-b border-[#bdc9c2]/40 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-left px-3 py-2.5 rounded-md font-medium text-[#161d1f] hover:bg-[#eef5f7]"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-left px-3 py-2.5 rounded-md font-medium text-[#161d1f] hover:bg-[#eef5f7]"
            >
              Tour Packages
            </button>
            <button
              onClick={() => scrollToSection('custom-trip')}
              className="text-left px-3 py-2.5 rounded-md font-medium text-[#005f48] hover:bg-[#eef5f7] flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#007a5e]" />
              Custom Trip Builder
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPolicy();
              }}
              className="text-left px-3 py-2.5 rounded-md font-medium text-[#161d1f] hover:bg-[#eef5f7] flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#005f48]" />
              Inclusion & Safety Policy
            </button>
            <button
              onClick={() => scrollToSection('safety')}
              className="text-left px-3 py-2.5 rounded-md font-medium text-[#161d1f] hover:bg-[#eef5f7]"
            >
              Safety Guidelines
            </button>

            <div className="pt-3 border-t border-[#e2e9ec] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-[#005f48] hover:bg-[#007a5e] text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                Book Now
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenChat();
                }}
                className="w-full bg-[#95f5d2] text-[#002117] py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#005f48]" />
                Ask Concierge Live
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
