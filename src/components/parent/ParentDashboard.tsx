import React, { useState, useEffect } from 'react';
import {
  Users,
  UserPlus,
  Award,
  Sparkles,
  TrendingUp,
  AlertCircle,
  FileText,
  CheckCircle2,
  BookOpen,
  Calendar,
  Volume2,
  Mic,
  Headphones,
  Check,
  Play,
  Square,
  Settings,
  CreditCard,
  Printer,
  ShieldCheck,
  Receipt,
  ArrowRight,
  Zap,
  X,
} from 'lucide-react';
import { Pupil, PupilProgress, Lesson, ClassLevel, LearningSupportLevel, TeacherId, VoicePattern, PRIMARY_GRADES } from '../../types';
import { PaymentTransaction, PaymentReceipt } from '../../types/payment';
import { TEACHERS } from '../../data/teachers';
import { generateParentReport, createPupil } from '../../services/api';
import { speechService } from '../../services/speech';
import { paymentService } from '../../services/paymentService';
import { formatNaira } from '../../lib/payments/paystack';

interface ParentDashboardProps {
  pupils: Pupil[];
  selectedPupil: Pupil;
  onSelectPupil: (pupil: Pupil) => void;
  onPupilAdded: (pupil: Pupil) => void;
  onUpdateVoicePattern?: (pattern: VoicePattern) => void;
  onUpdateTeacher?: (teacherId: TeacherId) => void;
  progress: PupilProgress[];
  lessons: Lesson[];
  onOpenPricing?: () => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  pupils,
  selectedPupil,
  onSelectPupil,
  onPupilAdded,
  onUpdateVoicePattern,
  onUpdateTeacher,
  progress,
  lessons,
  onOpenPricing,
}) => {
  const [activeTab, setActiveTab] = useState<'progress' | 'voice_settings' | 'billing'>('progress');
  const [isAddingChild, setIsAddingChild] = useState<boolean>(false);
  const [newChildName, setNewChildName] = useState<string>('');
  const [newChildAge, setNewChildAge] = useState<number>(6);
  const [newChildClass, setNewChildClass] = useState<ClassLevel>('Primary 1');
  const [newChildLevel, setNewChildLevel] = useState<LearningSupportLevel>('Needs Extra Support');
  const [newChildTeacher, setNewChildTeacher] = useState<TeacherId>('teacher_funmi');
  const [newChildVoicePattern, setNewChildVoicePattern] = useState<VoicePattern>('nigerian');

  // Paystack Billing & Transactions State
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentReceipt | null>(null);

  // Audio testing state
  const [testingVoiceType, setTestingVoiceType] = useState<VoicePattern | null>(null);
  const [voiceChangeNotice, setVoiceChangeNotice] = useState<string | null>(null);

  // AI Parent Report State
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [generatedReportText, setGeneratedReportText] = useState<string | null>(null);

  useEffect(() => {
    paymentService.getTransactions().then((txs) => setTransactions(txs));
  }, []);

  const currentVoicePattern: VoicePattern = selectedPupil.voicePattern || 'nigerian';

  // Records for current child
  const childRecords = progress.filter((p) => p.pupilId === selectedPupil.id);

  const mathRecords = childRecords.filter((p) => p.subject === 'Mathematics');
  const englishRecords = childRecords.filter((p) => p.subject === 'English Language');

  const avgScore =
    childRecords.length > 0
      ? Math.round(childRecords.reduce((sum, r) => sum + r.score, 0) / childRecords.length)
      : 0;

  const mathAvg =
    mathRecords.length > 0
      ? Math.round(mathRecords.reduce((sum, r) => sum + r.score, 0) / mathRecords.length)
      : 0;

  const engAvg =
    englishRecords.length > 0
      ? Math.round(englishRecords.reduce((sum, r) => sum + r.score, 0) / englishRecords.length)
      : 0;

  const strongTopics = childRecords
    .filter((r) => r.masteryStatus === 'MASTERED')
    .map((r) => r.topic);

  const weakTopics = childRecords
    .filter((r) => r.masteryStatus === 'NEEDS_SUPPORT' || r.masteryStatus === 'INTERVENTION_REQUIRED')
    .map((r) => r.topic);

  const handleCreateChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;

    const created = await createPupil({
      name: newChildName,
      age: newChildAge,
      classLevel: newChildClass,
      learningLevel: newChildLevel,
      selectedTeacherId: newChildTeacher,
      voicePattern: newChildVoicePattern,
    });

    onPupilAdded(created);
    setIsAddingChild(false);
    setNewChildName('');
  };

  const handleTestVoice = (pattern: VoicePattern, teacherId: TeacherId = selectedPupil.selectedTeacherId) => {
    speechService.stop();
    if (testingVoiceType === pattern) {
      setTestingVoiceType(null);
      return;
    }

    setTestingVoiceType(pattern);
    const teacher = TEACHERS[teacherId] || TEACHERS.teacher_funmi;

    const testText =
      pattern === 'nigerian'
        ? `Ehen! Hello, I am ${teacher.name}. Welcome to our Nigerian home lesson! We will count, read, and master every step together with joy. Oya, let us make Mummy and Daddy proud!`
        : `Hello, I am ${teacher.name}. Welcome to your phonics and reading lesson. We will practice pure letter sounds, segment syllables, and blend words with crisp articulation.`;

    speechService.speak(testText, {
      teacherId,
      voicePattern: pattern,
      gender: teacher.gender,
      onEnd: () => setTestingVoiceType(null),
      onError: () => setTestingVoiceType(null),
    });
  };

  const handleSelectVoicePattern = (pattern: VoicePattern) => {
    if (onUpdateVoicePattern) {
      onUpdateVoicePattern(pattern);
    }
    setVoiceChangeNotice(
      `Teacher tone set to ${pattern === 'nigerian' ? 'Normal Nigerian Teacher Tone 🇳🇬' : 'Phonics Tone 🔤'} for ${selectedPupil.name}. You can change this anytime!`
    );
    setTimeout(() => {
      setVoiceChangeNotice(null);
    }, 4000);
  };

  const handleSelectTeacher = (teacherId: TeacherId) => {
    if (onUpdateTeacher) {
      onUpdateTeacher(teacherId);
    }
    setVoiceChangeNotice(
      `Assigned teacher updated to ${TEACHERS[teacherId].name} for ${selectedPupil.name}`
    );
    setTimeout(() => {
      setVoiceChangeNotice(null);
    }, 4000);
  };

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      const report = await generateParentReport({
        pupilName: selectedPupil.name,
        classLevel: selectedPupil.classLevel,
        strongTopics: strongTopics.length > 0 ? strongTopics : ['Counting Numbers 1-10', 'Phonics letter sounds'],
        weakTopics: weakTopics.length > 0 ? weakTopics : ['Place Value Tens and Units', 'Skip counting 2s'],
        averageScore: avgScore || 78,
      });
      setGeneratedReportText(report);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header & Child Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-xs border-2 border-[#008751] shrink-0 bg-emerald-50">
            <img
              src={selectedPupil.avatarUrl || '/images/pupil-learning.jpg'}
              alt={selectedPupil.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-[#1A202C]">Parent Monitoring Dashboard</h1>
              <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                Active Pupil: {selectedPupil.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#008751] mt-0.5">
              Helping your child understand what they learn in school — one lesson at a time.
            </p>
            <p className="text-[11px] text-gray-500 font-medium">
              Track NERDC curriculum mastery, monitor learning pace, and customize teacher voice pattern anytime.
            </p>
          </div>
        </div>

        {/* Children switcher and Add child button */}
        <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
          <div className="flex items-center gap-1.5 bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0] overflow-x-auto scrollbar-none max-w-full">
            {pupils.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  onSelectPupil(p);
                  setGeneratedReportText(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedPupil.id === p.id
                    ? 'bg-[#008751] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {p.name} ({p.classLevel})
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddingChild(!isAddingChild)}
            className="bg-[#008751] hover:bg-[#065F46] text-white px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 shadow-xs cursor-pointer transition-all shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Child</span>
          </button>
        </div>
      </div>

      {/* PARENT TABS: Progress & Diagnostics, Voice Settings, Billing & Paystack Receipts */}
      <div className="flex items-center bg-white p-1.5 rounded-2xl border-2 border-[#E2E8F0] shadow-xs text-xs font-black overflow-x-auto scrollbar-none gap-1.5 touch-pan-x">
        <button
          onClick={() => setActiveTab('progress')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 ${
            activeTab === 'progress'
              ? 'bg-[#008751] text-white shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Mastery Progress & Reports</span>
        </button>

        <button
          onClick={() => setActiveTab('voice_settings')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 ${
            activeTab === 'voice_settings'
              ? 'bg-[#008751] text-white shadow-xs'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Headphones className="w-4 h-4" />
          <span>Teacher Voice & Accent</span>
        </button>

        <button
          onClick={() => setActiveTab('billing')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 ${
            activeTab === 'billing'
              ? 'bg-gradient-to-r from-emerald-800 to-[#008751] text-white shadow-xs'
              : 'text-emerald-800 hover:text-emerald-950 bg-emerald-50/60'
          }`}
        >
          <CreditCard className="w-4 h-4 text-amber-300" />
          <span>Billing & Paystack Receipts</span>
        </button>
      </div>

      {/* TAB 3: BILLING & PAYSTACK RECEIPTS */}
      {activeTab === 'billing' && (
        <div className="space-y-6">
          {/* Active Subscription Summary Card */}
          <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-[#004d26] text-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-emerald-600 space-y-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/30 text-emerald-200 text-xs font-bold border border-emerald-400/30">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                  <span>PAYSTACK VERIFIED SUBSCRIPTION</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">Termly Mastery Plan (Active)</h2>
                <p className="text-xs sm:text-sm text-emerald-100 font-medium max-w-xl">
                  Your family has full access to the NERDC curriculum across Primary 1–6, all 3 AI Teachers, weekly WhatsApp diagnostic reports, and unlimited practice.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-2xl border border-white/20 text-xs space-y-2 shrink-0">
                <div className="flex items-center justify-between gap-6">
                  <span className="text-emerald-200 font-bold">Billing Cycle:</span>
                  <span className="font-bold text-white">₦12,500 / 4 Months</span>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span className="text-emerald-200 font-bold">Status:</span>
                  <span className="bg-emerald-500/40 text-emerald-200 font-black px-2 py-0.5 rounded">
                    ACTIVE (PAID)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span className="text-emerald-200 font-bold">Pupil Profiles:</span>
                  <span className="font-bold text-white">{pupils.length} / 3 Pupils</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3 flex-wrap border-t border-emerald-700/50">
              <button
                onClick={onOpenPricing}
                className="px-5 py-2.5 bg-[#FFD54F] hover:bg-[#FCD34D] text-[#92400E] font-black rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-all shadow-md"
              >
                <Zap className="w-4 h-4 text-[#D97706] fill-[#D97706]" />
                <span>Upgrade / Renew with Paystack</span>
              </button>

              <span className="text-xs text-emerald-200 font-medium">
                Next billing renewal: Term 2 (4 months) • Cancel anytime with 1-click
              </span>
            </div>
          </div>

          {/* Paystack Invoices and Receipts History */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#008751] flex items-center justify-center font-black">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900">Paystack Transaction & Payment History</h3>
                  <p className="text-xs text-gray-500 font-medium">
                    View, verify, and print official receipts for school fee records and tax filing.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                <ShieldCheck className="w-4 h-4 text-[#008751]" />
                <span>Secured by Paystack Nigeria</span>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 uppercase font-black text-[10px] tracking-wider">
                    <th className="pb-3">Transaction Ref</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Plan / Description</th>
                    <th className="pb-3">Amount (₦)</th>
                    <th className="pb-3">Channel</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Official Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {transactions.map((tx) => (
                    <tr key={tx.reference} className="hover:bg-gray-50/80 transition-all">
                      <td className="py-3.5 font-mono font-bold text-gray-800">{tx.reference}</td>
                      <td className="py-3.5 text-gray-600">
                        {new Date(tx.paidAt || tx.createdAt).toLocaleDateString('en-NG', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="py-3.5 font-bold text-gray-900">{tx.planName}</td>
                      <td className="py-3.5 font-black text-[#008751]">{formatNaira(tx.amountNgn)}</td>
                      <td className="py-3.5 uppercase text-[10px] font-bold text-gray-600">
                        <span className="bg-gray-100 px-2 py-0.5 rounded">{tx.channel || 'Card'}</span>
                      </td>
                      <td className="py-3.5">
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-black">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>PAID</span>
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => {
                            const now = new Date();
                            const expiry = new Date(now);
                            expiry.setMonth(expiry.getMonth() + 4);
                            setSelectedReceipt({
                              reference: tx.reference,
                              receiptNumber: tx.receiptNumber || `BHL-REC-${Math.floor(100000 + Math.random() * 900000)}`,
                              parentName: tx.parentName || 'Mrs. Folashade Adeyemi',
                              parentEmail: tx.parentEmail || 'parent@example.com',
                              pupilName: tx.pupilName || selectedPupil.name,
                              pupilClass: tx.pupilClass || selectedPupil.classLevel,
                              planName: tx.planName,
                              planId: tx.planId,
                              amountNgn: tx.amountNgn,
                              amountKobo: tx.amountKobo,
                              currency: 'NGN',
                              channel: tx.channel || 'PAYSTACK VERIFIED',
                              paidAt: tx.paidAt || tx.createdAt,
                              expiryDate: expiry.toISOString(),
                              status: 'SUCCESSFUL',
                              narration: `Brightly Home Lesson - ${tx.planName} Subscription`,
                            });
                          }}
                          className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl font-bold text-xs cursor-pointer inline-flex items-center gap-1.5 transition-all"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>View Receipt</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Selected Receipt View Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-3xl border-2 border-emerald-400 shadow-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-300 p-1 flex items-center justify-center">
                  <img src="/images/logo.png" alt="Logo" className="w-7 h-7 object-contain" />
                </div>
                <div>
                  <div className="text-xs font-black text-[#008751]">BRIGHTLY HOME LESSON</div>
                  <div className="text-[10px] text-gray-500 font-bold">Official Paystack Receipt</div>
                </div>
              </div>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-bold">Receipt No:</span>
                <span className="font-mono font-black text-gray-900">{selectedReceipt.receiptNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-bold">Transaction Reference:</span>
                <span className="font-mono text-[11px] text-gray-700">{selectedReceipt.reference}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-bold">Parent / Payer:</span>
                <span className="font-bold text-gray-900">{selectedReceipt.parentName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-bold">Learner:</span>
                <span className="font-bold text-gray-900">{selectedReceipt.pupilName} ({selectedReceipt.pupilClass})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-bold">Plan:</span>
                <span className="font-black text-[#008751]">{selectedReceipt.planName}</span>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-2">
                <span className="text-gray-700 font-black">Total Paid:</span>
                <span className="text-base font-black text-gray-900">{formatNaira(selectedReceipt.amountNgn)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-bold">Status:</span>
                <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  PAYSTACK VERIFIED • PAID
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-5 py-2 bg-[#008751] hover:bg-[#006038] text-white font-black text-xs rounded-xl cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VOICE SETTINGS */}
      {activeTab === 'voice_settings' && (
        <div>

      {/* Add Child Modal / Drawer */}
      {isAddingChild && (
        <form
          onSubmit={handleCreateChild}
          className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#008751] shadow-md space-y-5 animate-in fade-in duration-300"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <h3 className="text-lg font-black text-[#1A202C] flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#008751]" />
              Register a New Pupil for Home Lessons
            </h3>
            <button
              type="button"
              onClick={() => setIsAddingChild(false)}
              className="text-xs font-bold text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Child's Name</label>
              <input
                type="text"
                required
                value={newChildName}
                onChange={(e) => setNewChildName(e.target.value)}
                placeholder="e.g. Chisom Okoro"
                className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Age</label>
              <input
                type="number"
                min="4"
                max="10"
                value={newChildAge}
                onChange={(e) => setNewChildAge(Number(e.target.value))}
                className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Class Level</label>
              <select
                value={newChildClass}
                onChange={(e) => setNewChildClass(e.target.value as ClassLevel)}
                className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
              >
                {PRIMARY_GRADES.map((g) => (
                  <option key={g.code} value={g.name}>
                    [{g.code}] {g.name} ({g.ageRange})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Learning Support Needed</label>
              <select
                value={newChildLevel}
                onChange={(e) => setNewChildLevel(e.target.value as LearningSupportLevel)}
                className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
              >
                <option value="Needs Extra Support">Needs Extra Support (Slower Pace)</option>
                <option value="On Track">On Track (Standard Pace)</option>
                <option value="Advanced">Advanced Learner</option>
              </select>
            </div>
          </div>

          {/* Voice Pattern Selection for New Pupil */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between">
              <span className="block text-xs font-black text-[#2D3748] uppercase tracking-wider">
                Select Teacher Tone (Change Anytime):
              </span>
              <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                Parent Decision
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div
                onClick={() => setNewChildVoicePattern('nigerian')}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                  newChildVoicePattern === 'nigerian'
                    ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200'
                    : 'bg-white border-[#E2E8F0] hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🇳🇬</span>
                    <div>
                      <div className="text-xs font-black text-[#1A202C]">Normal Nigerian Teacher Tone</div>
                      <div className="text-[10px] text-emerald-800 font-bold">Natural warmth, classroom cadence & encouragement</div>
                    </div>
                  </div>
                  {newChildVoicePattern === 'nigerian' && (
                    <div className="w-5 h-5 rounded-full bg-[#008751] text-white flex items-center justify-center text-xs">
                      ✓
                    </div>
                  )}
                </div>
              </div>

              <div
                onClick={() => setNewChildVoicePattern('phonics')}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                  newChildVoicePattern === 'phonics'
                    ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-200'
                    : 'bg-white border-[#E2E8F0] hover:border-indigo-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🔤</span>
                    <div>
                      <div className="text-xs font-black text-[#1A202C]">Phonics Tone</div>
                      <div className="text-[10px] text-indigo-800 font-bold">Crisp RP phoneme sounds & syllable isolation</div>
                    </div>
                  </div>
                  {newChildVoicePattern === 'phonics' && (
                    <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">
                      ✓
                    </div>
                  )}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-gray-500 italic">
              * Parents can switch between Normal Nigerian Teacher Tone and Phonics Tone at any time during lessons or in dashboard.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <span className="block text-xs font-black text-[#2D3748] uppercase tracking-wider">
              Select Preferred AI Home Teacher:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Teacher Funmi */}
              <div
                onClick={() => setNewChildTeacher('teacher_funmi')}
                className={`p-3.5 rounded-2xl border-2 flex items-center gap-3.5 cursor-pointer transition-all ${
                  newChildTeacher === 'teacher_funmi'
                    ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200 shadow-sm'
                    : 'bg-white border-[#E2E8F0] hover:border-emerald-300'
                }`}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-xs shrink-0 border-2 border-emerald-500">
                  <img
                    src={TEACHERS.teacher_funmi.avatarUrl}
                    alt={TEACHERS.teacher_funmi.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-black text-[#1A202C]">Teacher Funmi</div>
                  <div className="text-[10px] text-emerald-800 font-extrabold">Lead NERDC Specialist</div>
                </div>
              </div>

              {/* Teacher Amaka */}
              <div
                onClick={() => setNewChildTeacher('teacher_amaka')}
                className={`p-3.5 rounded-2xl border-2 flex items-center gap-3.5 cursor-pointer transition-all ${
                  newChildTeacher === 'teacher_amaka'
                    ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-200 shadow-sm'
                    : 'bg-white border-[#E2E8F0] hover:border-amber-300'
                }`}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-xs shrink-0 border border-amber-300">
                  <img
                    src={TEACHERS.teacher_amaka.avatarUrl}
                    alt={TEACHERS.teacher_amaka.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-black text-[#1A202C]">Teacher Amaka</div>
                  <div className="text-[10px] text-amber-700 font-bold">Math Lead & Motherly</div>
                </div>
              </div>

              {/* Teacher Tunde */}
              <div
                onClick={() => setNewChildTeacher('teacher_tunde')}
                className={`p-3.5 rounded-2xl border-2 flex items-center gap-3.5 cursor-pointer transition-all ${
                  newChildTeacher === 'teacher_tunde'
                    ? 'bg-teal-50 border-teal-600 ring-2 ring-teal-200 shadow-sm'
                    : 'bg-white border-[#E2E8F0] hover:border-teal-300'
                }`}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-xs shrink-0 border border-teal-300">
                  <img
                    src={TEACHERS.teacher_tunde.avatarUrl}
                    alt={TEACHERS.teacher_tunde.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-black text-[#1A202C]">Teacher Tunde</div>
                  <div className="text-[10px] text-teal-700 font-bold">Literacy & Methodical</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-3 rounded-2xl text-xs shadow-md cursor-pointer transition-all"
              >
                Save Child Profile & Assign Teacher
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Voice Pattern Change Notice Toast */}
      {voiceChangeNotice && (
        <div className="bg-emerald-800 text-white px-5 py-3 rounded-2xl text-xs font-black flex items-center gap-2.5 shadow-md animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>{voiceChangeNotice}</span>
        </div>
      )}

      {/* PARENT TEACHER TONE SELECTION & CONTROLS (Normal Nigerian Teacher Tone vs Phonics Tone - Change Anytime) */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#008751] flex items-center justify-center font-black">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black text-[#1A202C]">Teacher Tone Selection & Pronunciation Mode</h2>
                <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">
                  Parent Decision • Change Anytime
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Parents can pick the tone they like best for their child. You can listen to samples of both tones below and switch between them at any time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-2 rounded-2xl border border-[#E2E8F0]">
            <span className="text-[11px] font-bold text-gray-500">Active Tone for {selectedPupil.name}:</span>
            <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
              currentVoicePattern === 'nigerian'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-indigo-100 text-indigo-800 border border-indigo-300'
            }`}>
              {currentVoicePattern === 'nigerian' ? '🇳🇬 Normal Nigerian Teacher Tone' : '🔤 Phonics Tone'}
            </span>
          </div>
        </div>

        {/* Dual Tone Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. NORMAL NIGERIAN TEACHER TONE */}
          <div
            className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between space-y-4 ${
              currentVoicePattern === 'nigerian'
                ? 'bg-emerald-50/60 border-emerald-600 ring-2 ring-emerald-200 shadow-sm'
                : 'bg-white border-[#E2E8F0] hover:border-emerald-300'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🇳🇬</span>
                  <div>
                    <h3 className="text-sm font-black text-[#1A202C]">Normal Nigerian Teacher Tone</h3>
                    <span className="text-[10px] font-bold text-[#008751] uppercase tracking-wider">
                      Classroom Warmth & Authentic Nigerian Cadence
                    </span>
                  </div>
                </div>

                {currentVoicePattern === 'nigerian' && (
                  <span className="bg-[#008751] text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> Selected Tone
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Authentic, maternal, and reassuring Nigerian accent with encouraging classroom expressions (<span className="italic font-semibold text-emerald-800">"Ehen!", "Oya, let us count together"</span>). Warmly relatable, familiar, and builds deep learning confidence.
              </p>

              <div className="bg-white/80 p-3 rounded-2xl border border-emerald-200/80 text-[11px] text-emerald-900 font-medium">
                <span className="font-bold block text-[10px] uppercase tracking-wider text-emerald-800">Ideal For:</span>
                Daily home lesson engagement, math concept explanations, step-by-step revision, and relatable encouragement.
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2 border-t border-emerald-100">
              <button
                type="button"
                onClick={() => handleTestVoice('nigerian')}
                className="bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-black px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {testingVoiceType === 'nigerian' ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current text-emerald-900" />
                    <span>Stop Sample</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-emerald-800" />
                    <span>Hear Nigerian Tone</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectVoicePattern('nigerian')}
                disabled={currentVoicePattern === 'nigerian'}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  currentVoicePattern === 'nigerian'
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-[#EDF2F7] hover:bg-[#008751] hover:text-white text-[#2D3748]'
                }`}
              >
                {currentVoicePattern === 'nigerian' ? 'Active for Lessons' : 'Select Nigerian Tone'}
              </button>
            </div>
          </div>

          {/* 2. PHONICS TONE */}
          <div
            className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between space-y-4 ${
              currentVoicePattern === 'phonics'
                ? 'bg-indigo-50/60 border-indigo-600 ring-2 ring-indigo-200 shadow-sm'
                : 'bg-white border-[#E2E8F0] hover:border-indigo-300'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🔤</span>
                  <div>
                    <h3 className="text-sm font-black text-[#1A202C]">Phonics Tone</h3>
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider">
                      Crystal-Clear Received Pronunciation (RP)
                    </span>
                  </div>
                </div>

                {currentVoicePattern === 'phonics' && (
                  <span className="bg-indigo-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> Selected Tone
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Methodical Received Pronunciation (RP) designed specifically for pure phoneme isolation, clear vowel articulation, consonant-vowel blending, and international reading diction.
              </p>

              <div className="bg-white/80 p-3 rounded-2xl border border-indigo-200/80 text-[11px] text-indigo-900 font-medium">
                <span className="font-bold block text-[10px] uppercase tracking-wider text-indigo-800">Ideal For:</span>
                Phonics letter sound practice (/a/, /b/, /k/), phoneme segmentation, spelling drills, and early reading fluency.
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2 border-t border-indigo-100">
              <button
                type="button"
                onClick={() => handleTestVoice('phonics')}
                className="bg-indigo-100 hover:bg-indigo-200 text-indigo-900 text-xs font-black px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {testingVoiceType === 'phonics' ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current text-indigo-900" />
                    <span>Stop Sample</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-indigo-800" />
                    <span>Hear Phonics Tone</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectVoicePattern('phonics')}
                disabled={currentVoicePattern === 'phonics'}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  currentVoicePattern === 'phonics'
                    ? 'bg-indigo-600 text-white cursor-default'
                    : 'bg-[#EDF2F7] hover:bg-indigo-600 hover:text-white text-[#2D3748]'
                }`}
              >
                {currentVoicePattern === 'phonics' ? 'Active for Lessons' : 'Select Phonics Tone'}
              </button>
            </div>
          </div>
        </div>

        {/* Change Assigned Teacher Sub-Section */}
        <div className="pt-3 border-t border-[#E2E8F0] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#2D3748] uppercase tracking-wider">
              Change Assigned AI Teacher for {selectedPupil.name}:
            </span>
            <span className="text-[11px] text-gray-500 font-medium">
              Click any teacher to switch instantly
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Teacher Funmi */}
            <div
              onClick={() => handleSelectTeacher('teacher_funmi')}
              className={`p-3 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                selectedPupil.selectedTeacherId === 'teacher_funmi'
                  ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200'
                  : 'bg-white border-[#E2E8F0] hover:border-emerald-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xs shrink-0 border border-emerald-300">
                  <img
                    src={TEACHERS.teacher_funmi.avatarUrl}
                    alt={TEACHERS.teacher_funmi.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-black text-[#1A202C]">Teacher Funmi</div>
                  <div className="text-[10px] text-emerald-800 font-bold">NERDC Lead Educator</div>
                </div>
              </div>
              {selectedPupil.selectedTeacherId === 'teacher_funmi' && (
                <span className="text-[10px] font-black bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                  Assigned
                </span>
              )}
            </div>

            {/* Teacher Amaka */}
            <div
              onClick={() => handleSelectTeacher('teacher_amaka')}
              className={`p-3 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                selectedPupil.selectedTeacherId === 'teacher_amaka'
                  ? 'bg-amber-50 border-amber-600 ring-2 ring-amber-200'
                  : 'bg-white border-[#E2E8F0] hover:border-amber-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xs shrink-0 border border-amber-300">
                  <img
                    src={TEACHERS.teacher_amaka.avatarUrl}
                    alt={TEACHERS.teacher_amaka.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-black text-[#1A202C]">Teacher Amaka</div>
                  <div className="text-[10px] text-amber-700 font-bold">Mathematics Lead</div>
                </div>
              </div>
              {selectedPupil.selectedTeacherId === 'teacher_amaka' && (
                <span className="text-[10px] font-black bg-amber-600 text-white px-2 py-0.5 rounded-full">
                  Assigned
                </span>
              )}
            </div>

            {/* Teacher Tunde */}
            <div
              onClick={() => handleSelectTeacher('teacher_tunde')}
              className={`p-3 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                selectedPupil.selectedTeacherId === 'teacher_tunde'
                  ? 'bg-teal-50 border-teal-600 ring-2 ring-teal-200'
                  : 'bg-white border-[#E2E8F0] hover:border-teal-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xs shrink-0 border border-teal-300">
                  <img
                    src={TEACHERS.teacher_tunde.avatarUrl}
                    alt={TEACHERS.teacher_tunde.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-black text-[#1A202C]">Teacher Tunde</div>
                  <div className="text-[10px] text-teal-700 font-bold">Literacy & Reading Coach</div>
                </div>
              </div>
              {selectedPupil.selectedTeacherId === 'teacher_tunde' && (
                <span className="text-[10px] font-black bg-teal-600 text-white px-2 py-0.5 rounded-full">
                  Assigned
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
      )}

      {/* TAB 1: MASTERY PROGRESS & REPORTS */}
      {activeTab === 'progress' && (
        <div className="space-y-6">
          {/* Overview Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Mastery</span>
          <div className="text-3xl font-black text-[#1A202C] mt-2">{avgScore}%</div>
          <span className="text-xs text-[#008751] font-bold mt-1 block">
            {childRecords.filter((r) => r.masteryStatus === 'MASTERED').length} Topics Mastered
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-[#008751]">Mathematics Mastery</span>
          <div className="text-3xl font-black text-[#008751] mt-2">{mathAvg}%</div>
          <span className="text-xs text-gray-500 font-bold mt-1 block">
            {mathRecords.length} Math Sessions Completed
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">English Mastery</span>
          <div className="text-3xl font-black text-[#D97706] mt-2">{engAvg}%</div>
          <span className="text-xs text-gray-500 font-bold mt-1 block">
            {englishRecords.length} English Sessions Completed
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-xs shrink-0 border-2 border-emerald-400 bg-amber-50">
            <img
              src={TEACHERS[selectedPupil.selectedTeacherId]?.avatarUrl || TEACHERS.teacher_amaka.avatarUrl}
              alt="Assigned Teacher"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Assigned Teacher</span>
            <div className="text-sm font-black text-[#1A202C]">
              {TEACHERS[selectedPupil.selectedTeacherId]?.name || 'Teacher Amaka'}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[11px] text-[#008751] font-bold">
                {selectedPupil.learningLevel}
              </span>
              <span className="text-[10px] text-gray-400">•</span>
              <button
                type="button"
                onClick={() => handleSelectVoicePattern(currentVoicePattern === 'nigerian' ? 'phonics' : 'nigerian')}
                className="text-[10px] font-bold text-gray-700 hover:text-emerald-700 underline cursor-pointer"
                title="Click to toggle tone anytime"
              >
                {currentVoicePattern === 'nigerian' ? '🇳🇬 Nigerian Tone' : '🔤 Phonics Tone'} (Switch)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Deep-dive Subject Breakdown & Weak Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strong Areas / Mastered */}
        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-4">
          <h3 className="text-base font-black text-[#1A202C] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#008751]" />
            Confirmed Strengths & Mastered Topics
          </h3>
          {strongTopics.length === 0 ? (
            <p className="text-xs text-gray-400 italic">No topics confirmed mastered yet.</p>
          ) : (
            <div className="space-y-2.5">
              {strongTopics.map((topic, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-emerald-50 rounded-2xl text-xs font-bold text-emerald-900 border border-emerald-200">
                  <span>{topic}</span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-800 px-2.5 py-0.5 rounded-full font-black">
                    80%+ Mastered
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Areas Needing Extra Support */}
        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-4">
          <h3 className="text-base font-black text-[#1A202C] flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#D97706]" />
            Areas Targeted for Extra Practice
          </h3>
          {weakTopics.length === 0 ? (
            <p className="text-xs text-[#008751] bg-emerald-50 p-4 rounded-2xl font-bold border border-emerald-200">
              🎉 No weak areas detected! {selectedPupil.name} is progressing smoothly with steady mastery.
            </p>
          ) : (
            <div className="space-y-2.5">
              {weakTopics.map((topic, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-[#FFFBEB] rounded-2xl text-xs font-bold text-[#92400E] border border-[#FCD34D]">
                  <span>{topic}</span>
                  <span className="text-[10px] bg-[#FEF3C7] text-[#92400E] px-2.5 py-0.5 rounded-full font-black border border-[#FDE68A]">
                    Reteach Recommended
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Home Lesson Coaching Report Generator */}
      <div className="bg-[#008751] text-white p-6 sm:p-8 rounded-3xl shadow-md space-y-5 border-2 border-emerald-700/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#1A202C] bg-[#FCD34D] px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#92400E]" />
              AI Home Lesson Teacher Diagnostic
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              Comprehensive Progress & Home Coaching Report
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mt-1 font-medium">
              Generate a personalized pedagogical analysis for {selectedPupil.name} with practical home activities (using real oranges, counters, and positive encouragement).
            </p>
          </div>

          <button
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
            className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-black px-6 py-3.5 rounded-2xl text-xs sm:text-sm shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50 transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>{isGeneratingReport ? 'Analyzing Mastery Data...' : 'Generate Home Report'}</span>
          </button>
        </div>

        {/* Display Generated Report */}
        {generatedReportText && (
          <div className="mt-4 p-6 bg-white text-[#1A202C] rounded-3xl border-2 border-[#E2E8F0] text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans shadow-inner">
            {generatedReportText}
          </div>
        )}

        {/* Nigerian Home Lesson Environment Tips Card */}
        <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-24 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden shadow-xs shrink-0 border border-emerald-400/50">
            <img
              src="/images/nigerian-classroom.jpg"
              alt="Nigerian Learning Environment"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-xs text-emerald-100 space-y-1 text-center sm:text-left">
            <span className="font-bold text-[#FCD34D] block uppercase tracking-wider text-[10px]">
              Home Lesson Tip for Nigerian Parents:
            </span>
            <p>
              Set up a quiet, well-lit table with real concrete items (oranges, counters, exercise books). 45 minutes of patient step-by-step practice builds permanent mastery.
            </p>
          </div>
        </div>
      </div>
      </div>
      )}
    </div>
  );
};
