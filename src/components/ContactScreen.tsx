'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

interface ContactScreenProps {
  openVolunteerModal?: () => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({
  openVolunteerModal: propOpenVolunteerModal,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const modalContext = useModal();

  const handleOpenVolunteer = () => {
    if (propOpenVolunteerModal) {
      propOpenVolunteerModal();
    } else {
      modalContext.openVolunteerModal();
    }
  };

  const scrollToForm = () => {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('contact-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    setSubmittedMessage(null);

    const trimmedFirst = firstName.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedFirst || !trimmedEmail || !trimmedMsg) {
      setErrorMessage('Please enter your first name, email address, and message.');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: trimmedFirst,
          lastName: lastName.trim(),
          email: trimmedEmail,
          subject,
          message: trimmedMsg,
          botcheck,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setSubmittedMessage(data.message || 'Your message has been received! We will respond promptly.');
        setFirstName('');
        setLastName('');
        setEmail('');
        setMessage('');
      } else {
        setErrorMessage(
          data.error || 'Failed to send message. Please try again or contact us directly.'
        );
      }
    } catch {
      setErrorMessage(
        'Network connection error. Please check your internet connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F7FAF8] text-[#102D23] overflow-hidden">
      <DecorativeBackground />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-24 right-8 w-16 h-16 animate-float-slow opacity-65"
      />
      <LeafAccent
        variant="b"
        className="hidden lg:block absolute top-[34rem] left-6 w-14 h-14 animate-float-gentle opacity-55"
      />

      {/* 1. CONTACT HERO SECTION */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-10 pb-10 md:pt-14 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-bold text-[11px] tracking-wider uppercase shadow-2xs">
                <MessageSquare className="w-3.5 h-3.5 text-[#087A4B]" />
                <span>We Would Love To Hear From You</span>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#102D23] tracking-tight leading-[1.1]">
                Let&apos;s Start a Conversation.
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="text-base sm:text-lg text-[#68736D] leading-relaxed max-w-xl">
                Have questions about our initiatives or community projects? Reach out to us and become a part of our journey towards meaningful community impact.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all shadow-[0_12px_28px_-8px_rgba(6,61,46,0.4)] inline-flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Send a Message</span>
                  <ArrowDown className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={handleOpenVolunteer}
                  className="group bg-white border border-[#DFE9E1] hover:border-[#063D2E] text-[#102D23] hover:bg-[#E4F3E9]/50 font-semibold text-sm px-6 py-3.5 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-2xs"
                >
                  <UserPlus className="w-4 h-4 text-[#087A4B]" />
                  <span>Apply as Volunteer</span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Hero Column */}
          <div className="lg:col-span-6">
            <Reveal delay={110}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[36px] bg-gradient-to-tr from-[#E4F3E9]/90 via-[#E4F3E9]/40 to-transparent -z-10"
                />
                <div className="aspect-[16/10] rounded-[28px] overflow-hidden border border-[#DFE9E1] shadow-[0_24px_56px_-16px_rgba(6,61,46,0.2)] bg-[#E4F3E9] relative group">
                  <img
                    src="/images/disability-community-aid.jpg"
                    alt="Netaji Subhash Chandra Bose Welfare Foundation volunteers engaging with families in Jamshedpur"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063D2E]/45 via-transparent to-transparent" />

                  <div className="absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-md border border-[#DFE9E1] rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 max-w-[92%] sm:max-w-sm">
                    <div className="w-10 h-10 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#087A4B]" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#102D23] leading-snug">
                        Jamshedpur Headquarters
                      </p>
                      <p className="text-[11px] text-[#68736D]">
                        Mon – Sat • 10:00 AM – 6:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. QUICK CONTACT HIGHLIGHTS STRIP */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Reveal delay={0}>
            <div className="bg-white border border-[#DFE9E1] rounded-2xl p-5 shadow-[0_8px_26px_-14px_rgba(6,61,46,0.08)] hover:border-[#087A4B]/50 transition-all flex items-start gap-4 h-full">
              <div className="w-11 h-11 rounded-full bg-[#E4F3E9] text-[#087A4B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                  Registered Office
                </p>
                <p className="font-display text-sm font-bold text-[#102D23] mt-0.5">
                  Simul Road, Tinplate, Golmuri
                </p>
                <p className="text-xs text-[#68736D] mt-0.5">
                  Jamshedpur, East Singhbhum, Jharkhand – 831001
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <a
              href="tel:+917667936652"
              className="bg-white border border-[#DFE9E1] rounded-2xl p-5 shadow-[0_8px_26px_-14px_rgba(6,61,46,0.08)] hover:border-[#087A4B]/50 hover:-translate-y-0.5 transition-all flex items-start gap-4 h-full group"
            >
              <div className="w-11 h-11 rounded-full bg-[#E4F3E9] text-[#087A4B] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                  Office Helpline
                </p>
                <p className="font-display text-base font-bold text-[#102D23] group-hover:text-[#063D2E] mt-0.5">
                  +91 7667936652
                </p>
                <p className="text-xs text-[#68736D] mt-0.5">
                  Monday – Saturday, 10 AM – 6 PM IST
                </p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={140}>
            <a
              href="mailto:netajisubhasbosesevasamiti@gmail.com"
              className="bg-white border border-[#DFE9E1] rounded-2xl p-5 shadow-[0_8px_26px_-14px_rgba(6,61,46,0.08)] hover:border-[#087A4B]/50 hover:-translate-y-0.5 transition-all flex items-start gap-4 h-full group"
            >
              <div className="w-11 h-11 rounded-full bg-[#E4F3E9] text-[#087A4B] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                  Email Direct
                </p>
                <p className="font-display text-sm font-bold text-[#102D23] group-hover:text-[#063D2E] mt-0.5 break-all">
                  netajisubhasbosesevasamiti@gmail.com
                </p>
                <p className="text-xs text-[#68736D] mt-0.5">
                  For partnerships, press &amp; inquiries
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 3. MAIN CONTACT SECTION (Form + Office Details + Volunteer Card) */}
      <section
        id="contact-form-section"
        className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-6 pb-16 scroll-mt-24"
      >
        {submittedMessage && (
          <div className="mb-8 p-4 bg-[#E4F3E9] border border-[#1B9B65]/40 text-[#063D2E] rounded-2xl flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2.5 font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#087A4B] shrink-0" />
              <span>{submittedMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setSubmittedMessage(null)}
              className="text-xs text-[#063D2E] font-bold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {errorMessage && (
          <div className="mb-8 p-4 bg-[#fde8e8] border border-[#f8b4b4] text-[#9b1c1c] rounded-2xl flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2.5 font-semibold text-sm">
              <AlertCircle className="w-5 h-5 text-[#c81e1e] shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="text-xs text-[#9b1c1c] font-bold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <div className="bg-white border border-[#DFE9E1] rounded-[28px] p-6 sm:p-8 lg:p-10 shadow-[0_16px_44px_-18px_rgba(6,61,46,0.1)]">
                <div className="mb-7 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-[2.5px] rounded-full bg-[#087A4B]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                      Direct Inquiry
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23]">
                    Get in Touch
                  </h2>
                  <p className="text-sm text-[#68736D]">
                    Send us a message and our Jamshedpur office team will get back to you promptly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Anti-spam honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact_website_hp">Leave this field blank</label>
                    <input
                      id="contact_website_hp"
                      type="text"
                      name="website_hp"
                      value={botcheck}
                      onChange={(e) => setBotcheck(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                      >
                        First Name <span className="text-[#087A4B]">*</span>
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        required
                        maxLength={100}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="w-full bg-[#F7FAF8] border border-[#DFE9E1] rounded-xl px-4 py-3 text-sm text-[#102D23] placeholder:text-[#68736D]/60 focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-last-name"
                        className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="contact-last-name"
                        type="text"
                        maxLength={100}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                        className="w-full bg-[#F7FAF8] border border-[#DFE9E1] rounded-xl px-4 py-3 text-sm text-[#102D23] placeholder:text-[#68736D]/60 focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                    >
                      Email Address <span className="text-[#087A4B]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-[#F7FAF8] border border-[#DFE9E1] rounded-xl px-4 py-3 text-sm text-[#102D23] placeholder:text-[#68736D]/60 focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#F7FAF8] border border-[#DFE9E1] rounded-xl px-4 py-3 text-sm text-[#102D23] focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none transition-all"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Program & Community Query">Program &amp; Community Query</option>
                      <option value="Corporate Partnership">Corporate Partnership</option>
                      <option value="Media & Press Inquiry">Media &amp; Press Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#063D2E] uppercase tracking-wider mb-1.5"
                    >
                      Your Message <span className="text-[#087A4B]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      maxLength={5000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we assist you or collaborate?"
                      className="w-full bg-[#F7FAF8] border border-[#DFE9E1] rounded-xl p-4 text-sm text-[#102D23] placeholder:text-[#68736D]/60 focus:ring-2 focus:ring-[#063D2E] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm py-3.5 px-7 rounded-full transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_24px_-6px_rgba(6,61,46,0.35)] disabled:opacity-60 active:scale-95"
                  >
                    <Send className="w-4 h-4 text-[#E4F3E9]" />
                    <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                    <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

          {/* Office Details & Volunteer Card Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={100}>
              <div className="bg-[#063D2E] text-white rounded-[28px] p-8 shadow-[0_22px_54px_-16px_rgba(6,61,46,0.34)] relative overflow-hidden space-y-6">
                <img
                  src="/images/netaji-samiti-banner.jpg"
                  alt="Netaji Subhash Seva Samiti Official Headquarters Banner"
                  className="absolute inset-0 w-full h-full object-cover opacity-15"
                />

                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/12 text-[#E4F3E9] text-[11px] font-bold uppercase tracking-wider mb-2.5">
                      Headquarters
                    </span>
                    <h2 className="font-display text-2xl font-bold">Visit Our Main Office</h2>
                  </div>

                  <div className="space-y-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-[#E4F3E9]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Registered Head Office</p>
                        <p className="text-xs text-white/80 leading-relaxed mt-0.5">
                          Simul Road, Tinplate, Post: Golmuri, Jamshedpur, East Singhbhum, Jharkhand – 831001, India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-[#E4F3E9]" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">Email Us</p>
                        <a
                          href="mailto:netajisubhasbosesevasamiti@gmail.com"
                          className="text-xs text-[#E4F3E9] hover:text-white hover:underline transition-colors break-all"
                        >
                          netajisubhasbosesevasamiti@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-[#E4F3E9]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Call Office / Helpline</p>
                        <a
                          href="tel:+917667936652"
                          className="text-xs text-[#E4F3E9] hover:text-white hover:underline transition-colors"
                        >
                          +91 7667936652
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <div className="flex items-center gap-2 text-xs text-white/90 font-medium">
                      <ShieldCheck className="w-4 h-4 text-[#1B9B65] shrink-0" />
                      <span>Office hours: Monday – Saturday, 10:00 AM – 6:00 PM IST</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Volunteer Signup Card */}
            <Reveal delay={140}>
              <div className="bg-gradient-to-br from-[#E4F3E9] via-[#F1F8F3] to-white border border-[#DFE9E1] rounded-[26px] p-7 shadow-[0_12px_32px_-16px_rgba(6,61,46,0.1)] space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#DFE9E1] text-[#087A4B] flex items-center justify-center shrink-0 shadow-2xs">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-[#102D23] text-xl">
                      Join Our Team
                    </h3>
                    <p className="text-sm text-[#68736D] mt-1 leading-relaxed">
                      Become an active field or social welfare volunteer for Netaji Subhash Chandra Bose Welfare Foundation across Jamshedpur and East Singhbhum.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenVolunteer}
                  className="group w-full bg-[#063D2E] text-white hover:bg-[#087A4B] font-semibold text-sm py-3.5 px-5 rounded-full transition-all cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm active:scale-98"
                >
                  <UserPlus className="w-4 h-4 text-[#E4F3E9]" />
                  <span>Sign Up to Volunteer</span>
                  <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
