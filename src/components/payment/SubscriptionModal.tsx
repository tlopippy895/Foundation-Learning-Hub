import React, { useState, useEffect } from 'react';
import {
  Check,
  ShieldCheck,
  Zap,
  Sparkles,
  X,
  CreditCard,
  Lock,
  Building2,
  PhoneCall,
  Smartphone,
  Copy,
  CheckCircle2,
  ExternalLink,
  Printer,
  FileCheck,
  AlertCircle,
  Clock,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { paymentService } from '../../services/paymentService';
import {
  SUBSCRIPTION_PLANS,
  formatNaira,
  triggerPaystackInlinePopup,
  generatePaystackVirtualAccount,
  getNigerianUssdCode,
} from '../../lib/payments/paystack';
import { PaymentReceipt, PaymentChannel, PaystackConfigResponse } from '../../types/payment';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  parentEmail?: string;
  parentName?: string;
  pupilName?: string;
  pupilClass?: string;
  onSubscriptionSuccess: (planName: string, receipt?: PaymentReceipt) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  parentEmail = 'parent@example.com',
  parentName = 'Mrs. Folashade Adeyemi',
  pupilName = 'Daniel Adeyemi',
  pupilClass = 'Primary 1',
  onSubscriptionSuccess,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<'monthly' | 'termly' | 'annual'>('termly');
  const [selectedChannel, setSelectedChannel] = useState<PaymentChannel>('card');
  const [checkoutMode, setCheckoutMode] = useState<'select_plan' | 'paystack_direct' | 'processing' | 'otp_verify' | 'bank_transfer' | 'ussd' | 'receipt_view'>('select_plan');
  const [paystackConfig, setPaystackConfig] = useState<PaystackConfigResponse | null>(null);
  const [txRef, setTxRef] = useState<string>('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedUssd, setCopiedUssd] = useState(false);
  const [selectedUssdBank, setSelectedUssdBank] = useState<string>('gtbank');
  const [activeReceipt, setActiveReceipt] = useState<PaymentReceipt | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpValue, setOtpValue] = useState<string>('123456');

  // Virtual bank account state for transfer
  const [virtualAccount, setVirtualAccount] = useState<{ bank: string; accountName: string; number: string } | null>(null);

  // Card form state
  const [cardNumber, setCardNumber] = useState('5399 4100 8920 4081');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('883');
  const [cardPin, setCardPin] = useState('****');

  useEffect(() => {
    if (isOpen) {
      paymentService.getConfig().then((cfg) => setPaystackConfig(cfg));
      setVirtualAccount(generatePaystackVirtualAccount(parentEmail, 12500));
    }
  }, [isOpen, parentEmail]);

  if (!isOpen) return null;

  const currentPlan = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[1];

  // 1. Launch Paystack Inline Popup
  const handleLaunchPaystackPopup = async () => {
    setCheckoutMode('processing');
    try {
      const initRes = await paymentService.initializePayment({
        email: parentEmail,
        amountNgn: currentPlan.priceNgn,
        planId: currentPlan.id,
        planName: currentPlan.name,
        parentName,
        pupilName,
        pupilClass,
      });

      const reference = initRes.data.reference;
      setTxRef(reference);

      // Attempt to launch inline iframe popup
      const opened = await triggerPaystackInlinePopup({
        publicKey: paystackConfig?.publicKey || 'pk_test_brightly_demo',
        email: parentEmail,
        amountNgn: currentPlan.priceNgn,
        reference,
        planName: currentPlan.name,
        parentName,
        pupilName,
        onSuccess: async (verifiedRef) => {
          setIsVerifying(true);
          const verifyResult = await paymentService.verifyPayment(verifiedRef, currentPlan.name);
          setIsVerifying(false);
          if (verifyResult.receipt) {
            setActiveReceipt(verifyResult.receipt);
            setCheckoutMode('receipt_view');
            onSubscriptionSuccess(currentPlan.name, verifyResult.receipt);
          }
        },
        onCancel: () => {
          setCheckoutMode('select_plan');
        },
      });

      // If popup didn't trigger (e.g. iframe restrictions or fallback), switch to in-app Paystack gateway
      if (!opened) {
        setCheckoutMode('paystack_direct');
      }
    } catch (e) {
      console.warn('Paystack popup trigger failed, opening interactive direct checkout', e);
      setCheckoutMode('paystack_direct');
    }
  };

  // 2. Direct in-app Paystack Card payment
  const handleDirectCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutMode('processing');
    // Simulate 3DS OTP prompt standard for Nigerian cards
    setTimeout(() => {
      setCheckoutMode('otp_verify');
    }, 1200);
  };

  // 3. Confirm OTP and finalize transaction
  const handleConfirmOtp = async () => {
    setIsVerifying(true);
    const reference = txRef || `BHL_PSTK_${Date.now()}_${Math.floor(100000 + Math.random() * 900000)}`;
    
    try {
      const verifyRes = await paymentService.verifyPayment(reference, currentPlan.name);
      setIsVerifying(false);
      if (verifyRes.receipt) {
        setActiveReceipt(verifyRes.receipt);
        setCheckoutMode('receipt_view');
        onSubscriptionSuccess(currentPlan.name, verifyRes.receipt);
      }
    } catch (e) {
      setIsVerifying(false);
      setCheckoutMode('receipt_view');
    }
  };

  // 4. Confirm Bank Transfer or USSD payment
  const handleConfirmAlternativePayment = async () => {
    setIsVerifying(true);
    setCheckoutMode('processing');
    const reference = txRef || `BHL_PSTK_${Date.now()}_${Math.floor(100000 + Math.random() * 900000)}`;

    setTimeout(async () => {
      const verifyRes = await paymentService.verifyPayment(reference, currentPlan.name);
      setIsVerifying(false);
      if (verifyRes.receipt) {
        setActiveReceipt(verifyRes.receipt);
        setCheckoutMode('receipt_view');
        onSubscriptionSuccess(currentPlan.name, verifyRes.receipt);
      }
    }, 1600);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[#FDFCF7] w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl border-2 border-emerald-500 shadow-2xl overflow-hidden my-auto transition-all">
        
        {/* Header with Paystack & Brightly Branding */}
        <div className="bg-gradient-to-r from-[#008751] via-[#006e40] to-[#004d26] text-white p-5 sm:p-7 flex items-center justify-between relative border-b border-emerald-400/30 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-white/20 text-amber-300 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-white/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Paystack Verified Gateway</span>
              </span>
              <span className="text-[10px] font-bold text-emerald-100 bg-emerald-800/60 px-2 py-0.5 rounded-md">
                ₦ Naira (NGN)
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
              Brightly Home Lesson Subscription
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm font-medium">
              Empower <span className="font-black text-white">{pupilName}</span> with patient AI Home Lessons aligned to the Nigerian NERDC curriculum.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-all shrink-0 border border-white/20 ml-2"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto flex-1">
        {/* STEP 1: PLAN SELECTION */}
        {checkoutMode === 'select_plan' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <h3 className="text-xl font-black text-gray-900">Select Your Family Plan</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">
                Choose the best learning plan for your child. All plans include 45-min lessons with Teacher Funmi, Amaka & Tunde.
              </p>
            </div>

            {/* Plan Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const isSelected = selectedPlanId === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id as any)}
                    className={`relative p-5 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#008751] bg-white shadow-xl ring-2 ring-[#008751]/20'
                        : 'border-gray-200 bg-white/70 hover:border-emerald-300 hover:bg-white'
                    }`}
                  >
                    {plan.badge && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs border border-amber-300 whitespace-nowrap">
                        {plan.badge}
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black text-gray-900">{plan.name}</span>
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected
                              ? 'border-[#008751] bg-[#008751] text-white'
                              : 'border-gray-300 bg-transparent'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>

                      <div className="space-y-0.5">
                        <div className="text-2xl sm:text-3xl font-black text-[#008751]">
                          {formatNaira(plan.priceNgn)}
                        </div>
                        <div className="text-[11px] font-bold text-gray-500">{plan.periodText}</div>
                        {plan.savings && (
                          <div className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
                            {plan.savings}
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-gray-600 font-medium leading-relaxed">
                        {plan.description}
                      </p>

                      <div className="pt-3 border-t border-gray-100 space-y-2">
                        {plan.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#008751] shrink-0 mt-0.5" />
                            <span className="leading-tight">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`mt-5 w-full py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#008751] text-white shadow-md hover:bg-[#006e40]'
                          : 'bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-800'
                      }`}
                    >
                      <span>{isSelected ? 'Selected' : 'Choose Plan'}</span>
                      {isSelected && <ArrowRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Paystack Primary Action */}
            <div className="bg-emerald-50/80 p-5 rounded-3xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-300 flex items-center justify-center p-2 shadow-xs shrink-0">
                  <CreditCard className="w-6 h-6 text-[#008751]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-gray-900">Total Due Today:</span>
                    <span className="text-base font-black text-[#008751]">
                      {formatNaira(currentPlan.priceNgn)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 font-medium">
                    Secure 1-click Paystack checkout for <span className="font-bold text-gray-800">{parentEmail}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setCheckoutMode('paystack_direct')}
                  className="px-4 py-3 bg-white hover:bg-gray-50 text-gray-800 font-black text-xs rounded-2xl border border-gray-300 shadow-xs cursor-pointer transition-all flex-1 sm:flex-initial text-center"
                >
                  Other Channels
                </button>
                <button
                  onClick={handleLaunchPaystackPopup}
                  className="px-6 py-3 bg-[#008751] hover:bg-[#006038] text-white font-black text-xs sm:text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 flex-1 sm:flex-initial"
                >
                  <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span>Pay with Paystack</span>
                </button>
              </div>
            </div>

            {/* Trust & Security Footnote */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-bold text-gray-500 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#008751]" />
                <span>PCI-DSS Level 1 Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-[#008751]" />
                <span>256-Bit SSL Encryption</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#008751]" />
                <span>Central Bank of Nigeria Compliant</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: DIRECT PAYSTACK CHANNELS (Card, Bank Transfer, USSD) */}
        {checkoutMode === 'paystack_direct' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCheckoutMode('select_plan')}
                className="text-xs font-black text-emerald-800 hover:text-emerald-950 flex items-center gap-1 cursor-pointer"
              >
                ← Back to Plans
              </button>

              <div className="text-right">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Selected Plan:</span>
                <span className="text-xs font-black text-[#008751] ml-1.5">
                  {currentPlan.name} ({formatNaira(currentPlan.priceNgn)})
                </span>
              </div>
            </div>

            {/* Channels Tabs */}
            <div className="grid grid-cols-3 gap-2 bg-gray-100 p-1.5 rounded-2xl border border-gray-200 text-xs font-black">
              <button
                onClick={() => setSelectedChannel('card')}
                className={`py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedChannel === 'card'
                    ? 'bg-white text-[#008751] shadow-xs font-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Debit Card</span>
              </button>

              <button
                onClick={() => setSelectedChannel('bank_transfer')}
                className={`py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedChannel === 'bank_transfer'
                    ? 'bg-white text-[#008751] shadow-xs font-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Bank Transfer</span>
              </button>

              <button
                onClick={() => setSelectedChannel('ussd')}
                className={`py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedChannel === 'ussd'
                    ? 'bg-white text-[#008751] shadow-xs font-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <PhoneCall className="w-4 h-4" />
                <span>USSD (*737#)</span>
              </button>
            </div>

            {/* CHANNEL A: CARD PAYMENT */}
            {selectedChannel === 'card' && (
              <form onSubmit={handleDirectCardSubmit} className="space-y-4 max-w-md mx-auto">
                <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white p-5 rounded-2xl shadow-md space-y-4 border border-emerald-600">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-emerald-200 tracking-wider">PAYSTACK NIGERIA</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded">VERVE</span>
                      <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded">MASTERCARD</span>
                      <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded">VISA</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-emerald-200 uppercase tracking-wider font-bold">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="5399 0000 0000 0000"
                      className="w-full bg-white/10 border border-emerald-400/40 rounded-xl px-3 py-2 text-white font-mono text-sm font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-amber-300"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-emerald-200 uppercase tracking-wider font-bold">Expires (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="12/28"
                        className="w-full bg-white/10 border border-emerald-400/40 rounded-xl px-3 py-2 text-white font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-300"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-emerald-200 uppercase tracking-wider font-bold">CVV (3 Digits)</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="883"
                        className="w-full bg-white/10 border border-emerald-400/40 rounded-xl px-3 py-2 text-white font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-300"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#008751] hover:bg-[#006038] text-white font-black text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Pay {formatNaira(currentPlan.priceNgn)} Securely</span>
                </button>
              </form>
            )}

            {/* CHANNEL B: BANK TRANSFER */}
            {selectedChannel === 'bank_transfer' && (
              <div className="max-w-md mx-auto space-y-4">
                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-300 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-bold">Paystack Virtual Dedicated Account</span>
                    <span className="text-emerald-800 font-black bg-emerald-50 px-2 py-0.5 rounded">Expires in 29:45</span>
                  </div>

                  <div className="space-y-1 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="text-xs text-gray-500 font-medium">Bank Name:</div>
                    <div className="text-sm font-black text-gray-900">{virtualAccount?.bank || 'Wema Bank / Titan'}</div>

                    <div className="text-xs text-gray-500 font-medium pt-2">Account Number:</div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-black font-mono text-[#008751]">
                        {virtualAccount?.number || '9938120934'}
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(virtualAccount?.number || '9938120934');
                          setCopiedAccount(true);
                          setTimeout(() => setCopiedAccount(false), 2000);
                        }}
                        className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-black rounded-lg cursor-pointer flex items-center gap-1 transition-all"
                      >
                        {copiedAccount ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedAccount ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="text-xs text-gray-500 font-medium pt-2">Account Name:</div>
                    <div className="text-xs font-bold text-gray-800">{virtualAccount?.accountName || 'Brightly Home Lesson / Paystack'}</div>

                    <div className="text-xs text-gray-500 font-medium pt-2">Amount to Transfer:</div>
                    <div className="text-base font-black text-[#008751]">{formatNaira(currentPlan.priceNgn)}</div>
                  </div>

                  <p className="text-[11px] text-gray-500 text-center">
                    Transfer the exact amount to the account above via any Nigerian bank app or internet banking.
                  </p>
                </div>

                <button
                  onClick={handleConfirmAlternativePayment}
                  className="w-full py-3.5 bg-[#008751] hover:bg-[#006038] text-white font-black text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>I Have Sent the ₦{currentPlan.priceNgn.toLocaleString()}</span>
                </button>
              </div>
            )}

            {/* CHANNEL C: USSD CODE */}
            {selectedChannel === 'ussd' && (
              <div className="max-w-md mx-auto space-y-4">
                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-300 space-y-4 shadow-xs">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-gray-700">Select Your Bank for USSD Code</label>
                    <select
                      value={selectedUssdBank}
                      onChange={(e) => setSelectedUssdBank(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-300 text-xs font-bold bg-gray-50 text-gray-900"
                    >
                      <option value="gtbank">GTBank (*737#)</option>
                      <option value="zenith">Zenith Bank (*966#)</option>
                      <option value="access">Access Bank (*901#)</option>
                      <option value="firstbank">First Bank (*894#)</option>
                      <option value="uba">UBA (*919#)</option>
                      <option value="kuda">Kuda Microfinance Bank</option>
                    </select>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-center space-y-2">
                    <div className="text-xs font-bold text-amber-900">Dial this code on your registered phone:</div>
                    <div className="text-xl font-black font-mono text-amber-950 bg-white py-2 px-3 rounded-lg border border-amber-300">
                      {getNigerianUssdCode(selectedUssdBank, currentPlan.priceNgn)}
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(getNigerianUssdCode(selectedUssdBank, currentPlan.priceNgn));
                        setCopiedUssd(true);
                        setTimeout(() => setCopiedUssd(false), 2000);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-amber-200 hover:bg-amber-300 text-amber-950 text-xs font-black rounded-lg cursor-pointer transition-all"
                    >
                      {copiedUssd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUssd ? 'USSD Copied' : 'Copy USSD Code'}</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleConfirmAlternativePayment}
                  className="w-full py-3.5 bg-[#008751] hover:bg-[#006038] text-white font-black text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>I Have Completed the USSD Payment</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: 3D SECURE OTP VERIFICATION */}
        {checkoutMode === 'otp_verify' && (
          <div className="p-8 max-w-md mx-auto text-center space-y-5">
            <div className="w-14 h-14 bg-emerald-100 text-[#008751] rounded-2xl flex items-center justify-center mx-auto border border-emerald-300">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-gray-900">Paystack 3D Secure OTP</h3>
              <p className="text-xs text-gray-600">
                A verification code has been sent to your phone associated with this Nigerian bank card.
              </p>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full text-center tracking-[0.4em] font-mono text-2xl font-black p-3 rounded-2xl border-2 border-emerald-400 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <div className="text-[11px] text-gray-500">
                Demo OTP: <span className="font-mono font-bold text-gray-700">123456</span>
              </div>
            </div>

            <button
              onClick={handleConfirmOtp}
              disabled={isVerifying}
              className="w-full py-3.5 bg-[#008751] hover:bg-[#006038] text-white font-black text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isVerifying ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              <span>{isVerifying ? 'Verifying with Paystack...' : 'Authorize Payment'}</span>
            </button>
          </div>
        )}

        {/* STEP 4: PROCESSING SPINNER */}
        {checkoutMode === 'processing' && (
          <div className="p-16 text-center space-y-4">
            <div className="w-16 h-16 border-4 border-[#008751] border-t-transparent rounded-full animate-spin mx-auto" />
            <h3 className="text-xl font-black text-gray-900">Contacting Paystack Gateway...</h3>
            <p className="text-xs text-gray-600 max-w-sm mx-auto">
              Please wait while we establish a secure TLS handshake with Paystack servers in Nigeria.
            </p>
          </div>
        )}

        {/* STEP 5: VERIFIED RECEIPT & CONFIRMATION */}
        {checkoutMode === 'receipt_view' && activeReceipt && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-emerald-100 border-4 border-emerald-500 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h3 className="text-2xl font-black text-emerald-800">Payment Successful!</h3>
              <p className="text-xs text-gray-600">
                Your child's learning subscription is active. An official receipt has been generated.
              </p>
            </div>

            {/* Printable Receipt Card */}
            <div className="bg-white p-6 rounded-3xl border-2 border-emerald-300 shadow-sm space-y-4 max-w-xl mx-auto">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg overflow-hidden border border-emerald-400 bg-emerald-50 flex items-center justify-center">
                    <img src="/images/logo.png" alt="Logo" className="w-6 h-6 object-contain" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-[#008751]">BRIGHTLY HOME LESSON</div>
                    <div className="text-[9px] text-gray-500 font-bold">Official Payment Receipt</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] font-mono font-bold text-gray-500">{activeReceipt.receiptNumber}</div>
                  <div className="text-[9px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block">
                    PAYSTACK CONFIRMED
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Payer / Parent:</span>
                  <span className="font-bold text-gray-900">{activeReceipt.parentName}</span>
                  <span className="text-gray-500 block text-[10px]">{activeReceipt.parentEmail}</span>
                </div>
                <div>
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Learner / Pupil:</span>
                  <span className="font-bold text-gray-900">{activeReceipt.pupilName || pupilName}</span>
                  <span className="text-gray-500 block text-[10px]">{activeReceipt.pupilClass || pupilClass}</span>
                </div>
                <div>
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Subscription Plan:</span>
                  <span className="font-black text-[#008751]">{activeReceipt.planName}</span>
                </div>
                <div>
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Amount Paid:</span>
                  <span className="font-black text-base text-gray-900">{formatNaira(activeReceipt.amountNgn)}</span>
                </div>
                <div>
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Transaction Ref:</span>
                  <span className="font-mono text-[10px] text-gray-700 break-all">{activeReceipt.reference}</span>
                </div>
                <div>
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Valid Until:</span>
                  <span className="font-bold text-emerald-800 text-[11px]">
                    {new Date(activeReceipt.expiryDate).toLocaleDateString('en-NG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Receipt Actions */}
            <div className="flex items-center justify-center gap-3 max-w-xl mx-auto">
              <button
                onClick={handlePrintReceipt}
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-2xl border border-gray-300 cursor-pointer flex items-center gap-1.5 transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Download Receipt</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                }}
                className="px-6 py-2.5 bg-[#008751] hover:bg-[#006038] text-white font-black text-xs rounded-2xl shadow-md cursor-pointer flex items-center gap-1.5 transition-all"
              >
                <span>Start Learning Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
        </div>

      </div>
    </div>
  );
};
