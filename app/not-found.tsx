import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-[#F8FAF8]">
      <div className="text-center max-w-md bg-white border border-[#DFE9E1] rounded-[24px] p-8 shadow-sm space-y-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-white shadow-xs border border-[#DFE9E1] flex items-center justify-center mx-auto p-1">
          <img
            src="/images/netaji-logo.png"
            alt="Netaji Subhash Chandra Bose Seva Samity Official Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="font-display text-3xl font-extrabold text-[#102D23]">Page Not Found</h1>
        <p className="text-sm text-[#68736D]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#063D2E] hover:bg-[#087A4B] text-white font-semibold text-xs py-2.5 px-5 rounded-full transition-all shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
