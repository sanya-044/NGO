import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Mail, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | Netaji Subhash Chandra Bose Welfare Foundation',
  description: 'Terms and conditions governing the use of the official website of Netaji Subhash Chandra Bose Welfare Foundation.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#102D23] py-12 md:py-16">
      <div className="max-w-[900px] mx-auto px-4 md:px-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#063D2E] hover:text-[#087A4B] bg-white border border-[#DFE9E1] px-4 py-2 rounded-full transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>

        <div className="bg-white border border-[#DFE9E1] rounded-[28px] p-8 md:p-12 shadow-[0_14px_40px_-16px_rgba(6,61,46,0.08)] space-y-8">
          <div className="border-b border-[#DFE9E1] pb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E4F3E9] text-[#063D2E] text-xs font-bold mb-3">
              <BookOpen className="w-4 h-4 text-[#087A4B]" />
              <span>Institutional Guidelines</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-extrabold text-[#102D23] tracking-tight">
              Terms of Service
            </h1>
            <p className="text-sm text-[#68736D] mt-2">
              Effective Date: September 2026 | Netaji Subhash Chandra Bose Welfare Foundation
            </p>
          </div>

          <div className="space-y-6 text-sm text-[#68736D] leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using this official website of Netaji Subhash Chandra Bose Welfare Foundation, you agree to comply with and be bound by these Terms of Service. If you do not agree, please refrain from using our digital platform.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                2. Non-Profit Social Welfare Mission
              </h2>
              <p>
                This platform is operated strictly for community service, charitable assistance, and public welfare across Jharkhand. All information provided regarding campaigns, relief distribution, and volunteer opportunities is presented in good faith.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                3. Volunteer Code of Conduct
              </h2>
              <p>
                Individuals registering as volunteers commit to selfless community service without personal financial remuneration. Volunteers must uphold the dignity, safety, and respect of all beneficiaries, irrespective of religion, caste, gender, or social background.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                4. Intellectual Property &amp; Official Emblem
              </h2>
              <p>
                The official emblem, logo, documentary photographs, and content published on this website belong to Netaji Subhash Chandra Bose Welfare Foundation and may not be reproduced for commercial or unauthorized political purposes without prior written consent.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#DFE9E1]">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                5. Governance &amp; Jurisdiction
              </h2>
              <p>
                These terms are governed by the laws of India, under the jurisdiction of the competent courts of Jamshedpur, Jharkhand.
              </p>
              <div className="bg-[#F1F8F3] border border-[#DFE9E1] rounded-2xl p-4 space-y-2 text-xs mt-3">
                <p className="flex items-center gap-2 text-[#102D23]">
                  <MapPin className="w-4 h-4 text-[#087A4B] shrink-0" />
                  <span>Simul Road, Tinplate, Post: Golmuri, Jamshedpur, East Singhbhum, Jharkhand – 831001</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#087A4B] shrink-0" />
                  <a href="mailto:netajisubhasbosesevasamiti@gmail.com" className="text-[#063D2E] font-semibold underline">
                    netajisubhasbosesevasamiti@gmail.com
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
