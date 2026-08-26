import { initializePaystackCheckout } from '../lib/payments/paystack';

export const paymentService = {
  initializePayment: async (email: string, amountNgn: number, planName: string) => {
    return initializePaystackCheckout({
      email,
      amountNgn,
      planName,
      onSuccess: (ref) => console.log('Payment successful:', ref),
      onClose: () => console.log('Payment modal closed'),
    });
  },
};
