import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ArticleScreen } from '@/src/components/ArticleScreen';

export const metadata: Metadata = {
  title: 'Press & Articles | Netaji Subhash Chandra Bose Seva Samity',
  description:
    'Read featured Economic Wires articles on Netaji Subhas Chandra Bose Seva Samiti, Gautam De’s focus on social welfare, Rakeshwar Pandey’s appointment as National Executive President, and Anand Bihari Dubey’s appointment.',
};

export default function ArticlePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAF8]" />}>
      <ArticleScreen />
    </Suspense>
  );
}
