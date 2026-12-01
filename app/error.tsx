'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw, AlertTriangle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-[#F8FAF8]">
      <div className="text-center max-w-md bg-white border border-[#DFE9E1] rounded-[24px] p-8 shadow-sm space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#fde8e8] text-[#c81e1e] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[#102D23]">Something went wrong</h1>
        <p className="text-sm text-[#68736D] leading-relaxed">
          An unexpected error occurred while loading this page. Our team has been notified.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs py-2.5 px-5 rounded-full transition-all cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border border-[#DFE9E1] hover:bg-[#F1F8F3] text-[#063D2E] font-semibold text-xs py-2.5 px-5 rounded-full transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
