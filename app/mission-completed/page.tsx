import type { Metadata } from 'next';
import { MissionCompletedScreen } from '@/src/components/MissionCompletedScreen';

export const metadata: Metadata = {
  title: 'Mission Completed | Netaji Vidya Nirman Foundation',
  description:
    'Verified newspaper clippings and completed community welfare initiatives by Netaji Vidya Nirman Foundation.',
};

export default function MissionCompletedPage() {
  return <MissionCompletedScreen />;
}
