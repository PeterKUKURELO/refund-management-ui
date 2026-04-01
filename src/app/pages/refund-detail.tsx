import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { 
  CreditCard, 
  Mail, 
  Calendar, 
  DollarSign, 
  FileText,
  RefreshCw,
} from 'lucide-react';
import { Navbar } from '../components/navbar';
import { StatusBadge } from '../components/status-badge';
import { LoadingOverlay } from '../components/loading-spinner';
import { TimeoutBanner } from '../components/timeout-banner';
import { RefundTimeline } from '../components/refund-timeline';
import { refundApi } from '../api/refund-api';
import { formatCurrency, isActiveStatus } from '../lib/utils';
import { format } from 'date-fns';

export function RefundDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: refund, isLoading } = useQuery({
    queryKey: ['refund', id],
    queryFn: () => refundApi.getRefund(id!),
    enabled: !!id,
    refetchInterval: (query) => {
      // Auto-refresh if refund has timeout or processing status
      const status = query.state.data?.status;
      const shouldRefetch = status && isActiveStatus(status);
      return shouldRefetch ? 5000 : false; // 5 seconds
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F]">
        <Navbar showBackButton />
        <main className="max-w-5xl mx-auto px-6 py-8">
          <LoadingOverlay message="Loading refund details..." />
        </main>
      </div>
    );
  }

  if (!refund) {
    return (
      <div className="min-h-screen bg-[#0B0B0F]">
        <Navbar showBackButton />
        <main className="max-w-5xl mx-auto px-6 py-8">
          <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-12 text-center">
            <h3 className="text-lg font-medium text-white mb-2">Refund not found</h3>
            <p className="text-sm text-[#A0A0B0]">
              The refund you're looking for doesn't exist
            </p>
          </div>
        </main>
      </div>
    );
  }

  const isProcessing = isActiveStatus(refund.status);

  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <Navbar showBackButton />
      
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-2">
                Refund Details
              </h2>
              <p className="text-[#A0A0B0] font-mono">{refund.id}</p>
            </div>
            <StatusBadge status={refund.status} />
          </div>
          
          {refund.status === 'PENDING_TIMEOUT' && (
            <TimeoutBanner refundId={refund.id} />
          )}

          {isProcessing && refund.status !== 'PENDING_TIMEOUT' && (
            <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-[#3B82F6] animate-spin" />
                <p className="text-sm text-[#A0A0B0]">
                  Refund is being processed. Status updates automatically every 5 seconds.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Card */}
            <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                      <FileText className="w-4 h-4" />
                      <span className="text-sm">Operation Number</span>
                    </div>
                    <p className="text-white font-medium">
                      {refund.merchant_operation_number}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Amount</span>
                    </div>
                    <p className="text-2xl font-semibold text-[#17C3A5]">
                      {formatCurrency(refund.amount)}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                      <RefreshCw className="w-4 h-4" />
                      <span className="text-sm">Refund Type</span>
                    </div>
                    <p className="text-white font-medium">
                      {refund.type}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Created</span>
                    </div>
                    <p className="text-white font-medium">
                      {format(new Date(refund.created_at), 'MMM d, yyyy HH:mm')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-start gap-2 text-[#A0A0B0] mb-2">
                  <FileText className="w-4 h-4 mt-0.5" />
                  <span className="text-sm">Reason</span>
                </div>
                <p className="text-white">
                  {refund.reason}
                </p>
              </div>
            </div>

            {/* Timeline Card */}
            <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Timeline</h3>
              <RefundTimeline refundId={refund.id} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Info */}
            {refund.metadata && (
              <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-6">
                  Payment Information
                </h3>
                
                <div className="space-y-5">
                  {refund.metadata.payment_method && (
                    <div>
                      <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                        <CreditCard className="w-4 h-4" />
                        <span className="text-sm">Payment Method</span>
                      </div>
                      <p className="text-white">
                        {refund.metadata.payment_method}
                      </p>
                    </div>
                  )}

                  {refund.metadata.customer_email && (
                    <div>
                      <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">Customer Email</span>
                      </div>
                      <p className="text-white">
                        {refund.metadata.customer_email}
                      </p>
                    </div>
                  )}

                  {refund.metadata.original_transaction_date && (
                    <div>
                      <div className="flex items-center gap-2 text-[#A0A0B0] mb-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Original Transaction</span>
                      </div>
                      <p className="text-white">
                        {format(new Date(refund.metadata.original_transaction_date), 'MMM d, yyyy HH:mm')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Timestamps */}
            <div className="bg-[#1A1A22] border border-white/10 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">
                Timestamps
              </h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#A0A0B0] mb-1">Created At</p>
                  <p className="text-sm text-white font-mono">
                    {format(new Date(refund.created_at), 'yyyy-MM-dd HH:mm:ss')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#A0A0B0] mb-1">Last Updated</p>
                  <p className="text-sm text-white font-mono">
                    {format(new Date(refund.updated_at), 'yyyy-MM-dd HH:mm:ss')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}