'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Campaign, PageTab } from '../types';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  Layers,
  MapPin,
  Newspaper,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { ECONOMIC_WIRES_ARTICLE } from '../data/articleData';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

interface HomeScreenProps {
  campaigns?: Campaign[];
  setActiveTab?: (tab: PageTab) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  campaigns: propCampaigns,
}) => {
  const router = useRouter();
  const modalContext = useModal();
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [activeCertificate, setActiveCertificate] = useState<{
    title: string;
    issuer: string;
    date: string;
    imageUrl: string;
    imageAlt: string;
  } | null>(null);

  const certificates = [
    {
      title: 'Subhash Chandra Bose Icon Award 2025',
      subtitle: 'Certificate of Honour of Appreciation — Social Work',
      recipient: 'Soummodeep Dey',
      issuer: 'NITI Aayog / MSME (Reg. UP/2023/0341583)',
      date: '16 October 2025',
      imageUrl: '/images/certificates/subhash-chandra-bose-icon-award-2025.jpg',
      imageAlt: 'Subhash Chandra Bose Icon Award 2025 Certificate of Honour presented to Soummodeep Dey',
    },
    {
      title: 'Swami Vivekananda Prerna Samman 2025',
      subtitle: 'Best Debater in East Zone — Social, Youth Empowerment & Nationalism',
      recipient: 'Soummodeep Dey',
      issuer: 'StartupShiksha India Foundation (Recognised by Govt. of India)',
      date: '07 November 2025',
      imageUrl: '/images/certificates/swami-vivekananda-prerna-samman-2025.jpg',
      imageAlt: 'Swami Vivekananda Prerna Samman 2025 certificate presented to Soummodeep Dey',
    },
  ];

  const campaigns = propCampaigns || modalContext.campaigns;
  const totalCampaigns = campaigns.length;

  useEffect(() => {
    if (totalCampaigns === 0) {
      setCarouselIndex(0);
    } else {
      setCarouselIndex((current) => current % totalCampaigns);
    }
  }, [totalCampaigns]);

  const handleNavigate = (path: string) => {
    router.push(path);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const impactStats = [
    { icon: Calendar, value: 'Est. 2002', label: 'Our Foundation' },
    { icon: Layers, value: '4 Core Drives', label: 'Health, Relief & Social Aid' },
    { icon: MapPin, value: 'Jamshedpur', label: 'East Singhbhum, Jharkhand' },
    { icon: HeartHandshake, value: 'TMH & MTMH Support', label: 'Tata Main Hospital & Meherbai Tata Memorial Hospital' },
  ];

  // Build 3 visible cards for the desktop carousel window while allowing seamless cycling through all campaigns
  const visibleCampaigns =
    totalCampaigns <= 3
      ? campaigns
      : Array.from({ length: 3 }, (_, offset) => campaigns[(carouselIndex + offset) % totalCampaigns]);

  const handlePrevCampaign = () => {
    if (totalCampaigns <= 1) return;
    setCarouselIndex((prev) => (prev - 1 + totalCampaigns) % totalCampaigns);
  };

  const handleNextCampaign = () => {
    if (totalCampaigns <= 1) return;
    setCarouselIndex((prev) => (prev + 1) % totalCampaigns);
  };

  const getStatusStyles = (status?: Campaign['status']) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-[#FFF5D9] text-[#806000] border-[#F2E4A8]';
      case 'Completed':
        return 'bg-[#EEF0EF] text-[#4F5F58] border-[#DDE3DF]';
      default:
        return 'bg-[#EAF6EE] text-[#063D2E] border-[#CEE7D5]';
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAF8] text-[#102D23] overflow-hidden">
      <DecorativeBackground />

      {/* Subtle floating botanical accents */}
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-28 right-8 w-16 h-16 animate-float-slow opacity-70"
      />
      <LeafAccent
        variant="b"
        className="hidden lg:block absolute top-[26rem] left-6 w-14 h-14 animate-float-gentle opacity-60"
      />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute bottom-24 right-10 w-16 h-16 animate-float-slow opacity-60"
      />

      {/* Hero Section */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-8 pb-6 md:pt-12 md:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-semibold text-xs tracking-wide shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#1B9B65]" />
                <span>Serving Communities Since 2002</span>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.05rem] font-extrabold text-[#102D23] leading-[1.08] tracking-tight">
                Netaji Subhash Chandra Bose Welfare Foundation
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="text-base sm:text-lg text-[#68736D] max-w-[540px] leading-relaxed">
                Over two decades of selfless grassroots service across Jharkhand. From winter blanket distribution and regular blood donation camps to hospital patient aid and poor daughters&apos; marriage support.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleNavigate('/campaigns')}
                  className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-200 shadow-[0_12px_28px_-8px_rgba(6,61,46,0.42)] hover:shadow-[0_16px_32px_-8px_rgba(8,122,75,0.45)] flex items-center gap-2.5 cursor-pointer active:scale-95"
                >
                  <Users className="w-4 h-4 text-[#E4F3E9]" />
                  <span>Get Involved</span>
                  <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('/about')}
                  className="group bg-white border border-[#DFE9E1] hover:border-[#063D2E] text-[#102D23] hover:bg-[#F1F8F3] font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-2xs"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-4 h-4 text-[#087A4B] transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Hero Photograph + Floating Impact Card */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative">
                {/* Subtle decorative offset aura */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-[#E4F3E9]/80 via-[#F1F8F3]/40 to-transparent -z-10"
                />

                <div className="aspect-[16/11] rounded-[26px] overflow-hidden relative shadow-[0_24px_56px_-16px_rgba(6,61,46,0.2)] border border-[#DFE9E1] group bg-[#E4F3E9]">
                  <img
                    src="/images/hero-elderly-relief.jpg"
                    alt="Netaji Subhash Chandra Bose Welfare Foundation leadership and volunteers distributing essential relief"
                    className="w-full h-full object-cover object-[center_32%] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063D2E]/45 via-transparent to-transparent" />

                  {/* Floating Impact Information Card */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-[#DFE9E1] shadow-[0_12px_30px_rgba(6,61,46,0.14)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-[#087A4B]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[#102D23] truncate">
                          Direct Community Relief
                        </p>
                        <p className="text-[11px] sm:text-xs text-[#68736D] truncate">
                          Elderly &amp; Healthcare Distribution Drive
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNavigate('/about')}
                      className="group/btn shrink-0 inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-[#E4F3E9] hover:bg-[#063D2E] text-[#063D2E] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>About Impact</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Organization Impact / Quick Information Section */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-5 md:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {impactStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.value} delay={idx * 70}>
                <div className="bg-white border border-[#DFE9E1] rounded-2xl p-5 shadow-[0_10px_30px_-10px_rgba(6,61,46,0.08)] hover:shadow-[0_16px_34px_-10px_rgba(6,61,46,0.14)] hover:-translate-y-0.5 hover:border-[#087A4B]/40 transition-all duration-300 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#087A4B]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-extrabold text-[#102D23] leading-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#68736D] mt-0.5 leading-snug">{stat.label}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Active Community Campaigns */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 py-10 md:py-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2.5px] rounded-full bg-[#087A4B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                  Grassroots Initiatives
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23] tracking-tight">
                Active Community Campaigns
              </h2>
              <p className="text-sm sm:text-base text-[#68736D]">
                Engage, equip and support our ongoing initiatives for a better society.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleNavigate('/campaigns')}
              className="group inline-flex items-center gap-2.5 text-sm font-bold text-[#063D2E] hover:text-[#087A4B] cursor-pointer self-start md:self-auto"
            >
              <span>View All Campaigns</span>
              <span className="w-7 h-7 rounded-full bg-[#063D2E] group-hover:bg-[#087A4B] text-white flex items-center justify-center transition-colors">
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>
        </Reveal>

        {/* Carousel + Responsive Grid */}
        <div className="relative">
          {totalCampaigns > 3 && (
            <>
              <button
                type="button"
                onClick={handlePrevCampaign}
                aria-label="Previous campaigns"
                className="hidden xl:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-[#DFE9E1] text-[#063D2E] hover:bg-[#E4F3E9] shadow-md items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextCampaign}
                aria-label="Next campaigns"
                className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-[#DFE9E1] text-[#063D2E] hover:bg-[#E4F3E9] shadow-md items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCampaigns.map((campaign, idx) => (
              <Reveal key={campaign.id} delay={idx * 80}>
                <article className="bg-white border border-[#DFE9E1] rounded-[22px] overflow-hidden flex flex-col h-full shadow-[0_10px_30px_-14px_rgba(6,61,46,0.1)] hover:shadow-[0_20px_44px_-14px_rgba(6,61,46,0.18)] hover:-translate-y-1 transition-all duration-300 group">
                  {/* Landscape Image (~48% card visual weight) */}
                  <div className="h-44 sm:h-48 relative overflow-hidden bg-gradient-to-br from-[#E4F3E9] via-[#F1F8F3] to-[#D9EDE0]">
                    {campaign.imageUrl ? (
                      <>
                        <img
                          src={campaign.imageUrl}
                          alt={campaign.imageAlt || campaign.title}
                          className="w-full h-full object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center">
                        <img
                          src="/images/netaji-logo-full.png"
                          alt="Netaji Subhash Chandra Bose Welfare Foundation"
                          className="w-20 h-20 object-contain opacity-90 group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#063D2E]/80">
                          {campaign.category} Initiative
                        </span>
                      </div>
                    )}
                    {campaign.status && (
                      <span className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs border ${getStatusStyles(campaign.status)}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        <span>{campaign.status}</span>
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex flex-col flex-grow">
                    <h3 className="font-display text-lg font-bold text-[#102D23] mb-2 leading-snug min-h-[3.2rem] flex items-start">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-[#68736D] mb-6 line-clamp-3 leading-relaxed flex-grow">
                      {campaign.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#DFE9E1]/80 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 min-w-0 flex-1 text-xs text-[#68736D] font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#087A4B] shrink-0" />
                        <span className="truncate" title={campaign.location}>
                          {campaign.location}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavigate('/campaigns')}
                        className="group/cta bg-[#063D2E] hover:bg-[#087A4B] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap shrink-0"
                      >
                        <span>View Campaign</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E4F3E9] transition-transform group-hover/cta:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Pagination Dots + Mobile/Tablet Carousel Controls */}
          {totalCampaigns > 3 && (
            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrevCampaign}
                aria-label="Previous campaign slide"
                className="xl:hidden w-8 h-8 rounded-full bg-white border border-[#DFE9E1] text-[#063D2E] hover:bg-[#E4F3E9] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {campaigns.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCarouselIndex(idx)}
                    aria-label={`Show starting from ${c.title}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      carouselIndex === idx
                        ? 'w-6 bg-[#063D2E]'
                        : 'w-2 bg-[#DFE9E1] hover:bg-[#087A4B]/50'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNextCampaign}
                aria-label="Next campaign slide"
                className="xl:hidden w-8 h-8 rounded-full bg-white border border-[#DFE9E1] text-[#063D2E] hover:bg-[#E4F3E9] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Press Article / Organization Story Section */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-2 pb-12">
        <Reveal>
          <div className="relative bg-[#EAF4EC] border border-[#D6E6D9] rounded-[24px] overflow-hidden shadow-[0_20px_55px_-18px_rgba(6,61,46,0.12)]">
            {/* Subtle heritage emblem watermark on the far right — zero interference with readability */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -right-10 -bottom-10 w-64 h-64 opacity-[0.06] grayscale"
            >
              <img
                src="/images/netaji-logo-full.png"
                alt=""
                className="w-full h-full object-contain"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left: Article Promotional Visual */}
              <div className="lg:col-span-5 bg-white/55 p-3 sm:p-4 h-full flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#D6E6D9]">
                <div className="w-full h-full min-h-[210px] max-h-[290px] rounded-2xl overflow-hidden border border-[#D6E6D9] shadow-sm bg-white">
                  <img
                    src={ECONOMIC_WIRES_ARTICLE.imageUrl}
                    alt={ECONOMIC_WIRES_ARTICLE.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right: Editorial Story Content */}
              <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 space-y-5 relative z-10">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E4F3E9] text-[#063D2E] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1B9B65]" />
                    <span>{ECONOMIC_WIRES_ARTICLE.publisherName} • {ECONOMIC_WIRES_ARTICLE.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#68736D] font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#087A4B]" />
                    <span>{ECONOMIC_WIRES_ARTICLE.publishedDate}</span>
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-[1.85rem] font-extrabold text-[#102D23] tracking-tight leading-snug">
                  {ECONOMIC_WIRES_ARTICLE.title}
                </h2>

                <p className="text-sm sm:text-[15px] text-[#68736D] leading-relaxed line-clamp-3">
                  {ECONOMIC_WIRES_ARTICLE.sections[0].segments[0].text}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handleNavigate('/article')}
                    className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all shadow-[0_10px_24px_-6px_rgba(6,61,46,0.35)] inline-flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <Newspaper className="w-4 h-4 text-[#E4F3E9]" />
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={ECONOMIC_WIRES_ARTICLE.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#102D23] hover:text-[#063D2E] bg-[#F1F8F3] hover:bg-[#E4F3E9] border border-[#DFE9E1] px-4 py-3 rounded-full transition-colors"
                  >
                    <span>Source Publication</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#087A4B]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Honours & Certificates Section */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-2 pb-16">
        <Reveal>
          <div className="space-y-2 mb-7">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-[2.5px] rounded-full bg-[#087A4B]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#087A4B]">
                Recognition &amp; Honours
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23] tracking-tight">
              National Awards &amp; Certificates
            </h2>
            <p className="text-sm sm:text-base text-[#68736D] max-w-2xl">
              Honours recognizing our leadership’s dedication to social welfare, youth empowerment, and community service.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 90}>
              <article className="bg-white border border-[#DFE9E1] rounded-[24px] overflow-hidden shadow-[0_14px_40px_-16px_rgba(6,61,46,0.1)] hover:border-[#087A4B]/50 hover:shadow-[0_22px_50px_-16px_rgba(6,61,46,0.16)] transition-all duration-300 flex flex-col h-full">
                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  className="relative bg-[#F1F8F3] p-4 sm:p-5 border-b border-[#DFE9E1] group cursor-zoom-in text-left"
                  aria-label={`View full certificate: ${cert.title}`}
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.imageAlt}
                    className="w-full h-80 sm:h-96 object-contain mx-auto rounded-xl shadow-xs transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-6 right-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#063D2E]/90 text-white text-[11px] font-semibold shadow-sm">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </span>
                </button>

                <div className="p-5 sm:p-6 space-y-2.5 flex-grow flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F3E9] text-[#063D2E] font-bold">
                        <Award className="w-3.5 h-3.5 text-[#087A4B]" />
                        <span>{cert.recipient}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#68736D] font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#087A4B]" />
                        <span>{cert.date}</span>
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#102D23] leading-snug pt-1">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#68736D] leading-relaxed">
                      {cert.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-[#063D2E] font-semibold pt-2 border-t border-[#DFE9E1]/80">
                    Issued by: {cert.issuer}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCertificate.title}
          onClick={() => setActiveCertificate(null)}
          className="fixed inset-0 z-50 bg-[#063D2E]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-[#DFE9E1] rounded-[24px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-7 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DFE9E1] pb-3">
              <div>
                <p className="text-xs font-bold text-[#087A4B]">
                  {activeCertificate.issuer} • {activeCertificate.date}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#102D23]">
                  {activeCertificate.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-full bg-[#F6FAF7] text-[#102D23] hover:bg-[#E4F3E9] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F8FAF8] rounded-2xl border border-[#DFE9E1] p-3 flex justify-center">
              <img
                src={activeCertificate.imageUrl}
                alt={activeCertificate.imageAlt}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
