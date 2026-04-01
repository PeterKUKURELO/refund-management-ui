import { useQuery } from '@tanstack/react-query';
import { Check, Circle } from 'lucide-react';
import { refundApi } from '../api/refund-api';
import type { RefundStatus } from '../types/refund';
import { formatDistanceToNow } from 'date-fns';

interface RefundTimelineProps {
  refundId: string;
}

const statusOrder: RefundStatus[] = [
  'PENDING',
  'REGISTERED',
  'IN_PROCESS',
  'RESOLVED',
];

const statusInfo: Record<RefundStatus, { icon: string; color: string }> = {
  PENDING: { icon: '📝', color: '#6B7280' },
  PENDING_TIMEOUT: { icon: '⏳', color: '#F59E0B' },
  REGISTERED: { icon: '✅', color: '#3B82F6' },
  IN_PROCESS: { icon: '⚙️', color: '#A855F7' },
  RESOLVED: { icon: '🎉', color: '#22C55E' },
  REJECTED: { icon: '❌', color: '#EF4444' },
};

export function RefundTimeline({ refundId }: RefundTimelineProps) {
  const { data: timeline } = useQuery({
    queryKey: ['refund-timeline', refundId],
    queryFn: () => refundApi.getRefundTimeline(refundId),
  });

  if (!timeline || timeline.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {timeline.map((item, index) => {
        const isLast = index === timeline.length - 1;
        const info = statusInfo[item.status];

        return (
          <div key={index} className="flex gap-4 relative">
            {/* Timeline line */}
            {!isLast && (
              <div className="absolute left-6 top-12 bottom-0 w-px bg-white/10" />
            )}

            {/* Icon */}
            <div
              className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 relative z-10"
              style={{
                backgroundColor: `${info.color}20`,
                borderColor: `${info.color}40`,
              }}
            >
              <span className="text-xl">{info.icon}</span>
            </div>

            {/* Content */}
            <div className="flex-1 pb-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-sm font-medium text-white mb-1">
                    {item.description}
                  </h4>
                  <p className="text-xs text-[#A0A0B0]">
                    {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                  </p>
                </div>
                <div
                  className="px-2 py-1 rounded text-xs font-medium"
                  style={{
                    backgroundColor: `${info.color}20`,
                    color: info.color,
                  }}
                >
                  {item.status.replace('_', ' ')}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
