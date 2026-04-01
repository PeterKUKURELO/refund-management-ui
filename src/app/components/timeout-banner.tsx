import { AlertCircle, Info } from 'lucide-react';

interface TimeoutBannerProps {
  refundId: string;
}

export function TimeoutBanner({ refundId }: TimeoutBannerProps) {
  return (
    <div className="mb-6 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-xl p-4">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <Info className="w-5 h-5 text-[#F59E0B]" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-medium text-[#F59E0B] mb-1">
            Processing Refund
          </h4>
          <p className="text-sm text-[#A0A0B0]">
            We are validating your refund. This may take a few seconds. We'll update the status automatically.
          </p>
        </div>
        <div className="flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse" />
            <span className="text-xs text-[#A0A0B0]">Auto-refreshing...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
