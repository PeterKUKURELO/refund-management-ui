import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { refundApi } from '../api/refund-api';
import type { CreateRefundRequest, RefundType } from '../types/refund';
import { toast } from 'sonner';

interface CreateRefundModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateRefundModal({ isOpen, onClose }: CreateRefundModalProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<CreateRefundRequest>({
    merchant_operation_number: '',
    amount: 0,
    type: 'TOTAL',
    reason: '',
  });

  const createMutation = useMutation({
    mutationFn: refundApi.createRefund,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['refunds'] });
      
      if (data.status === 'PENDING_TIMEOUT') {
        toast.warning('Refund is being processed', {
          description: 'This is taking longer than expected. We are validating the status.',
        });
      } else {
        toast.success('Refund created successfully', {
          description: `Refund ${data.id} has been registered.`,
        });
      }
      
      onClose();
      setFormData({
        merchant_operation_number: '',
        amount: 0,
        type: 'TOTAL',
        reason: '',
      });
    },
    onError: (error) => {
      toast.error('Failed to create refund', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.merchant_operation_number || formData.amount <= 0 || !formData.reason) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    createMutation.mutate(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => !createMutation.isPending && onClose()}
      />
      
      {/* Modal */}
      <div className="relative bg-[#1A1A22] border border-white/10 rounded-2xl shadow-2xl max-w-lg w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-xl font-semibold text-white">Create Refund</h2>
            <p className="text-sm text-[#A0A0B0] mt-1">
              Submit a new refund request
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={createMutation.isPending}
            className="
              text-[#A0A0B0] hover:text-white transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Operation Number */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Merchant Operation Number *
            </label>
            <input
              type="text"
              value={formData.merchant_operation_number}
              onChange={(e) => setFormData({ ...formData, merchant_operation_number: e.target.value })}
              disabled={createMutation.isPending}
              placeholder="OP-2026-001"
              className="
                w-full px-4 py-3 bg-[#14141A] border border-white/10 
                rounded-lg text-white placeholder-[#A0A0B0]
                focus:outline-none focus:ring-2 focus:ring-[#17C3A5] focus:border-transparent
                transition-all disabled:opacity-50 disabled:cursor-not-allowed
              "
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Amount *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0B0]">
                $
              </span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount || ''}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                disabled={createMutation.isPending}
                placeholder="0.00"
                className="
                  w-full pl-8 pr-4 py-3 bg-[#14141A] border border-white/10 
                  rounded-lg text-white placeholder-[#A0A0B0]
                  focus:outline-none focus:ring-2 focus:ring-[#17C3A5] focus:border-transparent
                  transition-all disabled:opacity-50 disabled:cursor-not-allowed
                "
              />
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Refund Type *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'TOTAL' })}
                disabled={createMutation.isPending}
                className={`
                  px-4 py-3 rounded-lg border transition-all font-medium
                  ${formData.type === 'TOTAL'
                    ? 'bg-[#17C3A5]/10 border-[#17C3A5] text-[#17C3A5]'
                    : 'bg-[#14141A] border-white/10 text-[#A0A0B0] hover:border-white/20'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                Total
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'PARTIAL' })}
                disabled={createMutation.isPending}
                className={`
                  px-4 py-3 rounded-lg border transition-all font-medium
                  ${formData.type === 'PARTIAL'
                    ? 'bg-[#17C3A5]/10 border-[#17C3A5] text-[#17C3A5]'
                    : 'bg-[#14141A] border-white/10 text-[#A0A0B0] hover:border-white/20'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                Partial
              </button>
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Reason *
            </label>
            <textarea
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              disabled={createMutation.isPending}
              placeholder="Describe the reason for this refund..."
              rows={4}
              className="
                w-full px-4 py-3 bg-[#14141A] border border-white/10 
                rounded-lg text-white placeholder-[#A0A0B0] resize-none
                focus:outline-none focus:ring-2 focus:ring-[#17C3A5] focus:border-transparent
                transition-all disabled:opacity-50 disabled:cursor-not-allowed
              "
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={createMutation.isPending}
              className="
                flex-1 px-4 py-3 bg-[#14141A] border border-white/10 
                text-white rounded-lg font-medium
                hover:bg-[#1F1F27] transition-all
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="
                flex-1 px-4 py-3 bg-[#17C3A5] text-[#0B0B0F] 
                rounded-lg font-medium transition-all
                hover:bg-[#15B497] hover:shadow-lg hover:shadow-[#17C3A5]/20
                active:scale-95
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center justify-center gap-2
              "
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Refund'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
