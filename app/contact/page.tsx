import type { Metadata } from 'next';
import { ContactScreen } from '@/src/components/ContactScreen';

export const metadata: Metadata = {
  title: 'Contact & Volunteer | Netaji Vidya Nirman Foundation',
  description: 'Reach out to Netaji Vidya Nirman Foundation office in Jamshedpur, Jharkhand or apply to join our grassroots volunteer network.',
};

export default function ContactPage() {
  return <ContactScreen />;
}
