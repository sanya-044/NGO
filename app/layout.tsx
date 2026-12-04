import React from 'react';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { ModalProvider } from '@/src/context/ModalContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Netaji Subhash Chandra Bose Welfare Foundation | Grassroots Social Welfare',
  description: 'Established in 2002 in Jamshedpur, Jharkhand. Dedicated to blanket distribution, blood donation drives, hospital patient aid, and marriage support for daughters of the poor.',
  keywords: [
    'Netaji Subhash Chandra Bose Welfare Foundation',
    'Netaji Foundation Jamshedpur',
    'NGO Jharkhand',
    'Community Development',
    'Blood Donation Jamshedpur',
    'Tata Main Hospital Aid',
    'Blanket Donation Drive'
  ],
  authors: [{ name: 'Netaji Subhash Chandra Bose Welfare Foundation' }],
  icons: {
    icon: '/images/netaji-logo-full.png',
    shortcut: '/images/netaji-logo-full.png',
    apple: '/images/netaji-logo-full.png',
  },
  openGraph: {
    title: 'Netaji Subhash Chandra Bose Welfare Foundation | Grassroots Social Welfare',
    description: 'Established in 2002 in Jamshedpur, Jharkhand. Dedicated to blanket distribution, blood donation drives, hospital patient aid, and marriage support for daughters of the poor.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Netaji Subhash Chandra Bose Welfare Foundation'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-[#F8FAF8] flex flex-col font-sans antialiased text-[#102D23] selection:bg-[#E4F3E9] selection:text-[#063D2E]">
        <ModalProvider>
          <Navbar />
          <main className="flex-grow pt-[72px]">
            {children}
          </main>
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
