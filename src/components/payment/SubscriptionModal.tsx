import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, Sparkles, X, CreditCard, Lock } from 'lucide-react';
import { paymentService } from '../../services/paymentService';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  parentEmail?: string;
  onSubscriptionSuccess: (plan: string) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  parentEmail = 'parent@example.com',
  onSubscriptionSuccess,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'termly' | 'monthly' | 'annual'>('termly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'select' | 'simulating' | 'success'>('select');
  const [txRef, setTxRef] = useState<string>('');

  if (!isOpen) return null;

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      priceNgn: 4500,
      period: 'per month',
      description: 'Ideal for trying out personalized home lessons',
      popular: false,
      features: [
        'Full Primary 1–6 NERDC curriculum',
        'All 3 AI Teachers (Funmi, Amaka, Tunde)',
        'Unlimited 45-minute lessons',
        'Interactive digital teaching aids',
        'Basic parent progress dashboard',
      ],
    },
    {
      id: 'termly',
      name: 'Termly Mastery Plan',
      priceNgn: 12500,
      period: 'per school term (4 months)',
      badge: 'RECOMMENDED • BEST VALUE',
      popular: true,
      savings: 'Save 30% vs monthly',
      features: [
        'Everything in Monthly, plus:',
        'Up to 3 Pupil profiles included',
        'Weekly AI Diagnostic Parent Reports',
        'Actionable Nigerian home coaching tips',
        'Continuous mastery gap detection',
        'Offline printable homework practice sheets',
      ],
    },
    {
      id: 'annual',
      name: 'Full Academic Year',
      priceNgn: 32000,
      period: 'per academic year (12 months)',
      popular: false,
      savings: 'Best Long-Term Savings',
      features: [
        'Everything in Termly Mastery',
        'All 3 School Terms covered',
        'National Common Entrance prep (Pri 6)',
        'Priority WhatsApp parent support',
        'Unlimited pupil profiles for the family',
      ],
    },
  ];

  const handlePay = async () => {
    setIsProcessing(true);
    setPaymentStep('simulating');

    const currentPlan = plans.find((p) => p.id === selectedPlan)!;

    // Simulate Paystack checkout flow
    try {
      const initResult = await paymentService.initializePayment(
        parentEmail,
        currentPlan.priceNgn,
        currentPlan.name
      );
      setTxRef(initResult.reference);

      // Simulate payment confirmation delay
      setTimeout(() => {
        setIsProcessing(false);
        setPaymentStep('success');
        setTimeout(() => {
          onSubscriptionSuccess(currentPlan.name);
          onClose();
        }, 1800);
      }, 1500);
    } catch (error) {
      console.error('Payment failed', error);
      setIsProcessing(false);
      setPaymentStep('select');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[#FDFCF0] w-full max-w-4xl rounded-3xl border-2 border-emerald-500 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#008751] to-[#006038] text-white p-6 sm:p-8 flex items-center justify-between relative">
          <div>
            <div className="flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Brightly Home Lesson Family Access</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Choose Your Family Learning Plan</h2>
            <p className="text-emerald-100 text-xs sm:text-sm font-medium mt-1">
              Guaranteed conceptual mastery for your child. Cancel or switch plans at any time.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {paymentStep === 'simulating' && (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 border-4 border-[#008751] border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="text-xl font-black text-[#1A202C]">Connecting to Paystack Secure Checkout...</h3>
              <p className="text-sm text-gray-600">
                Simulating secure payment gateway transaction ref: <code className="bg-gray-100 px-2 py-1 rounded-md text-xs font-mono">{txRef || 'BHL_INITIALIZING...'}</code>
              </p>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="py-16 text-center space-y-4">
              <div className="w-20 h-20 bg-emerald-100 border-4 border-emerald-500 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <h3 className="text-2xl font-black text-[#008751]">Payment Successful!</h3>
              <p className="text-sm font-bold text-gray-700">
                Your family subscription is now active. Unlocking full mastery lessons for your pupils!
              </p>
            </div>
          )}

          {paymentStep === 'select' && (
            <div className="space-y-6">
              {/* Plan Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {plans.map((plan) => {
                  const isSelected = selectedPlan === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan.id as any)}
                      className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                        isSelected
                          ? 'bg-emerald-50/90 border-[#008751] ring-4 ring-emerald-200 shadow-lg'
                          : 'bg-white border-[#E2E8F0] hover:border-emerald-300 hover:shadow-md'
                      }`}
                    >
                      {plan.badge && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
                          {plan.badge}
                        </div>
                      )}

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-black text-[#1A202C]">{plan.name}</h4>
                          {plan.savings && (
                            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                              {plan.savings}
                            </span>
                          )}
                        </div>

                        <div className="pt-1">
                          <div className="text-3xl font-black text-[#008751]">
                            ₦{plan.priceNgn.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500 font-bold">{plan.period}</div>
                        </div>

                        <p className="text-xs text-gray-600 font-medium">{plan.description}</p>

                        <div className="border-t border-gray-100 pt-3 space-y-2">
                          {plan.features.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-[#2D3748]">
                              <Check className="w-3.5 h-3.5 text-[#008751] shrink-0 mt-0.5" />
                              <span className="leading-tight">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlan(plan.id as any);
                        }}
                        className={`w-full mt-6 py-2.5 rounded-xl font-black text-xs transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#008751] text-white shadow-md'
                            : 'bg-[#EDF2F7] text-gray-700 hover:bg-[#E2E8F0]'
                        }`}
                      >
                        {isSelected ? 'Selected Plan' : 'Select Plan'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Paystack Security Notice & CTA */}
              <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#008751] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1A202C] flex items-center gap-1.5">
                      <span>Secured by Paystack</span>
                      <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.2 rounded">
                        256-Bit SSL Encrypted
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-500">
                      Supports Nigerian Debit Cards (Mastercard, Visa, Verve), Bank Transfer & USSD.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={onClose}
                    className="flex-1 sm:flex-none px-4 py-3 rounded-2xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="flex-1 sm:flex-none px-6 py-3 rounded-2xl bg-[#008751] hover:bg-[#006038] text-white font-black text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pay with Paystack</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
