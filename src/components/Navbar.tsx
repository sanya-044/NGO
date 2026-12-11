'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PageTab } from '../types';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  activeTab?: PageTab;
  setActiveTab?: (tab: PageTab) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Campaigns', href: '/campaigns' },
    { label: 'Mission Completed', href: '/mission-completed' },
    { label: 'Our Works', href: '/works' },
    { label: 'Article', href: '/article' },
    { label: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const getIsActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-[#DFE9E1] shadow-[0_6px_24px_-8px_rgba(6,61,46,0.12)]'
          : 'bg-[#F8FAF8]/85 backdrop-blur-md border-[#DFE9E1]/80'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1260px] mx-auto flex justify-between items-center px-4 sm:px-8 lg:px-10 h-[92px]"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={handleNavClick}
          className="font-display font-bold text-[15px] sm:text-base md:text-[17px] text-[#102D23] flex items-center gap-3 tracking-tight hover:opacity-90 transition-opacity text-left cursor-pointer group shrink-0"
        >
          <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
            <img
              src="/images/netaji-logo-full.png"
              alt="Netaji Subhash Chandra Bose Welfare Foundation Official Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="leading-tight line-clamp-2 max-w-[190px] sm:max-w-[270px] lg:max-w-none">
            Netaji Subhash Chandra Bose Welfare Foundation
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          {navLinks.map((link) => {
            const isActive = getIsActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`relative whitespace-nowrap font-medium text-sm transition-colors duration-200 py-2 cursor-pointer ${
                  isActive
                    ? 'text-[#063D2E] font-bold'
                    : 'text-[#68736D] hover:text-[#063D2E]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#063D2E] transition-all duration-200 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop Get Involved CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            onClick={handleNavClick}
            className="group bg-[#063D2E] text-white hover:bg-[#087A4B] font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 flex items-center gap-2 shadow-[0_6px_18px_-4px_rgba(6,61,46,0.35)] cursor-pointer active:scale-95"
          >
            <span>Get Involved</span>
            <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#063D2E] hover:bg-[#E4F3E9] rounded-xl transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-white/95 backdrop-blur-md border-b border-[#DFE9E1] ${
          mobileMenuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <div className="px-5 py-4 flex flex-col gap-1.5">
          {navLinks.map((link) => {
            const isActive = getIsActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`text-left py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#E4F3E9] text-[#063D2E] font-bold'
                    : 'text-[#102D23] hover:bg-[#F1F8F3]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={handleNavClick}
            className="mt-2 bg-[#063D2E] text-white hover:bg-[#087A4B] font-semibold text-sm py-3 px-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Get Involved</span>
            <ArrowRight className="w-4 h-4 text-[#E4F3E9]" />
          </Link>
        </div>
      </div>
    </header>
  );
};
