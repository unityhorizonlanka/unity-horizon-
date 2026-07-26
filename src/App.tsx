import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { TourPackagesSection } from './components/TourPackagesSection';
import { SignaturePackageSection } from './components/SignaturePackageSection';
import { CustomTripBuilder } from './components/CustomTripBuilder';
import { InclusionPolicySection } from './components/InclusionPolicySection';
import { AccommodationSection } from './components/AccommodationSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { ConciergeCTA } from './components/ConciergeCTA';
import { Footer } from './components/Footer';

import { PackageDetailModal } from './components/PackageDetailModal';
import { InclusionPolicyModal } from './components/InclusionPolicyModal';
import { BookingModal } from './components/BookingModal';
import { ChatConciergeDrawer } from './components/ChatConciergeDrawer';

import { TOUR_PACKAGES, ACCOMMODATIONS_SHOWCASE } from './data/packages';
import { TourPackage, AccommodationOption } from './types';
import { MessageSquare, PhoneCall } from 'lucide-react';

export function App() {
  const [selectedPackageForModal, setSelectedPackageForModal] = useState<TourPackage | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [preselectedPkgId, setPreselectedPkgId] = useState<string | undefined>(undefined);
  const [policyModalOpen, setPolicyModalOpen] = useState<boolean>(false);
  const [chatDrawerOpen, setChatDrawerOpen] = useState<boolean>(false);

  const signaturePackage = TOUR_PACKAGES.find((p) => p.isSignature) || TOUR_PACKAGES[0];

  const handleOpenBooking = (packageId?: string) => {
    setPreselectedPkgId(packageId);
    setBookingModalOpen(true);
  };

  const handleScrollToCustom = () => {
    const elem = document.getElementById('custom-trip');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToPackages = () => {
    const elem = document.getElementById('packages');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f4fafd] text-[#161d1f] font-sans antialiased selection:bg-[#95f5d2] selection:text-[#002117] flex flex-col">
      
      {/* Fixed Navigation Header */}
      <Header
        onOpenBooking={handleOpenBooking}
        onOpenCustomTrip={handleScrollToCustom}
        onOpenPolicy={() => setPolicyModalOpen(true)}
        onOpenChat={() => setChatDrawerOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onExplorePackages={handleScrollToPackages}
          onCustomTrip={handleScrollToCustom}
        />

        {/* Trust Badges */}
        <TrustSection />

        {/* Trending Packages Grid */}
        <TourPackagesSection
          packages={TOUR_PACKAGES}
          onSelectPackage={(pkg) => setSelectedPackageForModal(pkg)}
          onBookPackage={(id) => handleOpenBooking(id)}
        />

        {/* Signature Experience Spotlight */}
        <SignaturePackageSection
          signaturePackage={signaturePackage}
          onSelectPackage={(pkg) => setSelectedPackageForModal(pkg)}
          onBookPackage={(id) => handleOpenBooking(id)}
        />

        {/* Custom Trip Builder AI Wizard */}
        <CustomTripBuilder />

        {/* Safety & Inclusion Policy Highlights */}
        <InclusionPolicySection
          onOpenPolicyModal={() => setPolicyModalOpen(true)}
        />

        {/* Refined Island Accommodations */}
        <AccommodationSection
          accommodations={ACCOMMODATIONS_SHOWCASE}
          onSelectOption={() => handleOpenBooking()}
        />

        {/* Interactive Horizon Route Map */}
        <InteractiveMapSection
          onSelectLocationForBooking={() => handleScrollToCustom()}
        />

        {/* Live Concierge Call To Action */}
        <ConciergeCTA
          onOpenChat={() => setChatDrawerOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenPolicy={() => setPolicyModalOpen(true)}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        <a
          href="https://wa.me/94715562333?text=Hello%20Unity%20Horizon%20Lanka!%20I%20am%20interested%20in%20a%20tour."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-2xl transition-transform transform hover:scale-110 flex items-center justify-center border-2 border-white"
          title="Chat on WhatsApp"
        >
          <PhoneCall className="w-6 h-6" />
        </a>

        <button
          onClick={() => setChatDrawerOpen(true)}
          className="bg-[#005f48] hover:bg-[#007a5e] text-white px-5 py-3 rounded-full shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2 border-2 border-[#79d8b7]/50"
        >
          <MessageSquare className="w-5 h-5 text-[#95f5d2]" />
          <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
            Concierge Live
          </span>
        </button>
      </div>

      {/* Modals & Slide-over Drawers */}
      <PackageDetailModal
        tourPackage={selectedPackageForModal}
        onClose={() => setSelectedPackageForModal(null)}
        onBookNow={(id) => handleOpenBooking(id)}
      />

      <InclusionPolicyModal
        isOpen={policyModalOpen}
        onClose={() => setPolicyModalOpen(false)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        preselectedPackageId={preselectedPkgId}
        onClose={() => setBookingModalOpen(false)}
      />

      <ChatConciergeDrawer
        isOpen={chatDrawerOpen}
        onClose={() => setChatDrawerOpen(false)}
        onOpenBooking={() => handleOpenBooking()}
        onOpenCustomTrip={handleScrollToCustom}
      />

    </div>
  );
}

export default App;
