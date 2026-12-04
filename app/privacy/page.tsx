import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock, Mail, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Netaji Subhash Chandra Bose Welfare Foundation',
  description: 'Our commitment to protecting the privacy of community members, donors, and volunteers associated with Netaji Subhash Chandra Bose Welfare Foundation.',
};

export default function PrivacyPage() {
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
              <ShieldCheck className="w-4 h-4 text-[#087A4B]" />
              <span>Trust &amp; Transparency</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-extrabold text-[#102D23] tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#68736D] mt-2">
              Effective Date: September 2026 | Netaji Subhash Chandra Bose Welfare Foundation
            </p>
          </div>

          <div className="space-y-6 text-sm text-[#68736D] leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#087A4B]" />
                <span>1. Our Commitment to Your Privacy</span>
              </h2>
              <p>
                Netaji Subhash Chandra Bose Welfare Foundation (established in 2002 in Jamshedpur, Jharkhand) respects your personal privacy. We are committed to safeguarding all personal information shared by visitors, volunteers, and community partners through our official website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                2. Information We Collect
              </h2>
              <p>
                We only collect personal information that you voluntarily submit through our online contact or volunteer registration forms, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-xs md:text-sm">
                <li><strong className="text-[#102D23]">Contact Inquiries:</strong> Full name, email address, subject of inquiry, and message content.</li>
                <li><strong className="text-[#102D23]">Volunteer Applications:</strong> Full name, email address, phone number, field interest areas, availability, and background experience.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                3. How We Use Your Information
              </h2>
              <p>
                Any data collected via our website is used strictly for non-profit social welfare and communication purposes:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-xs md:text-sm">
                <li>Responding directly to your messages, questions, or collaboration proposals.</li>
                <li>Coordinating volunteer participation in community welfare drives (blanket distribution, blood donation camps, TMH hospital aid).</li>
                <li>Maintaining institutional records for internal communications.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                4. Zero Commercial Data Sharing
              </h2>
              <p>
                We <strong className="text-[#102D23]">do not sell, rent, trade, or monetize</strong> your personal information to any third parties, advertisers, or marketing agencies. Your information is accessed solely by authorized office coordinators of the Samity.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                5. Data Security &amp; Storage
              </h2>
              <p>
                Submissions are transmitted securely using encrypted industry-standard HTTPS connections and delivered to our authenticated official email system.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-[#DFE9E1]">
              <h2 className="font-display text-lg font-bold text-[#102D23]">
                6. Contact Our Office
              </h2>
              <p>
                If you have questions regarding this Privacy Policy or wish to update your volunteer details, please contact us:
              </p>
              <div className="bg-[#F1F8F3] border border-[#DFE9E1] rounded-2xl p-4 space-y-2 text-xs">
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
