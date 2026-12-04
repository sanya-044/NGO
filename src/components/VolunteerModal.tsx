import React, { useState } from 'react';
import { X, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VolunteerModal: React.FC<VolunteerModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestArea, setInterestArea] = useState('Winter Blanket & Relief Distribution');
  const [availability, setAvailability] = useState('Weekends');
  const [notes, setNotes] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setSuccess(false);
    setErrorMessage(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/volunteer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          interestArea,
          availability,
          notes,
          botcheck,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setSuccess(true);
      } else {
        setErrorMessage(
          data.error || 'Failed to submit volunteer application. Please try again.'
        );
      }
    } catch {
      setErrorMessage('Network connection error. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="volunteer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#063D2E]/50 backdrop-blur-xs"
    >
      <div className="bg-white border border-[#DFE9E1] rounded-[26px] w-full max-w-lg overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
        <div className="p-6 bg-[#063D2E] text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/12 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-[#E4F3E9]" />
            </div>
            <h2 id="volunteer-modal-title" className="font-display text-xl font-bold">
              Volunteer Registration
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {success ? (
            <div className="p-4 text-center space-y-4">
              <div className="w-14 h-14 bg-[#E4F3E9] text-[#087A4B] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#102D23]">
                Welcome aboard!
              </h3>
              <p className="text-sm text-[#68736D] leading-relaxed">
                Thank you for applying to volunteer with Netaji Subhash Chandra Bose Welfare Foundation. Our coordinator will contact you shortly at{' '}
                <span className="font-semibold text-[#063D2E]">{email}</span>.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-6 py-2.5 bg-[#063D2E] text-white text-xs font-bold rounded-full cursor-pointer hover:bg-[#087A4B] transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 bg-[#fde8e8] border border-[#f8b4b4] text-[#9b1c1c] rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#c81e1e] shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setErrorMessage(null)}
                    className="font-bold underline ml-2 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="volunteer_website_hp">Leave this field blank</label>
                <input
                  id="volunteer_website_hp"
                  type="text"
                  name="website_hp"
                  value={botcheck}
                  onChange={(e) => setBotcheck(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="volunteer-fullname"
                  className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="volunteer-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full bg-[#F8FAF8] border border-[#DFE9E1] rounded-xl px-4 py-2.5 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="volunteer-email"
                    className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="volunteer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#F8FAF8] border border-[#DFE9E1] rounded-xl px-4 py-2.5 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="volunteer-phone"
                    className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="volunteer-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#F8FAF8] border border-[#DFE9E1] rounded-xl px-4 py-2.5 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="volunteer-interest"
                  className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                >
                  Primary Field Interest
                </label>
                <select
                  id="volunteer-interest"
                  value={interestArea}
                  onChange={(e) => setInterestArea(e.target.value)}
                  className="w-full bg-[#F8FAF8] border border-[#DFE9E1] rounded-xl px-4 py-2.5 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none"
                >
                  <option value="Winter Blanket & Relief Distribution">
                    Winter Blanket &amp; Relief Distribution
                  </option>
                  <option value="Blood Donation Camps & TMH Patient Welfare">
                    Blood Donation Camps &amp; TMH Patient Welfare
                  </option>
                  <option value="Daughters' Marriage Assistance Program">
                    Daughters&apos; Marriage Assistance Program
                  </option>
                  <option value="Disability & Vulnerable Community Aid">
                    Disability &amp; Vulnerable Community Aid
                  </option>
                  <option value="Community Events & Youth Mobilization">
                    Community Events &amp; Youth Mobilization
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="volunteer-availability"
                  className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                >
                  Availability
                </label>
                <select
                  id="volunteer-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full bg-[#F8FAF8] border border-[#DFE9E1] rounded-xl px-4 py-2.5 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none"
                >
                  <option value="Weekends">Weekends Only</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Full Time">Full-Time Field Deployment</option>
                  <option value="Remote Digital Volunteer">Remote Digital Volunteer</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="volunteer-notes"
                  className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="volunteer-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any past social work experience or specific skills..."
                  className="w-full bg-[#F8FAF8] border border-[#DFE9E1] rounded-xl px-4 py-2.5 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm py-3.5 px-5 rounded-full transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
              >
                {isSubmitting ? 'Submitting Application...' : 'Complete Volunteer Signup'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
