import type { Metadata } from 'next';
import { MissionCompletedScreen } from '@/src/components/MissionCompletedScreen';

export const metadata: Metadata = {
  title: 'Mission Completed | Netaji Subhash Chandra Bose Welfare Foundation',
  description:
    'Verified newspaper clippings and completed community welfare initiatives by Netaji Subhash Chandra Bose Welfare Foundation.',
};

export default function MissionCompletedPage() {
  return <MissionCompletedScreen />;
}
