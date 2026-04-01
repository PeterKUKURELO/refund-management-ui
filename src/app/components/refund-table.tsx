import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { ArrowRight, Eye, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { refundApi } from '../api/refund-api';
import { StatusBadge } from './status-badge';
import { LoadingOverlay } from './loading-spinner';
import { TimeoutBanner } from './timeout-banner';
import { formatCurrency, isActiveStatus } from '../lib/utils';
import { formatDistanceToNow } from 'date-fns';

export function RefundTable() {
  const { data: refunds, isLoading } = useQuery({
    queryKey: ['refunds'],
    queryFn: refundApi.getRefunds,
    refetchInterval: (query) => {
      // Auto-refresh if any refund has timeout or processing status
      const hasActiveRefunds = query.state.data?.some((r) => isActiveStatus(r.status));
      return hasActiveRefunds ? 5000 : false; // 5 seconds
    },
  });

  const hasTimeoutRefunds = refunds?.some((r) => r.status === 'PENDING_TIMEOUT');

  if (isLoading) {
    return <LoadingOverlay message="Loading refunds..." />;
  }

  if (!refunds || refunds.length === 0) {
    return (
      <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-12 text-center">
        <div className="w-16 h-16 bg-[#14141A] rounded-full flex items-center justify-center mx-auto mb-4">
          <TrendingUp className="w-8 h-8 text-[#A0A0B0]" />
        </div>
        <h3 className="text-lg font-medium text-white mb-2">No refunds yet</h3>
        <p className="text-sm text-[#A0A0B0]">
          Create your first refund to get started
        </p>
      </div>
    );
  }

  // Calculate stats
  const stats = {
    total: refunds.length,
    pending: refunds.filter((r) => isActiveStatus(r.status)).length,
    resolved: refunds.filter((r) => r.status === 'RESOLVED').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-5 hover:border-[#17C3A5]/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#A0A0B0] mb-1">Total Refunds</p>
              <p className="text-3xl font-semibold text-white">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-[#17C3A5]/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#17C3A5]" />
            </div>
          </div>
        </div>

        <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-5 hover:border-[#F59E0B]/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#A0A0B0] mb-1">Pending</p>
              <p className="text-3xl font-semibold text-white">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#F59E0B]" />
            </div>
          </div>
        </div>

        <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-5 hover:border-[#22C55E]/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#A0A0B0] mb-1">Resolved</p>
              <p className="text-3xl font-semibold text-white">{stats.resolved}</p>
            </div>
            <div className="w-12 h-12 bg-[#22C55E]/10 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-[#22C55E]" />
            </div>
          </div>
        </div>
      </div>

      {/* Timeout Banner */}
      {hasTimeoutRefunds && <TimeoutBanner refundId="" />}

      {/* Table */}
      <div className="bg-[#1A1A22] border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-[#14141A]/50">
                <th className="px-6 py-4 text-left text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Operation Number
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Refund ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Last Update
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-[#A0A0B0] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {refunds.map((refund) => (
                <tr
                  key={refund.id}
                  className="hover:bg-[#14141A]/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-white">
                      {refund.merchant_operation_number}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-[#A0A0B0] font-mono">
                      {refund.id}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-white">
                      {formatCurrency(refund.amount)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-[#A0A0B0]">
                      {refund.type}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={refund.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-[#A0A0B0]">
                      {formatDistanceToNow(new Date(refund.updated_at), { addSuffix: true })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      to={`/refund/${refund.id}`}
                      className="
                        inline-flex items-center gap-2 px-3 py-2 
                        bg-[#14141A] border border-white/10 rounded-lg
                        text-sm text-white hover:border-[#17C3A5] hover:text-[#17C3A5]
                        transition-all opacity-0 group-hover:opacity-100
                      "
                    >
                      <Eye className="w-4 h-4" />
                      View
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}