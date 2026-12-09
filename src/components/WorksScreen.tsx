'use client';

import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Newspaper,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { OUR_WORKS_ARCHIVE, WorkArchiveItem } from '../data/worksData';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

const CATEGORIES = [
  'All',
  'Healthcare & Relief',
  'Heritage & Civic Tribute',
  'Youth & Cultural Outreach',
  'Cultural & Linguistic Advocacy',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export const WorksScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<WorkArchiveItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const filteredWorks =
    selectedCategory === 'All'
      ? OUR_WORKS_ARCHIVE
      : OUR_WORKS_ARCHIVE.filter((item) => item.category === selectedCategory);

  return (
    <div className="relative bg-[#F8FAF8] min-h-screen overflow-hidden pb-20">
      <DecorativeBackground />

      {/* Header Section */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-10">
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-bold text-xs">
              <LeafAccent className="w-3.5 h-3.5 text-[#087A4B]" />
              <span>Documented Press &amp; Community Archive</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102D23] tracking-tight leading-tight">
              Our Works &amp; Grassroots Impact
            </h1>

            <p className="text-sm sm:text-base text-[#68736D] leading-relaxed">
              Verified newspaper clippings and field reports capturing Netaji Subhash Chandra Bose Welfare Foundation’s hospital relief drives, Netaji &amp; Swami Vivekananda Jayanti tributes, and community advocacy across Jamshedpur and Jharkhand.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={80}>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#063D2E] text-white border-[#063D2E] shadow-xs'
                      : 'bg-white text-[#68736D] border-[#DFE9E1] hover:border-[#087A4B]/50 hover:text-[#063D2E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Works & Newspaper Clippings Grid */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 space-y-8">
        {filteredWorks.length === 0 ? (
          <div className="bg-white border border-[#DFE9E1] rounded-[26px] p-10 sm:p-14 text-center space-y-3 shadow-[0_14px_40px_-16px_rgba(6,61,46,0.08)]">
            <img
              src="/images/netaji-logo-full.png"
              alt="Netaji Subhash Chandra Bose Welfare Foundation"
              className="w-20 h-20 object-contain mx-auto opacity-90"
            />
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#102D23]">
              Press &amp; Work Archive Updating Soon
            </h2>
            <p className="text-sm text-[#68736D] max-w-md mx-auto">
              Verified photographs and press reports will be published here shortly.
            </p>
          </div>
        ) : (
          filteredWorks.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 60}>
            <article className="bg-white border border-[#DFE9E1] rounded-[26px] overflow-hidden shadow-[0_14px_40px_-16px_rgba(6,61,46,0.1)] hover:border-[#087A4B]/40 transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Newspaper Clipping Image */}
                <div className="lg:col-span-5 bg-[#F1F8F3] border-b lg:border-b-0 lg:border-r border-[#DFE9E1] p-4 sm:p-5 flex flex-col justify-between">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative w-full rounded-2xl overflow-hidden border border-[#DFE9E1] bg-white shadow-xs group cursor-zoom-in text-left"
                    aria-label={`View full newspaper clipping: ${item.title}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="w-full h-auto max-h-[420px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#063D2E]/90 text-white text-[11px] font-semibold shadow-sm">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>View Clipping</span>
                    </span>
                  </button>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#68736D]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#063D2E]">
                      <Newspaper className="w-3.5 h-3.5 text-[#087A4B]" />
                      {item.publication}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#087A4B]" />
                      {item.dateLabel}
                    </span>
                  </div>
                </div>

                {/* Extracted Content & Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E4F3E9] text-[#063D2E] text-xs font-bold">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#68736D] font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#087A4B]" />
                        {item.location}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs sm:text-sm font-bold text-[#087A4B]">
                        {item.hindiHeadline}
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#102D23] tracking-tight leading-snug">
                        {item.title}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#68736D] leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="space-y-2 pt-1">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#063D2E]">
                        Key Highlights from Press Report
                      </h3>
                      <ul className="space-y-2">
                        {item.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-sm text-[#102D23] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#087A4B] shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {item.keyPeople.length > 0 && (
                    <div className="pt-4 border-t border-[#DFE9E1] space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#063D2E] uppercase tracking-wider">
                        <Users className="w-3.5 h-3.5 text-[#087A4B]" />
                        <span>Mentioned Leaders &amp; Members</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.keyPeople.map((person, pIdx) => (
                          <span
                            key={pIdx}
                            className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F6FAF7] text-[#102D23] border border-[#DFE9E1]"
                          >
                            {person}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))
        )}
      </section>

      {/* Lightbox Modal for Full Newspaper Clipping */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#063D2E]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-[#DFE9E1] rounded-[24px] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-7 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DFE9E1] pb-3">
              <div>
                <p className="text-xs font-bold text-[#087A4B]">
                  {lightboxItem.publication} • {lightboxItem.dateLabel}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#102D23]">
                  {lightboxItem.title}
                </h2>
                <p className="text-xs text-[#68736D] mt-0.5">
                  {lightboxItem.hindiHeadline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close newspaper clipping preview"
                className="p-2 rounded-full bg-[#F6FAF7] text-[#102D23] hover:bg-[#E4F3E9] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F8FAF8] rounded-2xl border border-[#DFE9E1] p-3 flex justify-center">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.imageAlt}
                className="max-h-[65vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
