'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, X, ZoomIn } from 'lucide-react';
import {
  MISSION_COMPLETED_ITEMS,
  MissionCompletedItem,
} from '../data/missionCompletedData';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

const CATEGORIES = [
  'All',
  'Healthcare & Relief',
  'Civic & Community Tribute',
  'Youth & Cultural Outreach',
  'Press & Advocacy',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export const MissionCompletedScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<MissionCompletedItem | null>(null);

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

  const filteredItems =
    selectedCategory === 'All'
      ? MISSION_COMPLETED_ITEMS
      : MISSION_COMPLETED_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="relative bg-[#F8FAF8] min-h-screen overflow-hidden pb-20">
      <DecorativeBackground />

      {/* Header Section */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-10">
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E4F3E9] border border-[#DFE9E1] text-[#063D2E] font-bold text-xs">
              <LeafAccent className="w-3.5 h-3.5 text-[#087A4B]" />
              <span>Verified Newspaper Archives</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102D23] tracking-tight leading-tight">
              Mission Completed
            </h1>

            <p className="text-sm sm:text-base text-[#68736D] leading-relaxed">
              A documented collection of completed relief drives, hospital support, and community initiatives covered by regional newspapers across Jamshedpur and Jharkhand.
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

      {/* Cards Grid: Newspaper First, Content Below */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 6) * 55}>
              <article className="bg-white border border-[#DFE9E1] rounded-[22px] overflow-hidden flex flex-col h-full shadow-[0_12px_32px_-14px_rgba(6,61,46,0.1)] hover:shadow-[0_22px_48px_-14px_rgba(6,61,46,0.18)] hover:-translate-y-1 transition-all duration-300 group">
                {/* Top: Newspaper Clipping */}
                <div className="p-3 pb-0">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="w-full h-56 sm:h-60 relative overflow-hidden rounded-2xl bg-[#F1F8F3] border border-[#DFE9E1] cursor-zoom-in block text-left"
                    aria-label={`View full newspaper clipping: ${item.title}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-[#063D2E] px-3 py-1 rounded-full font-bold text-[11px] shadow-xs border border-[#DFE9E1]">
                      <CheckCircle2 className="w-3 h-3 text-[#087A4B]" />
                      <span>Completed</span>
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#063D2E]/90 text-white text-[11px] font-semibold shadow-sm">
                      <ZoomIn className="w-3 h-3" />
                      <span>Zoom</span>
                    </span>
                  </button>
                </div>

                {/* Bottom: Content */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <span className="inline-block w-fit text-[11px] font-bold text-[#087A4B] bg-[#E4F3E9] px-2.5 py-0.5 rounded-full mb-2.5">
                    {item.category}
                  </span>

                  <h2 className="font-display text-lg font-bold text-[#102D23] leading-snug mb-2">
                    {item.title}
                  </h2>

                  <p className="text-sm text-[#68736D] leading-relaxed flex-grow mb-5">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-[#DFE9E1]/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1 text-xs text-[#68736D] font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#087A4B] shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs py-2 px-4 rounded-full transition-all cursor-pointer shadow-xs shrink-0"
                    >
                      View Clipping
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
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
                  {lightboxItem.category} • {lightboxItem.location}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#102D23]">
                  {lightboxItem.title}
                </h2>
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
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
