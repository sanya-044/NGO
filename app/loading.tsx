export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F8FAF8]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 animate-pulse flex items-center justify-center">
          <img
            src="/images/netaji-logo-full.png"
            alt="Netaji Subhash Chandra Bose Welfare Foundation"
            className="w-full h-full object-contain"
          />
        </div>
        <p className="text-xs font-semibold text-[#063D2E] tracking-wide">
          Loading Netaji Subhash Chandra Bose Welfare Foundation...
        </p>
      </div>
    </div>
  );
}
