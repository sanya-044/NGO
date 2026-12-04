import type { Metadata } from 'next';
import { WorksScreen } from '@/src/components/WorksScreen';

export const metadata: Metadata = {
  title: 'Our Works & Press Archive | Netaji Subhash Chandra Bose Welfare Foundation',
  description:
    'Explore newspaper clippings and documented community service by Netaji Subhash Chandra Bose Welfare Foundation across Jamshedpur and Jharkhand.',
};

export default function WorksPage() {
  return <WorksScreen />;
}
