import { SubscriptionPlan, PaymentChannel, PaymentReceipt, PaystackInitializeRequest } from '../../types/payment';

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: {
        key: string;
        email: string;
        amount: number; // in kobo
        ref?: string;
        currency?: string;
        channels?: string[];
        metadata?: Record<string, any>;
        callback: (response: { reference: string; status?: string; message?: string; trans?: string; transaction?: string }) => void;
        onClose: () => void;
      }) => {
        openIframe: () => void;
      };
    };
  }
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Starter',
    priceNgn: 4500,
    interval: 'monthly',
    periodText: 'per month',
    maxChildren: 1,
    description: 'Ideal for trying out personalized home lessons with 1 pupil profile',
    isPopular: false,
    features: [
      'Full Primary 1–6 NERDC curriculum',
      'All 3 AI Teachers (Funmi, Amaka, Tunde)',
      'Unlimited 45-minute interactive lessons',
      'Digital teaching aids (Counters, Phonics, Number Lines)',
      'Basic parent progress dashboard',
      'Standard speech pacing & phonics mode',
    ],
  },
  {
    id: 'termly',
    name: 'Termly Mastery Plan',
    priceNgn: 12500,
    interval: 'term',
    periodText: 'per school term (4 months)',
    badge: 'RECOMMENDED • BEST VALUE',
    isPopular: true,
    savings: 'Save 30% vs monthly',
    maxChildren: 3,
    description: 'Complete Nigerian school term coverage with AI diagnostic gap detection',
    features: [
      'Everything in Monthly Starter',
      'Up to 3 Pupil profiles for siblings',
      'Weekly AI Diagnostic Parent WhatsApp Reports',
      'Actionable Nigerian home coaching tips',
      'Continuous mastery gap detection & remediation',
      'Offline printable homework practice sheets',
      'Concrete teaching aids (Real Naira, Local Market Counting)',
    ],
  },
  {
    id: 'annual',
    name: 'Full Academic Year VIP',
    priceNgn: 32000,
    interval: 'annual',
    periodText: 'per academic year (12 months)',
    savings: 'Best Long-Term Value',
    isPopular: false,
    maxChildren: 5,
    description: 'Covers all 3 Nigerian school terms + National Common Entrance prep',
    features: [
      'Everything in Termly Mastery',
      'All 3 School Terms (1st, 2nd, 3rd Term)',
      'National Common Entrance Exam prep modules',
      'Priority WhatsApp parent support line',
      'Up to 5 Pupil profiles for the entire family',
      'Personalized holiday mastery catch-up scheme',
    ],
  },
];

let scriptLoadingPromise: Promise<boolean> | null = null;

export function loadPaystackInlineScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.PaystackPop) return Promise.resolve(true);

  if (scriptLoadingPromise) return scriptLoadingPromise;

  scriptLoadingPromise = new Promise((resolve) => {
    // Check if script element already exists
    const existingScript = document.querySelector('script[src="https://js.paystack.co/v1/inline.js"]');
    if (existingScript) {
      if (window.PaystackPop) {
        resolve(true);
        return;
      }
      existingScript.addEventListener('load', () => resolve(true));
      existingScript.addEventListener('error', () => resolve(false));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.onload = () => {
      console.log('Paystack Inline JS SDK loaded successfully');
      resolve(true);
    };
    script.onerror = (err) => {
      console.warn('Could not load Paystack Inline JS SDK from CDN. Will use direct in-app gateway.', err);
      resolve(false);
    };
    document.head.appendChild(script);
  });

  return scriptLoadingPromise;
}

export function formatNaira(amountNgn: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amountNgn);
}

export function generatePaystackReference(prefix = 'BHL_PSTK'): string {
  const timestamp = Date.now();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}_${timestamp}_${random}`;
}

export interface PaystackPopupOptions {
  publicKey: string;
  email: string;
  amountNgn: number;
  reference?: string;
  planName?: string;
  parentName?: string;
  pupilName?: string;
  channels?: PaymentChannel[];
  onSuccess: (reference: string) => void;
  onCancel?: () => void;
}

export async function triggerPaystackInlinePopup(options: PaystackPopupOptions): Promise<boolean> {
  const isLoaded = await loadPaystackInlineScript();
  if (!isLoaded || !window.PaystackPop) {
    console.warn('Paystack inline not available, switching to direct checkout');
    return false;
  }

  const ref = options.reference || generatePaystackReference();
  const amountKobo = Math.round(options.amountNgn * 100);

  try {
    const handler = window.PaystackPop.setup({
      key: options.publicKey || 'pk_test_brightly_demo',
      email: options.email,
      amount: amountKobo,
      ref: ref,
      currency: 'NGN',
      channels: options.channels || ['card', 'bank', 'ussd', 'qr', 'bank_transfer'],
      metadata: {
        custom_fields: [
          {
            display_name: 'Parent Name',
            variable_name: 'parent_name',
            value: options.parentName || 'Parent',
          },
          {
            display_name: 'Pupil Name',
            variable_name: 'pupil_name',
            value: options.pupilName || 'Primary Pupil',
          },
          {
            display_name: 'Subscribed Plan',
            variable_name: 'plan_name',
            value: options.planName || 'Termly Mastery Plan',
          },
        ],
      },
      callback: (response) => {
        const transactionRef = response.reference || ref;
        options.onSuccess(transactionRef);
      },
      onClose: () => {
        if (options.onCancel) {
          options.onCancel();
        }
      },
    });

    handler.openIframe();
    return true;
  } catch (err) {
    console.error('Error invoking PaystackPop.setup:', err);
    return false;
  }
}

// Generate realistic simulated Paystack dedicated virtual bank account
export function generatePaystackVirtualAccount(email: string, amountNgn: number) {
  const accounts = [
    { bank: 'Wema Bank / Paystack-Titan', accountName: 'Brightly Home Lesson / Paystack', number: '9938' + Math.floor(100000 + Math.random() * 900000) },
    { bank: 'Titan Trust Bank', accountName: 'Brightly Education Ltd / PSTK', number: '0029' + Math.floor(100000 + Math.random() * 900000) },
    { bank: 'Providus Bank', accountName: 'Brightly Learning PSTK', number: '8812' + Math.floor(100000 + Math.random() * 900000) },
  ];
  return accounts[Math.floor(Math.random() * accounts.length)];
}

// Nigerian USSD String Generator
export function getNigerianUssdCode(bank: string, amountNgn: number): string {
  switch (bank.toLowerCase()) {
    case 'gtbank':
    case 'gtb':
      return `*737*50*${amountNgn}*419#`;
    case 'zenith':
      return `*966*${amountNgn}*00293#`;
    case 'access':
    case 'access bank':
      return `*901*00*${amountNgn}#`;
    case 'firstbank':
    case 'first bank':
      return `*894*${amountNgn}*9912#`;
    case 'uba':
      return `*919*${amountNgn}*7741#`;
    case 'kuda':
      return `*894*${amountNgn}*KUDA#`;
    default:
      return `*737*50*${amountNgn}*419#`;
  }
}
