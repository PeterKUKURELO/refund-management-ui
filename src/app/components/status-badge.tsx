import type { RefundStatus } from '../types/refund';

interface StatusBadgeProps {
  status: RefundStatus;
}

const statusConfig: Record<RefundStatus, { label: string; className: string }> = {
  PENDING: {
    label: 'Pending',
    className: 'bg-[#6B7280]/10 text-[#6B7280] border-[#6B7280]/20',
  },
  PENDING_TIMEOUT: {
    label: 'Pending Timeout',
    className: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  },
  REGISTERED: {
    label: 'Registered',
    className: 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20',
  },
  IN_PROCESS: {
    label: 'In Process',
    className: 'bg-[#A855F7]/10 text-[#A855F7] border-[#A855F7]/20',
  },
  RESOLVED: {
    label: 'Resolved',
    className: 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20',
  },
  REJECTED: {
    label: 'Rejected',
    className: 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
        border text-xs font-medium transition-all
        ${config.className}
      `}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      {config.label}
    </span>
  );
}
