'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Campaign, CampaignStatus } from '../types';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Filter,
  Heart,
  HeartHandshake,
  LayoutGrid,
  MapPin,
  Play,
  Search,
  Sprout,
  Users,
  X,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

interface CampaignsScreenProps {
  campaigns?: Campaign[];
}

export const CampaignsScreen: React.FC<CampaignsScreenProps> = ({
  campaigns: propCampaigns,
}) => {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<'All' | CampaignStatus>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);
  const [impactModalOpen, setImpactModalOpen] = useState<boolean>(false);
  const modalContext = useModal();

  const campaigns = propCampaigns || modalContext.campaigns;

  const handleVolunteer = () => {
    modalContext.openVolunteerModal();
  };

  const statusTabs: {
    label: string;
    value: 'All' | CampaignStatus;
    kind: 'all' | 'ongoing' | 'upcoming' | 'completed';
  }[] = [
    { label: 'All Campaigns', value: 'All', kind: 'all' },
    { label: 'Ongoing', value: 'Ongoing', kind: 'ongoing' },
    { label: 'Upcoming', value: 'Upcoming', kind: 'upcoming' },
    { label: 'Completed', value: 'Completed', kind: 'completed' },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCampaigns = campaigns.filter((campaign) => {
    const campaignStatus: CampaignStatus = campaign.status || 'Ongoing';
    const matchesStatus = selectedStatus === 'All' || campaignStatus === selectedStatus;
    const matchesSearch =
      !normalizedQuery ||
      campaign.title.toLowerCase().includes(normalizedQuery) ||
      campaign.description.toLowerCase().includes(normalizedQuery) ||
      campaign.location.toLowerCase().includes(normalizedQuery) ||
      campaign.category.toLowerCase().includes(normalizedQuery) ||
      campaignStatus.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesSearch;
  });

  const isDefaultAllView =
    selectedStatus === 'All' && !normalizedQuery && filteredCampaigns.length >= 5;

  const renderStatusBadge = (status: CampaignStatus) => {
    if (status === 'Upcoming') {
      return (
        <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-[#063D2E] px-3 py-1 rounded-full font-bold text-[11px] shadow-xs border border-[#DFE9E1]">
          <Clock className="w-3 h-3 text-[#087A4B]" />
          <span>Upcoming</span>
        </span>
      );
    }
    if (status === 'Completed') {
      return (
        <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-[#063D2E] px-3 py-1 rounded-full font-bold text-[11px] shadow-xs border border-[#DFE9E1]">
          <CheckCircle2 className="w-3 h-3 text-[#087A4B]" />
          <span>Completed</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-[#063D2E] px-3 py-1 rounded-full font-bold text-[11px] shadow-xs border border-[#DFE9E1]">
        <span className="w-2 h-2 rounded-full bg-[#1B9B65]" />
        <span>Ongoing</span>
      </span>
    );
  };

  const renderCampaignCard = (campaign: Campaign, idx: number) => {
    const status: CampaignStatus = campaign.status || 'Ongoing';
    return (
      <Reveal key={campaign.id} delay={idx * 65}>
        <article className="bg-white border border-[#DFE9E1] rounded-[22px] overflow-hidden flex flex-col h-full shadow-[0_12px_32px_-14px_rgba(6,61,46,0.1)] hover:shadow-[0_22px_48px_-14px_rgba(6,61,46,0.18)] hover:-translate-y-1 transition-all duration-300 group">
          {/* Landscape Image (~48% card height) with status pill only on top-right */}
          <div className="p-3 pb-0">
            <div className="h-48 relative overflow-hidden rounded-2xl bg-[#E4F3E9]">
              <img
                src={campaign.imageUrl}
                alt={campaign.imageAlt || campaign.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/hero-elderly-relief.jpg';
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3">{renderStatusBadge(status)}</div>
            </div>
          </div>

          {/* Content Details */}
          <div className="p-5 pt-4 flex flex-col flex-grow">
            <h2 className="font-display text-lg font-extrabold text-[#102D23] mb-2 leading-snug">
              {campaign.title}
            </h2>
            <p className="text-[13.5px] text-[#68736D] mb-5 flex-grow leading-relaxed line-clamp-3">
              {campaign.description}
            </p>

            {/* Card Footer */}
            <div className="mt-auto pt-3.5 border-t border-[#DFE9E1]/80 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 text-xs text-[#68736D] font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#087A4B] shrink-0" />
                <span className="truncate">
                  {campaign.location}
                  {campaign.scheduleLabel ? ` | ${campaign.scheduleLabel}` : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCampaign(campaign)}
                className="group/btn bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs py-2 px-4 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs shrink-0 active:scale-95"
              >
                <span>View Campaign</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E4F3E9] transition-transform group-hover/btn:translate-x-0.5" />
              </button>
            </div>
          </div>
        </article>
      </Reveal>
    );
  };

  const renderCenterMissionCard = () => (
    <Reveal key="mission-center-card" delay={260}>
      <div className="relative bg-gradient-to-b from-[#E4F3E9] via-[#EDF7F0] to-[#D9EDE0] border border-[#DFE9E1] rounded-[22px] p-7 flex flex-col items-center justify-center text-center h-full min-h-[340px] shadow-[0_12px_32px_-14px_rgba(6,61,46,0.08)] hover:shadow-[0_20px_44px_-14px_rgba(6,61,46,0.16)] transition-all duration-300 overflow-hidden">
        {/* Subtle bottom community silhouette strip */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 70"
          className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-16 opacity-[0.14] text-[#063D2E]"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 70V48c18-10 34-10 52 0 16-14 38-14 54 0 18-12 42-12 60 0 16-16 40-16 56 0 18-10 38-10 54 0 18-14 40-14 58 0 22-12 46-12 66 0v22H0z" />
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-white/80 border border-[#DFE9E1] text-[#087A4B] flex items-center justify-center mb-4 shadow-2xs">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#102D23] leading-snug max-w-[240px]">
            Together for a Better Tomorrow
          </h2>
          <p className="text-sm text-[#68736D] mt-2.5 leading-relaxed max-w-[260px]">
            Your support can bring hope and create lasting change in the lives of many.
          </p>
          <button
            type="button"
            onClick={handleVolunteer}
            className="group mt-5 bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <span>Support Our Mission</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </Reveal>
  );

  return (
    <div className="relative min-h-screen bg-[#F8FAF8] text-[#102D23] overflow-hidden">
      <DecorativeBackground />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-24 right-6 w-14 h-14 animate-float-slow opacity-70"
      />
      <LeafAccent
        variant="b"
        className="hidden lg:block absolute top-[34rem] left-4 w-14 h-14 animate-float-gentle opacity-60"
      />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-[46rem] right-4 w-14 h-14 animate-float-slow opacity-60"
      />

      {/* 1. CAMPAIGNS HERO SECTION */}
      <section className="relative z-10 overflow-hidden bg-gradient-to-b from-[#F8FAF8] via-[#F4F9F5] to-[#F8FAF8]">
        {/* Subtle bottom-left organic horizon silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-28 md:h-36 opacity-[0.07] text-[#087A4B]"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 160V95c140-45 290-35 430 5 150 42 290 12 430-28 160-46 350-40 580 18v70H0z" />
        </svg>

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-10 pb-10 md:pt-14 md:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-5">
              <Reveal delay={0}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-semibold text-xs tracking-wide shadow-2xs">
                  <Sprout className="w-3.5 h-3.5 text-[#087A4B]" />
                  <span>Our Social Initiatives</span>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#102D23] tracking-tight leading-[1.08]">
                  Our Campaigns
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="text-base sm:text-lg text-[#68736D] leading-relaxed max-w-lg">
                  Explore our ongoing and past campaigns. Together, we can create a more compassionate and supportive society.
                </p>
              </Reveal>

              <Reveal delay={170}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={handleVolunteer}
                    className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all shadow-[0_12px_28px_-8px_rgba(6,61,46,0.4)] inline-flex items-center gap-2.5 cursor-pointer active:scale-95"
                  >
                    <Heart className="w-4 h-4 text-[#E4F3E9]" />
                    <span>Join Our Campaigns</span>
                    <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImpactModalOpen(true)}
                    className="group bg-white border border-[#DFE9E1] hover:border-[#063D2E] text-[#102D23] hover:bg-[#F1F8F3] font-semibold text-sm px-6 py-3.5 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-2xs"
                  >
                    <Play className="w-3.5 h-3.5 text-[#063D2E] fill-[#063D2E]" />
                    <span>Watch Our Impact</span>
                    <ChevronRight className="w-4 h-4 text-[#087A4B] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Curved Organic Photo Frame matching reference screenshot */}
            <div className="lg:col-span-6">
              <Reveal delay={110}>
                <div className="relative py-3">
                  {/* Soft mint curved organic ribbon layers behind photo */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 sm:-inset-3 rounded-[46%_54%_42%_58%/36%_48%_52%_64%] bg-gradient-to-br from-[#D7EDE0] via-[#E4F3E9] to-[#CFE8D8] opacity-85 -rotate-2"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-2 -bottom-2 w-3/4 h-3/4 rounded-[55%_45%_40%_60%/50%_40%_60%_50%] bg-[#087A4B]/12"
                  />

                  <div className="relative aspect-[16/10] rounded-[36px] sm:rounded-[48px] overflow-hidden border-2 border-white shadow-[0_24px_56px_-16px_rgba(6,61,46,0.22)] bg-[#E4F3E9] group">
                    <img
                      src="/images/blood-donation-tmh.jpg"
                      alt="Netaji Subhash Chandra Bose Seva Samity blood donation and nutrition outreach"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#063D2E]/35 via-transparent to-transparent" />

                    {/* Floating white impact card with circular Samity logo */}
                    <div className="absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-md border border-[#DFE9E1] rounded-2xl px-3.5 py-2.5 shadow-lg flex items-center gap-3 max-w-[90%] sm:max-w-xs">
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-white border border-[#DFE9E1] p-0.5 shrink-0">
                        <img
                          src="/images/netaji-logo.png"
                          alt="Netaji Subhash Chandra Bose Seva Samity"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#102D23] truncate">
                          Direct Field Welfare &amp; Aid
                        </p>
                        <p className="text-[11px] text-[#68736D] truncate">
                          Jamshedpur &amp; East Singhbhum
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER & SEARCH ROW + 3x2 CAMPAIGN GRID */}
      <section
        id="campaigns-grid"
        className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-6 pb-16 scroll-mt-24"
      >
        {/* Clean Pill Filters & Search Pill directly matching screenshot */}
        <Reveal delay={50}>
          <div className="border-t border-[#DFE9E1] pt-7 pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {statusTabs.map((tab) => {
                const isActive = selectedStatus === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setSelectedStatus(tab.value)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#063D2E] text-white shadow-[0_8px_18px_-6px_rgba(6,61,46,0.45)]'
                        : 'bg-white text-[#102D23] border border-[#DFE9E1] hover:bg-[#E4F3E9] hover:text-[#063D2E] shadow-2xs'
                    }`}
                  >
                    {tab.kind === 'all' && (
                      <LayoutGrid
                        className={`w-3.5 h-3.5 ${isActive ? 'text-[#E4F3E9]' : 'text-[#087A4B]'}`}
                      />
                    )}
                    {tab.kind === 'ongoing' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1B9B65]" />
                    )}
                    {tab.kind === 'upcoming' && (
                      <Clock
                        className={`w-3.5 h-3.5 ${isActive ? 'text-[#E4F3E9]' : 'text-[#087A4B]'}`}
                      />
                    )}
                    {tab.kind === 'completed' && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${isActive ? 'text-[#E4F3E9]' : 'text-[#087A4B]'}`}
                      />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#68736D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search campaigns..."
                aria-label="Search campaigns"
                className="w-full bg-white border border-[#DFE9E1] rounded-full pl-10 pr-9 py-2.5 text-sm text-[#102D23] placeholder:text-[#68736D]/75 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#063D2E] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#68736D] hover:text-[#063D2E] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Campaigns 3x2 Grid */}
        {filteredCampaigns.length === 0 ? (
          <div className="bg-white border border-[#DFE9E1] rounded-[24px] p-12 text-center my-8 shadow-xs">
            <div className="w-14 h-14 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center mx-auto mb-4">
              <Filter className="w-6 h-6 text-[#087A4B]" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#102D23]">
              No matching campaigns found
            </h3>
            <p className="text-sm text-[#68736D] mt-1.5 max-w-md mx-auto">
              Try switching status filters or clearing your search query to view all active initiatives.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedStatus('All');
                setSearchQuery('');
              }}
              className="mt-5 px-6 py-2.5 bg-[#063D2E] text-white font-semibold text-xs rounded-full hover:bg-[#087A4B] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : isDefaultAllView ? (
          /* Symmetric 3x2 grid: [c1, c2, c3] on Row 1, [c4, Together for a Better Tomorrow, c5] on Row 2 */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.slice(0, 4).map((campaign, idx) => renderCampaignCard(campaign, idx))}
            {renderCenterMissionCard()}
            {filteredCampaigns.slice(4).map((campaign, idx) => renderCampaignCard(campaign, idx + 4))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign, idx) => renderCampaignCard(campaign, idx))}
          </div>
        )}

        {/* 3. COMPACT DARK-GREEN BOTTOM CTA BANNER */}
        <Reveal delay={100}>
          <div className="mt-12 bg-[#063D2E] border border-[#063D2E] rounded-[24px] overflow-hidden shadow-[0_22px_54px_-18px_rgba(6,61,46,0.38)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-9 lg:px-11 lg:py-9 flex flex-col justify-center space-y-3 bg-gradient-to-br from-[#063D2E] via-[#074d3a] to-[#063D2E]">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#E4F3E9]/90">
                  <span>Be A Part Of Our Mission</span>
                  <span className="w-8 h-[1.5px] bg-[#1B9B65]" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  Together We Can Make a Difference
                </h2>
                <p className="text-sm text-white/80 leading-relaxed max-w-xl">
                  Join us in our campaigns and help build a caring and compassionate society.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleVolunteer}
                    className="group bg-white text-[#063D2E] hover:bg-[#E4F3E9] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg active:scale-95"
                  >
                    <span>Get Involved</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      router.push('/about');
                      if (typeof window !== 'undefined') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="group border border-white/35 text-white hover:bg-white/10 font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-[220px] overflow-hidden bg-[#063D2E] group">
                <img
                  src="/images/urban-forestry.jpg"
                  alt="Netaji Subhash Chandra Bose Seva Samity volunteers planting saplings together"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#063D2E] via-[#063D2E]/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Campaign Detail Modal */}
      {activeCampaign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="campaign-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#063D2E]/55 backdrop-blur-xs"
          onClick={() => setActiveCampaign(null)}
        >
          <div
            className="bg-white border border-[#DFE9E1] rounded-[28px] w-full max-w-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 bg-[#E4F3E9] shrink-0">
              <img
                src={activeCampaign.imageUrl}
                alt={activeCampaign.imageAlt || activeCampaign.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveCampaign(null)}
                aria-label="Close Campaign Details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#063D2E] hover:bg-[#063D2E] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
                <span className="bg-[#063D2E] text-[#E4F3E9] px-3 py-1 rounded-full text-xs font-bold">
                  {activeCampaign.category}
                </span>
                {renderStatusBadge(activeCampaign.status || 'Ongoing')}
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              <div>
                <h2
                  id="campaign-detail-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#102D23] leading-snug"
                >
                  {activeCampaign.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs text-[#68736D] font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#087A4B]" />
                    <span>{activeCampaign.location}</span>
                  </span>
                  {activeCampaign.scheduleLabel && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#087A4B]" />
                      <span>{activeCampaign.scheduleLabel}</span>
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#68736D] leading-relaxed">
                {activeCampaign.description}
              </p>

              <div className="pt-4 border-t border-[#DFE9E1] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCampaign(null)}
                  className="px-5 py-2.5 rounded-full border border-[#DFE9E1] text-[#102D23] hover:bg-[#F1F8F3] text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCampaign(null);
                    handleVolunteer();
                  }}
                  className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Users className="w-4 h-4 text-[#E4F3E9]" />
                  <span>Volunteer for this Campaign</span>
                  <ArrowRight className="w-4 h-4 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Community Impact Highlights Modal (triggered by "Watch Our Impact") */}
      {impactModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="impact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#063D2E]/60 backdrop-blur-xs"
          onClick={() => setImpactModalOpen(false)}
        >
          <div
            className="bg-white border border-[#DFE9E1] rounded-[28px] w-full max-w-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 bg-[#063D2E] text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E4F3E9]/85">
                  Serving Since 2002
                </p>
                <h2 id="impact-modal-title" className="font-display text-xl font-bold">
                  Community Impact Highlights
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setImpactModalOpen(false)}
                aria-label="Close Impact Highlights"
                className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="border border-[#DFE9E1] rounded-2xl overflow-hidden bg-[#F8FAF8]"
                >
                  <img
                    src={camp.imageUrl}
                    alt={camp.imageAlt || camp.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#087A4B]">
                      {camp.status || 'Ongoing'} • {camp.location}
                    </span>
                    <h3 className="font-display text-sm font-bold text-[#102D23]">
                      {camp.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 sm:px-6 border-t border-[#DFE9E1] bg-[#F8FAF8] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setImpactModalOpen(false)}
                className="px-5 py-2 rounded-full border border-[#DFE9E1] text-xs font-semibold text-[#102D23] hover:bg-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setImpactModalOpen(false);
                  handleVolunteer();
                }}
                className="bg-[#063D2E] hover:bg-[#087A4B] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Join Our Next Drive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
