'use client';

import React from 'react';
import Link from 'next/link';
import { PageTab } from '../types';
import { Mail, MapPin, Phone, Users } from 'lucide-react';

interface FooterProps {
  setActiveTab?: (tab: PageTab) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const handleScroll = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 w-full bg-gradient-to-b from-[#F8FAF8] to-[#F1F8F3] border-t border-[#DFE9E1] mt-16 text-[#102D23] overflow-hidden">
      {/* Subtle architectural heritage silhouette on bottom-right matching reference layout */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 150"
        className="hidden lg:block pointer-events-none absolute right-6 bottom-12 w-72 h-28 text-[#087A4B] opacity-[0.14]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M20 140h320M45 140V88h55v52M100 140V64h160v76M260 140V88h55v52" />
        <path d="M135 64V44c0-18 45-30 45-30s45 12 45 30v20" />
        <path d="M180 4v10M60 88V72h25v16M275 88V72h25v16" />
        <path d="M120 140v-32a12 12 0 0 1 24 0v32M168 140v-38a12 12 0 0 1 24 0v38M216 140v-32a12 12 0 0 1 24 0v32" />
      </svg>

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-12 md:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-3.5">
          <div className="flex items-center gap-3 font-display font-bold text-base text-[#063D2E]">
            <div className="w-20 h-20 shrink-0 flex items-center justify-center">
              <img
                src="/images/netaji-logo-full.png"
                alt="Netaji Subhash Chandra Bose Welfare Foundation Official Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="leading-snug max-w-[230px]">
              Netaji Subhash Chandra Bose Welfare Foundation
            </span>
          </div>
          <p className="text-sm text-[#68736D] leading-relaxed max-w-xs">
            Dedicated to social welfare, community service and a better tomorrow since 2002.
          </p>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-display font-bold text-xs text-[#063D2E] uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-[#68736D]">
            <li>
              <Link href="/" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                About
              </Link>
            </li>
            <li>
              <Link href="/campaigns" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Campaigns
              </Link>
            </li>
            <li>
              <Link href="/works" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Our Works
              </Link>
            </li>
            <li>
              <Link href="/mission-completed" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Mission Completed
              </Link>
            </li>
            <li>
              <Link href="/article" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Article
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Our Campaigns */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="font-display font-bold text-xs text-[#063D2E] uppercase tracking-wider">
            Our Campaigns
          </h3>
          <ul className="space-y-2 text-sm text-[#68736D]">
            <li>
              <Link href="/campaigns" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Winter Blanket Drive
              </Link>
            </li>
            <li>
              <Link href="/campaigns" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Blood Donation Support
              </Link>
            </li>
            <li>
              <Link href="/campaigns" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Marriage Assistance
              </Link>
            </li>
            <li>
              <Link href="/privacy" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" onClick={handleScroll} className="hover:text-[#063D2E] transition-colors cursor-pointer">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="lg:col-span-3 space-y-3.5">
          <h3 className="font-display font-bold text-xs text-[#063D2E] uppercase tracking-wider">
            Contact Us
          </h3>
          <p className="text-sm text-[#68736D]">
            Together for a better society.
          </p>
          <p className="text-xs text-[#68736D] leading-relaxed">
            Simul Road, Tinplate, Golmuri, Jamshedpur, Jharkhand – 831001
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="tel:+917667936652"
              aria-label="Call Office"
              title="+91 7667936652"
              className="w-8 h-8 rounded-full bg-[#063D2E] hover:bg-[#087A4B] text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:netajisubhasbosesevasamiti@gmail.com"
              aria-label="Email Office"
              title="netajisubhasbosesevasamiti@gmail.com"
              className="w-8 h-8 rounded-full bg-[#063D2E] hover:bg-[#087A4B] text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/contact"
              onClick={handleScroll}
              aria-label="Visit Office Location"
              title="Registered Office"
              className="w-8 h-8 rounded-full bg-[#063D2E] hover:bg-[#087A4B] text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <MapPin className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              onClick={handleScroll}
              aria-label="Volunteer Portal"
              title="Join as Volunteer"
              className="w-8 h-8 rounded-full bg-[#063D2E] hover:bg-[#087A4B] text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <Users className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Dark Green Copyright Bar */}
      <div className="bg-[#063D2E] text-white/85">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2002–2026 Netaji Subhash Chandra Bose Welfare Foundation. All Rights Reserved.</p>
          <p className="text-[#E4F3E9]/85 font-medium tracking-wide">
            Service • Compassion • Community
          </p>
        </div>
      </div>
    </footer>
  );
};
