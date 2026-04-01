export type RefundStatus = 
  | 'PENDING'
  | 'PENDING_TIMEOUT'
  | 'REGISTERED'
  | 'IN_PROCESS'
  | 'RESOLVED'
  | 'REJECTED';

export type RefundType = 'TOTAL' | 'PARTIAL';

export interface Refund {
  id: string;
  merchant_operation_number: string;
  amount: number;
  type: RefundType;
  reason: string;
  status: RefundStatus;
  created_at: string;
  updated_at: string;
  metadata?: {
    payment_method?: string;
    customer_email?: string;
    original_transaction_date?: string;
  };
}

export interface CreateRefundRequest {
  merchant_operation_number: string;
  amount: number;
  type: RefundType;
  reason: string;
}

export interface RefundTimeline {
  status: RefundStatus;
  timestamp: string;
  description: string;
}
