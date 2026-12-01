'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Home,
  List,
  Newspaper,
  Quote,
  Search,
  Star,
  User,
  X,
} from 'lucide-react';
import { ALL_ARTICLES, FeaturedArticle } from '../data/articleData';
import { INITIAL_CAMPAIGNS } from '../data/initialData';
import { Reveal } from './ui/Reveal';
import { DecorativeBackground, LeafAccent } from './ui/DecorativeLeaves';

export const ArticleScreen: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramId = searchParams.get('id');

  const initialArticle: FeaturedArticle = useMemo(() => {
    const found = ALL_ARTICLES.find((a) => a.id === paramId);
    return found || ALL_ARTICLES[0];
  }, [paramId]);

  const [selectedArticleId, setSelectedArticleId] = useState<string>(initialArticle.id);
  const [activeSection, setActiveSection] = useState<number>(0);
  const [tocOpenMobile, setTocOpenMobile] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>(initialArticle.sourceUrl);
  const [articleSearch, setArticleSearch] = useState<string>('');

  useEffect(() => {
    if (paramId && ALL_ARTICLES.some((a) => a.id === paramId)) {
      setSelectedArticleId(paramId);
    }
  }, [paramId]);

  const article = useMemo(() => {
    return ALL_ARTICLES.find((a) => a.id === selectedArticleId) || ALL_ARTICLES[0];
  }, [selectedArticleId]);

  const handleSelectArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveSection(0);
    setArticleSearch('');
    router.replace(`/article?id=${articleId}`, { scroll: false });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Genuine reading time calculated from actual article word count
  const readingTimeMinutes = useMemo(() => {
    const totalWords = article.sections.reduce((acc, sec) => {
      const headingWords = sec.heading.trim().split(/\s+/).length;
      const bodyWords = sec.segments
        .map((s) => s.text)
        .join(' ')
        .trim()
        .split(/\s+/).length;
      return acc + headingWords + bodyWords;
    }, 0);
    return Math.max(1, Math.ceil(totalWords / 200));
  }, [article.sections]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, [article.id]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sectionElements = article.sections
      .map((_, idx) => document.getElementById(`article-section-${idx}`))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          const idx = Number(id.replace('article-section-', ''));
          if (!Number.isNaN(idx)) {
            setActiveSection(idx);
          }
        }
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: 0.05 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [article.id, article.sections]);

  const scrollToSection = (idx: number) => {
    if (typeof document === 'undefined') return;
    const target = document.getElementById(`article-section-${idx}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(idx);
      setTocOpenMobile(false);
    }
  };

  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    const urlToCopy = window.location.href;
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = urlToCopy;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const normalizedSearch = articleSearch.trim().toLowerCase();
  const matchingSectionIndices = useMemo(() => {
    if (!normalizedSearch) return null;
    const indices = new Set<number>();
    article.sections.forEach((sec, idx) => {
      const full = (sec.heading + ' ' + sec.segments.map((s) => s.text).join(' ')).toLowerCase();
      if (full.includes(normalizedSearch)) {
        indices.add(idx);
      }
    });
    return indices;
  }, [article.sections, normalizedSearch]);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const shareLinks = [
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      short: 'f',
    },
    {
      name: 'WhatsApp',
      href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      short: 'WA',
    },
    {
      name: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      short: 'X',
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      short: 'in',
    },
  ];

  const otherArticles = ALL_ARTICLES.filter((a) => a.id !== article.id);
  const featuredCampaign = INITIAL_CAMPAIGNS[0];

  return (
    <div className="relative min-h-screen bg-[#F8FAF8] text-[#102D23] overflow-hidden">
      <DecorativeBackground />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-24 right-6 w-14 h-14 animate-float-slow opacity-70"
      />
      <LeafAccent
        variant="b"
        className="hidden lg:block absolute top-[34rem] left-4 w-14 h-14 animate-float-gentle opacity-55"
      />
      <LeafAccent
        variant="a"
        className="hidden lg:block absolute top-[44rem] right-4 w-14 h-14 animate-float-slow opacity-55"
      />

      {/* 1. ARTICLE HERO SECTION */}
      <section className="relative z-10 overflow-hidden bg-gradient-to-b from-[#F8FAF8] via-[#F2F8F4] to-[#F8FAF8]">
        {/* Subtle heritage monument sketch watermark behind hero bottom-left/center */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 180"
          className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-[560px] h-40 text-[#087A4B] opacity-[0.07]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M20 175h560M60 175V92h65v83M125 175V64h170v111M295 175V92h65v83" />
          <path d="M165 64V42c0-20 45-32 45-32s45 12 45 32v22M210 2v8" />
          <path d="M150 175v-40a14 14 0 0 1 28 0v40M196 175v-46a14 14 0 0 1 28 0v46M242 175v-40a14 14 0 0 1 28 0v40" />
        </svg>

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-8 pb-10 md:pt-12 md:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-4">
              <Reveal delay={0}>
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E4F3E9]/85 border border-[#DFE9E1] text-xs text-[#68736D] max-w-full"
                >
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1 hover:text-[#063D2E] font-semibold transition-colors shrink-0"
                  >
                    <Home className="w-3 h-3 text-[#087A4B]" />
                    <span>Home</span>
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#087A4B]/50 shrink-0" />
                  <span className="font-semibold text-[#063D2E] shrink-0">Article</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#087A4B]/50 shrink-0" />
                  <span className="truncate text-[#68736D] max-w-[180px] sm:max-w-[260px]">
                    {article.shortTitle}
                  </span>
                </nav>
              </Reveal>

              <Reveal delay={50}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D8EFE2] border border-[#DFE9E1] text-[#063D2E] font-bold text-xs tracking-wide">
                    <Newspaper className="w-3.5 h-3.5 text-[#087A4B]" />
                    <span>
                      {article.category} • {article.publisherName}
                    </span>
                  </span>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#102D23] tracking-tight leading-[1.15]">
                  {article.title}
                </h1>
              </Reveal>

              <Reveal delay={130}>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#68736D] pt-1">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-[#087A4B]" />
                    <span>{article.publishedDate}</span>
                  </span>
                  <span className="text-[#DFE9E1]">|</span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <User className="w-4 h-4 text-[#087A4B]" />
                    <span>
                      By <strong className="text-[#102D23] font-semibold">{article.authorName}</strong> ({article.authorRole})
                    </span>
                  </span>
                  <span className="text-[#DFE9E1]">|</span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4 text-[#087A4B]" />
                    <span>{readingTimeMinutes} min read</span>
                  </span>
                </div>
              </Reveal>

              {/* Published Articles Switcher */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#68736D] mr-1">
                  Press Features:
                </span>
                {ALL_ARTICLES.map((item, idx) => {
                  const isCurrent = item.id === article.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectArticle(item.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#063D2E] text-white shadow-xs'
                          : 'bg-white border border-[#DFE9E1] text-[#102D23] hover:bg-[#E4F3E9] hover:text-[#063D2E]'
                      }`}
                    >
                      {idx === 0
                        ? '1. Gautam De Feature'
                        : idx === 1
                        ? '2. Rakeshwar Pandey'
                        : '3. Committee & Anand Dubey'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Hero Column: Existing Featured Image */}
            <div className="lg:col-span-5">
              <Reveal delay={100}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-[30px] bg-gradient-to-tr from-[#E4F3E9]/90 via-[#F1F8F3]/60 to-transparent -z-10"
                  />
                  <div className="rounded-[22px] overflow-hidden border-2 border-white shadow-[0_22px_50px_-16px_rgba(6,61,46,0.22)] bg-white">
                    <img
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION QUICK-JUMP PILLS + IN-ARTICLE SEARCH BAR */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pt-5 pb-7">
        <Reveal delay={50}>
          <div className="border-t border-[#DFE9E1] pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {article.sections.map((sec, idx) => {
                const isActive = activeSection === idx;
                return (
                  <button
                    key={sec.heading}
                    type="button"
                    onClick={() => scrollToSection(idx)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#063D2E] text-white shadow-[0_8px_18px_-6px_rgba(6,61,46,0.45)]'
                        : 'bg-white text-[#102D23] border border-[#DFE9E1] hover:bg-[#E4F3E9] hover:text-[#063D2E] shadow-2xs'
                    }`}
                  >
                    <BookOpen
                      className={`w-3.5 h-3.5 ${isActive ? 'text-[#E4F3E9]' : 'text-[#087A4B]'}`}
                    />
                    <span>{sec.shortLabel || `Section ${idx + 1}`}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#68736D]" />
              <input
                type="text"
                value={articleSearch}
                onChange={(e) => setArticleSearch(e.target.value)}
                placeholder="Search in article..."
                aria-label="Search within article"
                className="w-full bg-white border border-[#DFE9E1] rounded-full pl-10 pr-8 py-2 text-xs sm:text-sm text-[#102D23] placeholder:text-[#68736D]/75 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#063D2E] transition-all"
              />
              {articleSearch && (
                <button
                  type="button"
                  onClick={() => setArticleSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#68736D] hover:text-[#063D2E] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. MAIN TWO-COLUMN EDITORIAL READING LAYOUT */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Mobile Collapsible Table of Contents */}
          <div className="lg:hidden">
            <div className="bg-white border border-[#DFE9E1] rounded-[20px] overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => setTocOpenMobile(!tocOpenMobile)}
                aria-expanded={tocOpenMobile}
                className="w-full px-5 py-4 bg-[#063D2E] text-white flex items-center justify-between text-sm font-bold cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <List className="w-4 h-4 text-[#E4F3E9]" />
                  <span>Table of Contents</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    tocOpenMobile ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {tocOpenMobile && (
                <div className="p-4 space-y-1.5">
                  {article.sections.map((sec, idx) => (
                    <button
                      key={sec.heading}
                      type="button"
                      onClick={() => scrollToSection(idx)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                        activeSection === idx
                          ? 'bg-[#E4F3E9] text-[#063D2E] font-bold'
                          : 'text-[#68736D] hover:bg-[#F1F8F3] hover:text-[#102D23]'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-[#E4F3E9] text-[#063D2E] flex items-center justify-center text-[11px] font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{sec.heading}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* LEFT SIDE: Main Article Content Card */}
          <article className="lg:col-span-8 bg-white border border-[#DFE9E1] rounded-[24px] p-5 sm:p-8 lg:p-10 shadow-[0_16px_46px_-18px_rgba(6,61,46,0.1)] space-y-7">
            {/* Editorial Photograph */}
            <div className="rounded-2xl overflow-hidden border border-[#DFE9E1] bg-[#F1F8F3]">
              <img
                src={article.bodyImageUrl || article.imageUrl}
                alt={article.bodyImageAlt || article.imageAlt}
                className="w-full h-auto max-h-[430px] object-cover object-[center_32%]"
              />
            </div>

            {matchingSectionIndices !== null && matchingSectionIndices.size === 0 && (
              <div className="p-5 rounded-2xl bg-[#F1F8F3] border border-[#DFE9E1] text-center space-y-2">
                <p className="text-sm font-bold text-[#102D23]">
                  No sections match &ldquo;{articleSearch}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setArticleSearch('')}
                  className="text-xs font-bold text-[#087A4B] underline cursor-pointer"
                >
                  Show full article
                </button>
              </div>
            )}

            {/* Exact Article Sections & Paragraphs */}
            <div className="space-y-8">
              {article.sections.map((section, idx) => {
                if (matchingSectionIndices !== null && !matchingSectionIndices.has(idx)) {
                  return null;
                }
                return (
                  <section
                    key={section.heading}
                    id={`article-section-${idx}`}
                    className="space-y-3 scroll-mt-24"
                  >
                    <h2 className="font-display text-[21px] sm:text-[24px] font-bold text-[#102D23] tracking-tight leading-snug border-l-4 border-[#087A4B] pl-4">
                      {section.heading}
                    </h2>
                    <p className="text-[16px] sm:text-[17px] text-[#102D23]/90 leading-[1.8]">
                      {section.segments.map((seg, sIdx) =>
                        seg.bold ? (
                          <strong key={sIdx} className="font-bold text-[#063D2E]">
                            {seg.text}
                          </strong>
                        ) : (
                          <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                        )
                      )}
                    </p>
                  </section>
                );
              })}
            </div>

            {/* Optional Gallery Image (for Committee article) */}
            {article.galleryImageUrl && (
              <div className="rounded-2xl overflow-hidden border border-[#DFE9E1] bg-[#F1F8F3]">
                <img
                  src={article.galleryImageUrl}
                  alt={article.galleryImageAlt || article.title}
                  className="w-full h-auto max-h-[380px] object-cover object-top"
                />
              </div>
            )}

            {/* Verbatim Quote Highlight (only rendered when article explicitly cites a quote) */}
            {article.quoteText && (
              <div className="bg-[#F1F8F3] border border-[#DFE9E1] rounded-2xl p-5 sm:p-6 flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#063D2E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Quote className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-base sm:text-lg font-bold text-[#063D2E] italic leading-snug">
                    {article.quoteText}
                  </p>
                  {article.quoteSource && (
                    <p className="text-xs sm:text-sm font-semibold text-[#68736D] mt-1">
                      — {article.quoteSource}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Complete Digital Media Coverage Links (for Rakeshwar Pandey feature) */}
            {article.mediaCoverageLinks && article.mediaCoverageLinks.length > 0 && (
              <div className="bg-[#F1F8F3] border border-[#DFE9E1] rounded-2xl p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#087A4B]" />
                  <h3 className="font-display text-base font-bold text-[#102D23]">
                    Complete Digital Media Coverage
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#68736D]">
                  Read this announcement across national and regional publications:
                </p>
                <div className="flex flex-wrap gap-2">
                  {article.mediaCoverageLinks.map((link) => (
                    <a
                      key={link.outlet}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE9E1] hover:border-[#063D2E] hover:bg-[#E4F3E9] text-xs font-semibold text-[#063D2E] transition-colors shadow-2xs"
                    >
                      <span>{link.outlet}</span>
                      <ExternalLink className="w-3 h-3 text-[#087A4B]" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Social Sharing & Back Navigation Bar */}
            <div className="pt-5 border-t border-[#DFE9E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-[#102D23] mr-1">
                  Share this article:
                </span>
                {shareLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Share on ${item.name}`}
                    title={`Share on ${item.name}`}
                    className="w-8 h-8 rounded-full bg-[#063D2E] hover:bg-[#087A4B] text-white text-xs font-bold flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-2xs"
                  >
                    {item.short}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy article link"
                  title="Copy article link"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#E4F3E9] hover:bg-[#063D2E] text-[#063D2E] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F1F8F3] border border-[#DFE9E1] hover:border-[#063D2E] text-[#063D2E] text-xs font-bold transition-colors"
                >
                  <span>Original Article</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/campaigns"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#063D2E] text-[#063D2E] hover:bg-[#063D2E] hover:text-white text-xs font-bold transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Campaigns</span>
                </Link>
              </div>
            </div>
          </article>

          {/* RIGHT SIDE: Sticky Editorial Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Desktop Table of Contents */}
            <div className="hidden lg:block bg-white border border-[#DFE9E1] rounded-[20px] overflow-hidden shadow-[0_12px_32px_-14px_rgba(6,61,46,0.1)]">
              <div className="px-5 py-3.5 bg-[#063D2E] text-white flex items-center gap-2.5">
                <List className="w-4 h-4 text-[#E4F3E9]" />
                <h2 className="font-display text-sm font-bold tracking-wide">
                  Table of Contents
                </h2>
              </div>
              <nav aria-label="Article sections" className="p-3.5 space-y-1">
                {article.sections.map((sec, idx) => {
                  const isActive = activeSection === idx;
                  return (
                    <button
                      key={sec.heading}
                      type="button"
                      onClick={() => scrollToSection(idx)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-[13px] flex items-start gap-2.5 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#E4F3E9] text-[#063D2E] font-bold'
                          : 'text-[#68736D] hover:bg-[#F1F8F3] hover:text-[#102D23] font-medium'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5 transition-colors ${
                          isActive
                            ? 'bg-[#063D2E] text-white'
                            : 'bg-[#E4F3E9] text-[#063D2E]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{sec.heading}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Related Articles (Real Economic Wires articles + Featured Initiative) */}
            <div className="bg-white border border-[#DFE9E1] rounded-[20px] overflow-hidden shadow-[0_12px_32px_-14px_rgba(6,61,46,0.08)]">
              <div className="px-5 py-3.5 bg-[#E4F3E9] border-b border-[#DFE9E1] flex items-center gap-2">
                <Star className="w-4 h-4 text-[#087A4B]" />
                <h2 className="font-display text-sm font-bold text-[#063D2E]">
                  Related Articles
                </h2>
              </div>
              <div className="p-3.5 space-y-2.5">
                {otherArticles.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => handleSelectArticle(rel.id)}
                    className="w-full text-left group flex items-start gap-3 p-2.5 rounded-xl bg-[#F8FAF8] hover:bg-[#F1F8F3] border border-[#DFE9E1] transition-colors cursor-pointer"
                  >
                    <img
                      src={rel.imageUrl}
                      alt={rel.imageAlt}
                      className="w-16 h-14 rounded-lg object-cover shrink-0 border border-[#DFE9E1]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#102D23] group-hover:text-[#063D2E] leading-snug line-clamp-2">
                        {rel.title}
                      </p>
                      <p className="text-[11px] text-[#68736D] mt-1 inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#087A4B]" />
                        <span>{rel.publishedDate}</span>
                      </p>
                    </div>
                  </button>
                ))}

                <Link
                  href="/campaigns"
                  className="group flex items-start gap-3 p-2.5 rounded-xl bg-[#F8FAF8] hover:bg-[#F1F8F3] border border-[#DFE9E1] transition-colors"
                >
                  <img
                    src={featuredCampaign.imageUrl}
                    alt={featuredCampaign.imageAlt || featuredCampaign.title}
                    className="w-16 h-14 rounded-lg object-cover shrink-0 border border-[#DFE9E1]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#102D23] group-hover:text-[#063D2E] leading-snug line-clamp-2">
                      {featuredCampaign.title}
                    </p>
                    <p className="text-[11px] text-[#68736D] mt-1 inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#087A4B]" />
                      <span>{featuredCampaign.location}</span>
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Explore More Articles Card */}
            <div className="relative bg-gradient-to-b from-[#E4F3E9] via-[#EDF7F0] to-[#D9EDE0] border border-[#DFE9E1] rounded-[20px] p-5 shadow-[0_12px_32px_-14px_rgba(6,61,46,0.08)] overflow-hidden">
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-white/85 border border-[#DFE9E1] text-[#087A4B] flex items-center justify-center shrink-0 shadow-2xs">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-extrabold text-[#102D23]">
                    Explore More Articles
                  </h3>
                  <p className="text-xs text-[#68736D] mt-0.5 leading-relaxed">
                    Stay informed about our initiatives, leadership, and community work.
                  </p>
                </div>
              </div>
              <div className="relative z-10 mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => handleSelectArticle(otherArticles[0]?.id || article.id)}
                  className="group bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>Read Next Feature</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E4F3E9] transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. COMPACT DARK-GREEN FINAL CTA BANNER */}
      <section className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 lg:px-10 pb-14">
        <Reveal>
          <div className="bg-[#063D2E] border border-[#063D2E] rounded-[24px] overflow-hidden shadow-[0_22px_54px_-18px_rgba(6,61,46,0.38)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-9 lg:px-11 lg:py-9 flex flex-col justify-center space-y-3 bg-gradient-to-br from-[#063D2E] via-[#074d3a] to-[#063D2E]">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#E4F3E9]/90">
                  <span>Be A Part Of Our Mission</span>
                  <span className="w-8 h-[1.5px] bg-[#1B9B65]" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  Together We Learn, Together We Grow
                </h2>
                <p className="text-sm text-white/80 leading-relaxed max-w-xl">
                  Be informed. Be inspired. Be a part of our journey.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/contact"
                    className="group bg-white text-[#063D2E] hover:bg-[#E4F3E9] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 shadow-lg"
                  >
                    <span>Join Our Mission</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/about"
                    className="group border border-white/35 text-white hover:bg-white/10 font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-[220px] overflow-hidden bg-[#063D2E] group">
                <img
                  src="/images/urban-forestry.jpg"
                  alt="Netaji Subhash Chandra Bose Seva Samity youth planting saplings"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#063D2E] via-[#063D2E]/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
