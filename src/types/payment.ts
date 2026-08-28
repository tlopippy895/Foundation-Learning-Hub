export type SubscriptionPlanId = 'monthly' | 'termly' | 'annual' | 'FREE_TRIAL' | 'TERMLY_ALL_ACCESS' | 'ANNUAL_FAMILY';

export type PaymentChannel = 'card' | 'bank_transfer' | 'ussd' | 'qr' | 'bank' | 'mobile_money';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  priceNgn: number;
  interval: 'monthly' | 'term' | 'annual' | 'free';
  maxChildren: number;
  features: string[];
  isPopular?: boolean;
  badge?: string;
  savings?: string;
  description?: string;
  periodText: string;
}

export interface PaymentTransaction {
  id: string;
  reference: string;
  parentId: string;
  parentEmail: string;
  parentName?: string;
  pupilName?: string;
  pupilClass?: string;
  amountNgn: number;
  amountKobo: number;
  planId: SubscriptionPlanId;
  planName: string;
  status: 'pending' | 'success' | 'failed' | 'abandoned';
  channel: PaymentChannel;
  currency: 'NGN' | string;
  paidAt?: string;
  createdAt: string;
  paystackAuthorizationUrl?: string;
  paystackAccessCode?: string;
  authCode?: string;
  customerCode?: string;
  gatewayResponse?: string;
  bank?: string;
  last4?: string;
  cardType?: string;
  receiptUrl?: string;
}

export interface PaystackConfigResponse {
  publicKey: string;
  isLive: boolean;
  currency: string;
  supportedChannels: PaymentChannel[];
  testModeNotice?: string;
}

export interface PaystackInitializeRequest {
  email: string;
  amountNgn: number;
  planId: string;
  planName: string;
  parentName?: string;
  pupilName?: string;
  pupilClass?: string;
  callbackUrl?: string;
  channels?: PaymentChannel[];
}

export interface PaystackInitializeResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export interface PaystackVerifyResponse {
  status: boolean;
  message: string;
  data: {
    id?: number;
    status: 'success' | 'failed' | 'abandoned';
    reference: string;
    amount: number; // in kobo
    message?: string;
    gateway_response?: string;
    paid_at?: string;
    created_at?: string;
    channel: string;
    currency: string;
    ip_address?: string;
    metadata?: Record<string, any>;
    fees?: number;
    customer?: {
      id?: number;
      first_name?: string;
      last_name?: string;
      email: string;
      customer_code?: string;
      phone?: string;
    };
    authorization?: {
      authorization_code?: string;
      bin?: string;
      last4?: string;
      exp_month?: string;
      exp_year?: string;
      channel?: string;
      card_type?: string;
      bank?: string;
      country_code?: string;
      brand?: string;
      reusable?: boolean;
      signature?: string;
    };
    plan?: any;
  };
}

export interface PaymentReceipt {
  reference: string;
  receiptNumber: string;
  parentName: string;
  parentEmail: string;
  pupilName?: string;
  pupilClass?: string;
  planName: string;
  planId: string;
  amountNgn: number;
  amountKobo: number;
  currency: string;
  channel: string;
  paidAt: string;
  expiryDate: string;
  status: 'SUCCESSFUL' | 'PENDING' | 'FAILED';
  cardDetails?: {
    brand?: string;
    last4?: string;
    bank?: string;
  };
  bankTransferDetails?: {
    bankName?: string;
    accountNumber?: string;
  };
  narration: string;
}
