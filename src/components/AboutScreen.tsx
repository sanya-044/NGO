'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { PageTab } from '../types';
import {
  ArrowRight,
  Award,
  Compass,
  Eye,
  HeartHandshake,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  Shield,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import { GOVERNING_BODY_MEMBERS, KEY_LEADERS } from '../data/leadershipData';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

interface AboutScreenProps {
  setActiveTab?: (tab: PageTab) => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = () => {
  const router = useRouter();

  const handleNavigate = (path: string) => {
    router.push(path);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToHistory = () => {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('history-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const milestones = [
    {
      year: '2002',
      title: 'Inception in Jamshedpur',
      description:
        'Established by Founder Shri Gautam De and formally inaugurated by Anand Bihari Dubey, Rakeshwar Pandey, and Shri Babar Khan.',
    },
    {
      year: '2002–2025',
      title: 'Two Decades of Field Welfare',
      description:
        'Organized winter blanket drives, blood donation camps, TMH patient fruit & nutrition aid, daughters’ marriage support, and disaster relief.',
    },
    {
      year: '2026',
      title: 'Strengthened Leadership & Coordination',
      description:
        'Expanded organizational outreach across Jamshedpur and Jharkhand under National President Shri Supriyo Bhattacharya and the Governing Body.',
    },
  ];

  const coreValues = [
    {
      icon: Shield,
      title: 'Direct Field Welfare',
      desc: 'From emergency medical patient support to winter relief and marriage assistance, our volunteers work directly on the ground.',
    },
    {
      icon: Sprout,
      title: 'Grassroots Commitment',
      desc: 'Over two decades of continuous, steadfast service rooted in Jamshedpur, East Singhbhum, and regional Jharkhand.',
    },
    {
      icon: HeartHandshake,
      title: 'Human-Centric Service',
      desc: 'Every initiative is guided by compassion, ensuring aid reaches those who need it most without delay or discrimination.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#F6FAF7] text-[#102D23] overflow-hidden">
      <DecorativeBackground />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-24 right-8 w-16 h-16 animate-float-slow opacity-65"
      />
      <LeafAccent
        variant="b"
        className="hidden lg:block absolute top-[44rem] left-6 w-14 h-14 animate-float-gentle opacity-55"
      />

      {/* 1. HERO SECTION */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-semibold text-xs tracking-wide shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-[#087A4B]" />
                <span>Jamshedpur, Jharkhand • Established 2002</span>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#102D23] tracking-tight leading-[1.1]">
                Rooted in Integrity, Driven by Community.
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="text-base sm:text-lg text-[#68736D] leading-relaxed max-w-xl">
                Netaji Subhash Chandra Bose Seva Samity is dedicated to selfless community service, healthcare assistance, and empowering underprivileged families across Jamshedpur, East Singhbhum, and Jharkhand since 2002.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleNavigate('/campaigns')}
                  className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all shadow-[0_12px_28px_-8px_rgba(6,61,46,0.4)] inline-flex items-center gap-2.5 cursor-pointer active:scale-95"
                >
                  <Users className="w-4 h-4 text-[#E4F3E9]" />
                  <span>Explore Our Activities</span>
                  <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={scrollToHistory}
                  className="group bg-white border border-[#DFE9E1] hover:border-[#063D2E] text-[#102D23] hover:bg-[#F1F8F3] font-semibold text-sm px-6 py-3.5 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-2xs"
                >
                  <Compass className="w-4 h-4 text-[#087A4B]" />
                  <span>Discover Our Journey</span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <Reveal delay={110}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-[#E4F3E9]/90 via-[#F1F8F3]/50 to-transparent -z-10"
                />
                <div className="aspect-[16/11] rounded-[28px] overflow-hidden border border-[#DFE9E1] shadow-[0_24px_56px_-16px_rgba(6,61,46,0.2)] bg-[#E4F3E9] relative group">
                  <img
                    src="/images/about-community-homage.jpg"
                    alt="Netaji Subhash Chandra Bose Seva Samity leaders and community members paying homage to Netaji"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063D2E]/35 via-transparent to-transparent" />

                  {/* Floating Impact Info Card */}
                  <div className="absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-md border border-[#DFE9E1] rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 max-w-[92%] sm:max-w-xs">
                    <div className="w-10 h-10 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-[#087A4B]" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#102D23] leading-snug">
                        Serving Communities for Over 2 Decades
                      </p>
                      <p className="text-[11px] text-[#68736D]">
                        Est. 2002 • East Singhbhum, Jharkhand
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. PILLARS OF THE SEVA SAMITY */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-14 border-t border-[#DFE9E1]">
        <Reveal>
          <div className="mb-12 text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#087A4B]">
              <span className="w-6 h-[2px] rounded-full bg-[#1B9B65]" />
              <span className="px-3.5 py-1 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E]">
                Our Leadership
              </span>
              <span className="w-6 h-[2px] rounded-full bg-[#1B9B65]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102D23] tracking-tight">
              Pillars of the Seva Samity
            </h2>
            <p className="text-sm sm:text-base text-[#68736D] leading-relaxed">
              Guided by dedicated leadership, we continue to serve with purpose, integrity, and compassion across Jharkhand.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_LEADERS.map((leader, idx) => (
            <Reveal key={leader.id} delay={idx * 90}>
              <article className="bg-white border border-[#DFE9E1] rounded-[24px] overflow-hidden shadow-[0_12px_32px_-14px_rgba(6,61,46,0.1)] hover:shadow-[0_22px_48px_-14px_rgba(6,61,46,0.18)] hover:-translate-y-1 hover:border-[#087A4B]/50 transition-all duration-300 flex flex-col h-full group">
                {/* Large Consistent Portrait Container */}
                <div className="aspect-[4/3] w-full bg-[#F1F8F3] overflow-hidden border-b border-[#DFE9E1]">
                  {leader.imageUrl ? (
                    <img
                      src={leader.imageUrl}
                      alt={leader.imageAlt || leader.name}
                      className="w-full h-full object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#E4F3E9] to-[#F1F8F3] flex items-center justify-center p-6">
                      <div className="w-24 h-24 rounded-full bg-[#063D2E] text-white flex items-center justify-center font-extrabold text-3xl tracking-wider shadow-md border-4 border-white">
                        {leader.initials}
                      </div>
                    </div>
                  )}
                </div>

                {/* Leader Info */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow">
                  <h3 className="font-display text-xl font-bold text-[#102D23] leading-snug">
                    {leader.name}
                  </h3>
                  <p className="inline-block w-fit text-[11px] font-bold text-[#087A4B] bg-[#E4F3E9] px-3 py-1 rounded-full uppercase tracking-wider mt-2">
                    {leader.role}
                  </p>

                  {leader.badges && leader.badges.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {leader.badges.map((badge, bIdx) => (
                        <span
                          key={bIdx}
                          className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F6FAF7] text-[#102D23] border border-[#DFE9E1]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-sm sm:text-[15px] text-[#68736D] mt-4 leading-relaxed flex-grow">
                    {leader.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. HISTORY, MISSION & VISION */}
      <section
        id="history-section"
        className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-10 scroll-mt-24"
      >
        <Reveal>
          <div className="relative bg-gradient-to-br from-[#F1F8F3] via-white to-[#E4F3E9]/65 border border-[#DFE9E1] rounded-[30px] p-6 sm:p-10 lg:p-12 shadow-[0_16px_46px_-18px_rgba(6,61,46,0.1)] overflow-hidden">
            {/* Subtle Heritage Watermark */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -right-12 -bottom-12 w-72 h-72 opacity-[0.06] grayscale"
            >
              <img src="/images/netaji-logo-full.png" alt="" className="w-full h-full object-contain" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Side: History & Timeline */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-[2.5px] rounded-full bg-[#087A4B]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                      Established 2002
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23] tracking-tight">
                    Our History &amp; Inception
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] text-[#68736D] leading-relaxed">
                  <p>
                    Established in <strong className="text-[#102D23]">2002</strong> by Founder <strong className="text-[#102D23]">Shri Gautam De</strong>, Netaji Subhash Chandra Bose Seva Samity was formally inaugurated by distinguished community leaders <strong className="text-[#102D23]">Anand Bihari Dubey</strong> (now National Vice President), <strong className="text-[#102D23]">Rakeshwar Pandey</strong> (National Executive President &amp; National Secretary, INTUC), and <strong className="text-[#102D23]">Shri Babar Khan</strong>.
                  </p>
                  <p>
                    For more than two decades, the Samity has remained at the forefront of direct public welfare: organizing extensive winter blanket donation drives, regular blood donation camps, fruit and nutrition distribution at Tata Main Hospital (TMH), financial assistance for marriages of daughters from impoverished families, and comprehensive community disaster relief.
                  </p>
                </div>

                {/* Vertical Progress Timeline */}
                <div className="pt-2 space-y-5 relative before:content-[''] before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#DFE9E1]">
                  {milestones.map((item) => (
                    <div key={item.year} className="relative pl-9">
                      <span className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[#E4F3E9] border-2 border-[#087A4B] flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full bg-[#063D2E]" />
                      </span>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#063D2E] bg-[#E4F3E9] px-2.5 py-0.5 rounded-full">
                          {item.year}
                        </span>
                        <h3 className="font-display text-base font-bold text-[#102D23]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#68736D] leading-relaxed mt-1.5">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate('/article')}
                    className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all shadow-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Newspaper className="w-4 h-4 text-[#E4F3E9]" />
                    <span>Read Economic Wires Story</span>
                    <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              {/* Right Side: Mission & Vision Cards */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-gradient-to-b from-white to-[#F6FAF7] border border-[#DFE9E1] rounded-[24px] p-6 sm:p-7 shadow-[0_10px_28px_-14px_rgba(6,61,46,0.1)] hover:-translate-y-1 hover:border-[#087A4B]/50 transition-all duration-300 flex flex-col">
                  <div className="w-14 h-14 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] flex items-center justify-center mb-5">
                    <Target className="w-6 h-6 text-[#087A4B]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#102D23] mb-3">
                    Our Mission
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#68736D] leading-relaxed">
                    To serve humanity with unwavering devotion inspired by Netaji Subhash Chandra Bose. We ensure immediate assistance reaches the most vulnerable members of society, fostering dignity, healthcare access, and social equality across all sections.
                  </p>
                </div>

                <div className="bg-gradient-to-b from-white to-[#F6FAF7] border border-[#DFE9E1] rounded-[24px] p-6 sm:p-7 shadow-[0_10px_28px_-14px_rgba(6,61,46,0.1)] hover:-translate-y-1 hover:border-[#087A4B]/50 transition-all duration-300 flex flex-col">
                  <div className="w-14 h-14 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] flex items-center justify-center mb-5">
                    <Eye className="w-6 h-6 text-[#087A4B]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#102D23] mb-3">
                    Our Vision
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#68736D] leading-relaxed">
                    A compassionate, resilient, and inclusive community across Jamshedpur and Jharkhand where underprivileged families, patients, and youth receive timely support and live with dignity and self-reliance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. OUR VALUES & COMMITMENTS */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-14">
        <Reveal>
          <div className="mb-10 text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#087A4B]">
              <span className="w-6 h-[2px] rounded-full bg-[#1B9B65]" />
              <span className="px-3.5 py-1 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E]">
                Our Core Values
              </span>
              <span className="w-6 h-[2px] rounded-full bg-[#1B9B65]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102D23] tracking-tight">
              Our Values &amp; Commitments
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <Reveal key={val.title} delay={idx * 80}>
                <div className="bg-white border border-[#DFE9E1] rounded-[22px] p-6 sm:p-7 shadow-[0_8px_26px_-14px_rgba(6,61,46,0.08)] hover:shadow-[0_16px_36px_-14px_rgba(6,61,46,0.15)] hover:-translate-y-0.5 hover:border-[#087A4B]/50 transition-all duration-300 flex items-start gap-4 h-full">
                  <div className="w-12 h-12 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#087A4B]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#102D23] mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#68736D] leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. EXECUTIVE & GOVERNING BODY */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-10 py-14 border-t border-[#DFE9E1]">
        <Reveal>
          <div className="mb-12 text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#087A4B]">
              <span className="w-6 h-[2px] rounded-full bg-[#1B9B65]" />
              <span className="px-3.5 py-1 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E]">
                Our Team
              </span>
              <span className="w-6 h-[2px] rounded-full bg-[#1B9B65]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102D23] tracking-tight">
              Executive &amp; Governing Body
            </h2>
            <p className="text-sm sm:text-base text-[#68736D] leading-relaxed">
              A dedicated team of office-bearers working together to coordinate grassroots welfare and community outreach across Jharkhand.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:grid-rows-[auto_repeat(2,minmax(0,1fr))] lg:grid-rows-2 gap-5 lg:gap-6 items-stretch">
          {GOVERNING_BODY_MEMBERS.map((leader, idx) => (
            <Reveal
              key={leader.id}
              delay={idx * 65}
              className={`h-full ${idx === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}
            >
              <article
                className={`h-full bg-white border border-[#DFE9E1] rounded-[22px] p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(6,61,46,0.08)] hover:border-[#087A4B]/50 hover:shadow-[0_16px_36px_-14px_rgba(6,61,46,0.14)] transition-all duration-300 flex flex-col gap-4 ${
                  idx === 0
                    ? 'border-t-4 border-t-[#087A4B] lg:p-7 lg:gap-5'
                    : ''
                }`}
              >
                {/* Unified Card Header (Avatar/Photo + Name + Designation) */}
                <div className="flex items-center gap-4">
                  {leader.imageUrl ? (
                    <div className={`rounded-2xl overflow-hidden border border-[#DFE9E1] shadow-xs shrink-0 bg-[#E4F3E9] ${idx === 0 ? 'w-[4.5rem] h-[4.5rem] lg:w-20 lg:h-20' : 'w-16 h-16'}`}>
                      <img
                        src={leader.imageUrl}
                        alt={leader.imageAlt || leader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div aria-hidden="true" className="w-16 h-16 rounded-2xl bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center font-display font-extrabold text-xl shrink-0 border border-[#DFE9E1]">
                      {leader.initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className={`font-display font-bold text-[#102D23] leading-snug ${idx === 0 ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'}`}>
                      {leader.name}
                    </h3>
                    <p className="inline-block text-[11px] font-bold text-[#087A4B] bg-[#E4F3E9] px-2.5 py-0.5 rounded-full uppercase tracking-wider mt-1">
                      {leader.role}
                    </p>
                  </div>
                </div>

                {leader.badges && leader.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {leader.badges.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="text-xs leading-snug font-medium px-2.5 py-1 rounded-full bg-[#F6FAF7] text-[#102D23] border border-[#DFE9E1]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}

                <p className={`text-sm sm:text-[15px] text-[#68736D] leading-relaxed ${idx === 0 ? 'lg:text-base' : ''}`}>
                  {leader.bio}
                </p>

                {leader.quote && (
                  <blockquote className="p-4 rounded-xl bg-[#F1F8F3] border border-[#DFE9E1] text-sm text-[#102D23] italic leading-relaxed">
                    <span>&ldquo;{leader.quote}&rdquo;</span>
                    {leader.quoteAuthor && (
                      <footer className="text-xs font-bold text-[#087A4B] not-italic mt-1.5">
                        — {leader.quoteAuthor}
                      </footer>
                    )}
                  </blockquote>
                )}

                {(leader.phone || leader.email) && (
                  <div className="pt-3.5 border-t border-[#DFE9E1] space-y-2 text-sm text-[#68736D] mt-auto">
                    {leader.phone && leader.phone.length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap">
                        <Phone aria-hidden="true" className="w-4 h-4 text-[#087A4B] shrink-0" />
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {leader.phone.map((ph, pIdx) => (
                            <React.Fragment key={pIdx}>
                              <a
                                href={`tel:${ph.replace(/[^0-9+]/g, '')}`}
                                className="font-semibold text-[#063D2E] hover:text-[#087A4B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087A4B] transition-colors"
                                title={`Call ${leader.name}`}
                              >
                                {ph}
                              </a>
                              {pIdx < leader.phone!.length - 1 && (
                                <span aria-hidden="true" className="text-[#DFE9E1]">•</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}

                    {leader.email && (
                      <div className="flex items-start gap-2 min-w-0">
                        <Mail aria-hidden="true" className="w-4 h-4 mt-0.5 text-[#087A4B] shrink-0" />
                        <a
                          href={`mailto:${leader.email}`}
                          className="min-w-0 break-all font-semibold text-[#063D2E] hover:text-[#087A4B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087A4B] transition-colors"
                          title={`Email ${leader.name}`}
                        >
                          {leader.email}
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. HONORING SERVICE / RECOGNITION SECTION */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-10">
        <Reveal>
          <div className="bg-gradient-to-r from-white via-white to-[#F1F8F3] border border-[#DFE9E1] rounded-[28px] overflow-hidden shadow-[0_18px_48px_-16px_rgba(6,61,46,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 bg-[#063D2E] relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden group">
                <img
                  src="/images/anand-bihari-dubey-felicitation.jpg"
                  alt="National Vice President Anand Bihari Dubey presenting sacred Maa Durga memento"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-bold text-xs">
                  <Award className="w-3.5 h-3.5 text-[#087A4B]" />
                  <span>Public Recognition &amp; Civic Engagement</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23] tracking-tight leading-snug">
                  Honoring Service, Elevating Community Representation
                </h2>

                <div className="space-y-3 text-sm sm:text-[15px] text-[#68736D] leading-relaxed">
                  <p>
                    Throughout more than two decades of public dedication, Netaji Subhash Chandra Bose Seva Samity’s leadership has consistently interfaced with prominent national and state representatives to advocate for grassroots social welfare, sports infrastructure, and aid for vulnerable families across Jharkhand.
                  </p>
                  <p>
                    National Vice President <strong className="text-[#102D23]">Anand Bihari Dubey</strong>—a veteran soldier of the Indian Army, sports administrator, and district leader—embodies our commitment to bridging institutional governance with hands-on community service.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#063D2E] font-semibold">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE9E1]">
                    <Shield className="w-3.5 h-3.5 text-[#087A4B]" />
                    <span>Indian Army Veteran Stature</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE9E1]">
                    <Award className="w-3.5 h-3.5 text-[#087A4B]" />
                    <span>Jharkhand Boxing &amp; Olympic Leadership</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE9E1]">
                    <Users className="w-3.5 h-3.5 text-[#087A4B]" />
                    <span>Grassroots Public Representation</span>
                  </span>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleNavigate('/article')}
                    className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. YOUTH INSPIRATION & VIVEKANANDA JAYANTI FEATURE */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-10">
        <Reveal>
          <div className="bg-white border border-[#DFE9E1] rounded-[28px] overflow-hidden shadow-[0_18px_48px_-16px_rgba(6,61,46,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 space-y-5 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-bold text-xs">
                  <Users className="w-3.5 h-3.5 text-[#087A4B]" />
                  <span>Youth Awakening &amp; National Service</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23] tracking-tight leading-snug">
                  Source of Inspiration for Youth: Service, Sacrifice &amp; Humanity
                </h2>

                <div className="space-y-3 text-sm sm:text-[15px] text-[#68736D] leading-relaxed">
                  <p>
                    Guided by the timeless ideals of Netaji Subhash Chandra Bose and Swami Vivekananda, the Samity organizes National Youth Day commemorations, civic tributes, and direct aid distribution for underprivileged families across Jamshedpur.
                  </p>
                  <p>
                    Through collective participation of community elders, youth volunteers, and local leaders, every gathering turns remembrance into practical service—supporting the needy and inspiring the next generation toward nation-building.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#063D2E] font-semibold">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6FAF7] border border-[#DFE9E1]">
                    Youth Awakening (युवा जागरण)
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6FAF7] border border-[#DFE9E1]">
                    Social Service (समाज सेवा)
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6FAF7] border border-[#DFE9E1]">
                    Nation Building (राष्ट्र निर्माण)
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#F1F8F3] p-4 sm:p-6 flex items-center justify-center order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-[#DFE9E1]">
                <div className="w-full max-w-[520px] rounded-2xl overflow-hidden border border-[#DFE9E1] shadow-md bg-white">
                  <img
                    src="/images/about-youth-inspiration.jpg"
                    alt="Netaji Subhash Chandra Bose Seva Samiti Jamshedpur — Youth Inspiration & Swami Vivekananda Jayanti community service poster"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-8 pb-16">
        <Reveal>
          <div className="bg-[#063D2E] border border-[#063D2E] rounded-[30px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(6,61,46,0.38)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Dark Green Content Panel */}
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 relative z-10 bg-gradient-to-br from-[#063D2E] via-[#074d3a] to-[#063D2E]">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#E4F3E9]/90">
                  <span>Together For A Better Tomorrow</span>
                  <span className="w-8 h-[1.5px] bg-[#1B9B65]" />
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Building Foundations for the Future
                </h2>

                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                  Driven by collective community responsibility, mutual trust, and the enduring spirit of selfless service across generations.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavigate('/campaigns')}
                    className="group bg-white text-[#063D2E] hover:bg-[#E4F3E9] font-bold text-sm px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-lg inline-flex items-center gap-2 active:scale-95"
                  >
                    <span>View Our Projects</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate('/contact')}
                    className="group border border-white/35 text-white hover:bg-white/10 font-semibold text-sm px-6 py-3.5 rounded-full transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>Join the Mission</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              {/* Right Community Service Photograph */}
              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] overflow-hidden bg-[#063D2E] group">
                <img
                  src="/images/disability-community-aid.jpg"
                  alt="Shri Gautam De and Samity volunteers providing doorstep relief in Jamshedpur"
                  className="w-full h-full object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#063D2E] via-[#063D2E]/35 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
