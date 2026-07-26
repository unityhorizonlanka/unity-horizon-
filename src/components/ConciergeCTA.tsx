import React from 'react';
import { MessageSquare, PhoneCall, ShieldCheck, Clock } from 'lucide-react';

interface ConciergeCTAProps {
  onOpenChat: () => void;
}

export const ConciergeCTA: React.FC<ConciergeCTAProps> = ({ onOpenChat }) => {
  return (
    <section className="py-section-padding bg-[#005f48] text-white px-margin-desktop relative overflow-hidden">
      
      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
        
        {/* Live Status Badge */}
        <div className="inline-flex items-center gap-2 bg-[#002117] text-[#95f5d2] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-[#79d8b7]/40 mb-6 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#79d8b7] animate-pulse"></span>
          24/7 Live Travel Concierge
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          Your Private Concierge is Ready
        </h2>

        <p className="mt-6 text-base sm:text-lg text-[#dde4e6] font-sans max-w-2xl font-light leading-relaxed">
          Have a question or want to start planning right now? Our travel architects are available 24/7 to craft your personalized getaway with guaranteed safety and inclusive luxury.
        </p>

        {/* Agent Avatars */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex -space-x-3">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcpIg5IfuOExhviOqkLBk5z7XUOuius00a-2KOHfOQKl_beb5gjtikPiZKiw6KYpTTlmF2rQQ8bSC0MjED6BTvuVS9NtOUqjsidrcueVpvlJve_xbgXFsPoOO3obo5IFLC1F57QzKJ_K2OWqnaHQR-dY2PlBbeEB-S1ZfMVLz0vMhW_QK4b5NvFyHiz0nIyOvuLUICtQIxAO_g8wAuuvSYUfOP3c0tpfRD6QOB3gGNzpXSY2JIXaV9QoAQSlKu0k0fshC9k8psFxbJ"
              alt="Concierge Asha"
              className="w-12 h-12 rounded-full border-2 border-[#79d8b7] object-cover shadow-md"
            />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWVL3r1-49m4w3WvZFD-hB-Cd-VMw1uEMiDjYscv-p-psK4pUuxLY4GZIOtScGawKsUk0U7YXd0MbjIGXW9cnFbyVfSMCv64tsjYV-F50mlmSlFseoYA0ti2chUgsItIUR_XS-BlAGEtQwJjl37-EGGkvNV0bNrVbz5aqUnpF7qqWsxaHpg-iVuorYlcAZF0XEkX2iENrJZOc8AjJfsHo2xOLMzn9YwBkaQPPs_4rRyQRujvL0LYFsXVFNc18dy8HncNM-1PpFdIom"
              alt="Concierge Ruwan"
              className="w-12 h-12 rounded-full border-2 border-[#79d8b7] object-cover shadow-md"
            />
          </div>
          <div className="text-left text-xs">
            <span className="font-bold text-white block">Asha & Ruwan</span>
            <span className="text-[#95f5d2] font-medium flex items-center gap-1">
              <Clock className="w-3 h-3" /> Average response time: &lt; 2 minutes
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenChat}
            className="w-full sm:w-auto bg-[#79d8b7] hover:bg-[#95f5d2] text-[#002117] px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5 text-[#002117]" />
            CHAT WITH AN EXPERT LIVE
          </button>

          <a
            href="https://wa.me/94715562333?text=Hello%20Unity%20Horizon%20Lanka!%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20tour%20in%20Sri%20Lanka."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-5 h-5" />
            DIRECT WHATSAPP MESSAGING
          </a>
        </div>

      </div>
    </section>
  );
};
