export type SubscriptionPlanId = 'FREE_TRIAL' | 'TERMLY_ALL_ACCESS' | 'ANNUAL_FAMILY';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  priceNgn: number;
  interval: 'term' | 'annual' | 'free';
  maxChildren: number;
  features: string[];
  isPopular?: boolean;
}

export interface PaymentTransaction {
  id: string;
  reference: string;
  parentId: string;
  amountNgn: number;
  planId: SubscriptionPlanId;
  status: 'pending' | 'success' | 'failed';
  channel: 'card' | 'bank_transfer' | 'ussd';
  paidAt?: string;
  createdAt: string;
}
