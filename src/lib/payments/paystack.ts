export interface PaystackInitConfig {
  email: string;
  amountNgn: number;
  planName: string;
  onSuccess: (ref: string) => void;
  onClose: () => void;
}

export function initializePaystackCheckout(config: PaystackInitConfig) {
  // Paystack standard checkout wrapper for Nigerian Parent Subscription
  const reference = `BHL_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  console.log(`Initialized Paystack payment ref: ${reference} for ${config.email} (₦${config.amountNgn})`);
  
  // Return transaction metadata
  return {
    reference,
    amountKobo: config.amountNgn * 100,
    currency: 'NGN',
  };
}
