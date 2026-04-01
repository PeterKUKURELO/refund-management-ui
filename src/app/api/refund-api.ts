import axios from 'axios';
import type { Refund, CreateRefundRequest, RefundTimeline } from '../types/refund';

// Mock database
let mockRefunds: Refund[] = [
  {
    id: 'REF-001',
    merchant_operation_number: 'OP-2026-001',
    amount: 150.00,
    type: 'TOTAL',
    reason: 'Customer requested cancellation',
    status: 'RESOLVED',
    created_at: '2026-03-28T10:30:00Z',
    updated_at: '2026-03-28T11:45:00Z',
    metadata: {
      payment_method: 'Credit Card',
      customer_email: 'customer@example.com',
      original_transaction_date: '2026-03-25T14:20:00Z',
    },
  },
  {
    id: 'REF-002',
    merchant_operation_number: 'OP-2026-002',
    amount: 75.50,
    type: 'PARTIAL',
    reason: 'Product damaged',
    status: 'IN_PROCESS',
    created_at: '2026-03-30T09:15:00Z',
    updated_at: '2026-03-30T09:30:00Z',
    metadata: {
      payment_method: 'PayPal',
      customer_email: 'buyer@example.com',
      original_transaction_date: '2026-03-28T16:45:00Z',
    },
  },
  {
    id: 'REF-003',
    merchant_operation_number: 'OP-2026-003',
    amount: 200.00,
    type: 'TOTAL',
    reason: 'Event cancelled',
    status: 'REGISTERED',
    created_at: '2026-03-31T14:20:00Z',
    updated_at: '2026-03-31T14:25:00Z',
    metadata: {
      payment_method: 'Credit Card',
      customer_email: 'guest@example.com',
      original_transaction_date: '2026-03-29T10:00:00Z',
    },
  },
];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Simulate timeout scenarios (30% chance)
const shouldTimeout = () => Math.random() < 0.3;

// Simulate status progression
const getNextStatus = (currentStatus: string): string => {
  const progression: Record<string, string> = {
    'PENDING': 'REGISTERED',
    'PENDING_TIMEOUT': 'REGISTERED',
    'REGISTERED': 'IN_PROCESS',
    'IN_PROCESS': Math.random() > 0.2 ? 'RESOLVED' : 'REJECTED',
  };
  return progression[currentStatus] || currentStatus;
};

export const refundApi = {
  // Get all refunds
  getRefunds: async (): Promise<Refund[]> => {
    await delay(800);
    return [...mockRefunds].sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },

  // Get single refund by ID
  getRefund: async (id: string): Promise<Refund | null> => {
    await delay(500);
    const refund = mockRefunds.find(r => r.id === id);
    
    // Simulate status progression for non-terminal states
    if (refund && !['RESOLVED', 'REJECTED'].includes(refund.status)) {
      const shouldProgress = Math.random() > 0.5;
      if (shouldProgress) {
        refund.status = getNextStatus(refund.status) as any;
        refund.updated_at = new Date().toISOString();
      }
    }
    
    return refund || null;
  },

  // Create refund
  createRefund: async (data: CreateRefundRequest): Promise<Refund> => {
    // Simulate network delay
    await delay(1500);
    
    // Simulate timeout
    if (shouldTimeout()) {
      await delay(8000); // Long delay to simulate timeout
    }
    
    const newRefund: Refund = {
      id: `REF-${String(mockRefunds.length + 1).padStart(3, '0')}`,
      ...data,
      status: shouldTimeout() ? 'PENDING_TIMEOUT' : 'REGISTERED',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      metadata: {
        payment_method: 'Credit Card',
        customer_email: 'customer@example.com',
        original_transaction_date: new Date(Date.now() - 86400000).toISOString(),
      },
    };
    
    mockRefunds.push(newRefund);
    return newRefund;
  },

  // Get refund timeline
  getRefundTimeline: async (id: string): Promise<RefundTimeline[]> => {
    await delay(400);
    const refund = mockRefunds.find(r => r.id === id);
    if (!refund) return [];
    
    const timeline: RefundTimeline[] = [
      {
        status: 'PENDING',
        timestamp: refund.created_at,
        description: 'Refund request received',
      },
    ];
    
    if (refund.status === 'PENDING_TIMEOUT') {
      timeline.push({
        status: 'PENDING_TIMEOUT',
        timestamp: refund.created_at,
        description: 'Processing timeout - validating status',
      });
    }
    
    if (['REGISTERED', 'IN_PROCESS', 'RESOLVED', 'REJECTED'].includes(refund.status)) {
      const registeredTime = new Date(new Date(refund.created_at).getTime() + 60000).toISOString();
      timeline.push({
        status: 'REGISTERED',
        timestamp: registeredTime,
        description: 'Refund registered in system',
      });
    }
    
    if (['IN_PROCESS', 'RESOLVED', 'REJECTED'].includes(refund.status)) {
      const processingTime = new Date(new Date(refund.created_at).getTime() + 120000).toISOString();
      timeline.push({
        status: 'IN_PROCESS',
        timestamp: processingTime,
        description: 'Processing refund with payment provider',
      });
    }
    
    if (refund.status === 'RESOLVED') {
      timeline.push({
        status: 'RESOLVED',
        timestamp: refund.updated_at,
        description: 'Refund completed successfully',
      });
    }
    
    if (refund.status === 'REJECTED') {
      timeline.push({
        status: 'REJECTED',
        timestamp: refund.updated_at,
        description: 'Refund rejected - insufficient funds or invalid operation',
      });
    }
    
    return timeline;
  },
};
