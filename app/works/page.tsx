import type { Metadata } from 'next';
import { WorksScreen } from '@/src/components/WorksScreen';

export const metadata: Metadata = {
  title: 'Our Works & Press Archive | Netaji Subhash Chandra Bose Seva Samity',
  description:
    'Explore newspaper clippings and documented community service by Netaji Subhash Chandra Bose Seva Samity across Jamshedpur and Jharkhand.',
};

export default function WorksPage() {
  return <WorksScreen />;
}
