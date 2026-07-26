import React, { useState } from 'react';
import { TOUR_PACKAGES } from '../data/packages';
import { BookingRequest } from '../types';
import { X, Calendar, Users, ShieldCheck, CheckCircle2, ArrowRight, Heart, Accessibility } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  preselectedPackageId?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  preselectedPackageId,
  onClose,
}) => {
  if (!isOpen) return null;

  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    preselectedPackageId || TOUR_PACKAGES[0].id
  );
  const [startDate, setStartDate] = useState<string>('2026-09-15');
  const [travelers, setTravelers] = useState<number>(2);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [country, setCountry] = useState<string>('United States');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [lgbtqCare, setLgbtqCare] = useState<boolean>(true);
  const [accessibilityNeeded, setAccessibilityNeeded] = useState<boolean>(false);

  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);

  const currentPkg = TOUR_PACKAGES.find((p) => p.id === selectedPkgId) || TOUR_PACKAGES[0];

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const reference = `UHL-${Math.floor(100000 + Math.random() * 900000)}`;

    setConfirmedBooking({
      reference,
      packageName: currentPkg.title,
      duration: currentPkg.duration,
      startDate,
      travelers,
      fullName,
      email,
      phone,
      country
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#ffffff] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-[#bdc9c2]/50 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-[#002117] text-white p-6 sm:p-8 shrink-0 relative border-b border-[#005f48]">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 bg-[#005f48] hover:bg-[#007a5e] text-white p-2.5 rounded-full border border-[#79d8b7]/30 transition-colors shadow-md"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-xs font-bold uppercase tracking-widest text-[#79d8b7] bg-[#005f48]/60 px-3 py-1 rounded-full border border-[#79d8b7]/30 inline-block mb-2">
            Secure Booking Request
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Reserve Your Sri Lanka Tour
          </h2>
          <p className="font-serif italic text-xs text-[#95f5d2] mt-0.5">
            100% Guaranteed Safe & Inclusive Luxury Hospitality
          </p>
        </div>

        {/* Form Body or Confirmation */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {!confirmedBooking ? (
            <form onSubmit={handleSubmitBooking} className="space-y-6">
              
              {/* Package Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#005f48] block mb-2">
                  Select Tour Package
                </label>
                <select
                  value={selectedPkgId}
                  onChange={(e) => setSelectedPkgId(e.target.value)}
                  className="w-full bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm font-semibold text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                >
                  {TOUR_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title} ({pkg.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#005f48] block mb-2">
                    Preferred Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#005f48] block mb-2">
                    Number of Guests ({travelers})
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    className="w-full bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                  />
                </div>
              </div>

              {/* Guest Information */}
              <div className="space-y-4 pt-4 border-t border-[#e2e9ec]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#005f48]">
                  Lead Guest Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number (with country code) *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Country of Residence *"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-sm text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                  />
                </div>
              </div>

              {/* Special Care Options */}
              <div className="pt-4 border-t border-[#e2e9ec] space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#005f48]">
                  Inclusive Hospitality Preferences
                </h4>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#eef5f7] cursor-pointer hover:bg-[#e8eff1] border border-[#e2e9ec]">
                  <input
                    type="checkbox"
                    checked={lgbtqCare}
                    onChange={(e) => setLgbtqCare(e.target.checked)}
                    className="w-4 h-4 text-[#005f48] rounded focus:ring-[#005f48]"
                  />
                  <span className="text-xs font-medium text-[#161d1f] flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-[#005f48]" />
                    Ensure LGBTQ+ Vetted Inclusive Staff & Lodging
                  </span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#eef5f7] cursor-pointer hover:bg-[#e8eff1] border border-[#e2e9ec]">
                  <input
                    type="checkbox"
                    checked={accessibilityNeeded}
                    onChange={(e) => setAccessibilityNeeded(e.target.checked)}
                    className="w-4 h-4 text-[#005f48] rounded focus:ring-[#005f48]"
                  />
                  <span className="text-xs font-medium text-[#161d1f] flex items-center gap-1.5">
                    <Accessibility className="w-4 h-4 text-[#005f48]" />
                    Require Wheelchair / Hydraulic Ramp Vehicle Assistance
                  </span>
                </label>

                <textarea
                  rows={2}
                  placeholder="Additional Dietary or Accessibility Requests (Optional)"
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full bg-[#f4fafd] border border-[#bdc9c2] rounded-xl p-3 text-xs text-[#161d1f] focus:outline-none focus:ring-2 focus:ring-[#005f48]"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-[#e2e9ec] flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#005f48] hover:bg-[#007a5e] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  Confirm Reservation Request
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          ) : (
            /* Booking Confirmation View */
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#95f5d2] text-[#002117] flex items-center justify-center mx-auto border-2 border-[#005f48]">
                <CheckCircle2 className="w-10 h-10 text-[#005f48]" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#005f48] bg-[#95f5d2]/40 px-3 py-1 rounded-full">
                  Reservation Received
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#161d1f] mt-3">
                  Thank You, {confirmedBooking.fullName}!
                </h3>
                <p className="text-sm text-[#3e4944] mt-1 font-sans">
                  Your booking request has been locked with reference <strong className="text-[#005f48]">{confirmedBooking.reference}</strong>.
                </p>
              </div>

              <div className="bg-[#eef5f7] p-6 rounded-2xl text-left border border-[#e2e9ec] space-y-3 text-xs text-[#161d1f]">
                <div className="flex justify-between border-b border-[#bdc9c2]/40 pb-2">
                  <span className="text-[#6e7a74]">Booking Ref:</span>
                  <span className="font-bold text-[#005f48]">{confirmedBooking.reference}</span>
                </div>
                <div className="flex justify-between border-b border-[#bdc9c2]/40 pb-2">
                  <span className="text-[#6e7a74]">Tour Package:</span>
                  <span className="font-bold">{confirmedBooking.packageName}</span>
                </div>
                <div className="flex justify-between border-b border-[#bdc9c2]/40 pb-2">
                  <span className="text-[#6e7a74]">Start Date:</span>
                  <span className="font-bold">{confirmedBooking.startDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6e7a74]">Travelers:</span>
                  <span className="font-bold">{confirmedBooking.travelers} Guest(s)</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={`https://wa.me/94715562333?text=${encodeURIComponent(`Hello Unity Horizon Lanka! I placed reservation ${confirmedBooking.reference} for ${confirmedBooking.packageName} starting ${confirmedBooking.startDate}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                >
                  Direct WhatsApp Instant Confirmation
                </a>

                <button
                  onClick={onClose}
                  className="bg-[#005f48] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
