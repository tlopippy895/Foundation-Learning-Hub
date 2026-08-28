import React, { useState } from 'react';
import {
  Users,
  Lock,
  Mail,
  Phone,
  User,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  Heart,
  ChevronLeft,
} from 'lucide-react';
import { ClassLevel, TeacherId, Pupil, ParentProfile } from '../../types';
import { TEACHERS } from '../../data/teachers';
import { PRIMARY_CLASS_LEVELS } from '../../data/curriculumCatalog';

interface ParentAuthProps {
  onSuccess: (parent: ParentProfile, newPupil?: Pupil) => void;
  onBackToLanding: () => void;
  initialMode?: 'login' | 'register';
}

export const ParentAuth: React.FC<ParentAuthProps> = ({
  onSuccess,
  onBackToLanding,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [stateOfResidence, setStateOfResidence] = useState('Lagos');

  // Registration Extra Pupil Setup
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState(6);
  const [childClass, setChildClass] = useState<ClassLevel>('Primary 1');
  const [childTeacher, setChildTeacher] = useState<TeacherId>('teacher_funmi');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsLoading(false);
      const parentProfile: ParentProfile = {
        id: 'parent_adeleke',
        email: email || 'mrs.adeleke@example.com',
        fullName: fullName || 'Mrs. Ngozi Adeleke',
        phoneNumber: phoneNumber || '+234 803 123 4567',
        stateOfResidence,
        childrenCount: 2,
        childrenIds: ['pupil_1', 'pupil_2'],
        preferredLanguage: 'English',
        whatsappReportsEnabled: true,
        subscriptionTier: 'family_term',
        createdAt: new Date().toISOString(),
      };
      onSuccess(parentProfile);
    }, 600);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName.trim()) {
      setErrorMsg("Please enter your child's name to set up their learning studio.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsLoading(false);
      const parentId = `parent_${Date.now()}`;
      const parentProfile: ParentProfile = {
        id: parentId,
        email: email || 'parent@example.com',
        fullName: fullName || 'Nigerian Parent',
        phoneNumber: phoneNumber || '+234 800 000 0000',
        stateOfResidence,
        childrenCount: 1,
        childrenIds: [`pupil_${Date.now()}`],
        preferredLanguage: 'English',
        whatsappReportsEnabled: true,
        subscriptionTier: 'free_trial',
        createdAt: new Date().toISOString(),
      };

      const newPupil: Pupil = {
        id: `pupil_${Date.now()}`,
        parentId,
        name: childName.trim(),
        age: childAge,
        classLevel: childClass,
        learningLevel: 'Needs Extra Support',
        selectedTeacherId: childTeacher,
        avatarSeed: childName.toLowerCase().replace(/\s+/g, '-'),
        avatarUrl: '/images/pupil-learning.jpg',
        starsCount: 0,
        completedLessonsCount: 0,
        learningPace: 'patient_slow',
        createdAt: new Date().toISOString(),
      };

      onSuccess(parentProfile, newPupil);
    }, 800);
  };

  const handleQuickDemo = (demoType: 'adeleke' | 'bello') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (demoType === 'adeleke') {
        onSuccess({
          id: 'parent_adeleke',
          email: 'ngozi.adeleke@example.com',
          fullName: 'Mrs. Ngozi Adeleke',
          phoneNumber: '+234 803 456 7890',
          stateOfResidence: 'Lagos',
          childrenCount: 2,
          childrenIds: ['pupil_1', 'pupil_2'],
          subscriptionTier: 'family_term',
          whatsappReportsEnabled: true,
          createdAt: new Date().toISOString(),
        });
      } else {
        onSuccess({
          id: 'parent_bello',
          email: 'ibrahim.bello@example.com',
          fullName: 'Alhaji Ibrahim Bello',
          phoneNumber: '+234 802 333 4455',
          stateOfResidence: 'FCT Abuja',
          childrenCount: 1,
          childrenIds: ['pupil_3'],
          subscriptionTier: 'standard_monthly',
          whatsappReportsEnabled: true,
          createdAt: new Date().toISOString(),
        });
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#E3F2FD] py-8 px-4 sm:px-6 flex flex-col justify-center items-center">
      {/* Back Button */}
      <div className="w-full max-w-xl mb-4">
        <button
          onClick={onBackToLanding}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#008751] hover:underline cursor-pointer bg-white/70 px-3 py-1.5 rounded-full border border-blue-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="w-full max-w-xl bg-white rounded-3xl border-3 border-emerald-500 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#008751] to-[#006038] text-white p-6 sm:p-8 text-center relative">
          <div className="w-16 h-16 bg-white rounded-2xl p-1.5 flex items-center justify-center mx-auto mb-3 border-2 border-emerald-400/40 shadow-lg">
            <img
              src="/images/logo.png"
              alt="Brightly Home Lesson"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Parent Portal</h2>
          <p className="text-emerald-100 text-xs sm:text-sm font-medium mt-1">
            "Helping your child understand what they learn in school — one lesson at a time."
          </p>

          {/* Mode Switcher */}
          <div className="mt-6 flex bg-black/20 p-1 rounded-2xl max-w-xs mx-auto border border-white/20">
            <button
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#008751] shadow-xs' : 'text-white/80 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
              }}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all cursor-pointer ${
                mode === 'register' ? 'bg-white text-[#008751] shadow-xs' : 'text-white/80 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 rounded-2xl text-xs font-bold">
              {errorMsg}
            </div>
          )}

          {/* Quick Demo Pre-fill */}
          <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] space-y-2">
            <div className="text-[11px] font-black text-[#92400E] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Instant Test & Evaluation:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('adeleke')}
                className="px-3 py-2 bg-white hover:bg-amber-100/50 text-amber-900 border border-amber-300 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>Mrs. Adeleke (Lagos)</span>
                <span className="text-[10px] bg-amber-200 text-amber-900 font-extrabold px-1.5 py-0.5 rounded">
                  2 Children
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('bello')}
                className="px-3 py-2 bg-white hover:bg-amber-100/50 text-amber-900 border border-amber-300 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>Alhaji Bello (Abuja)</span>
                <span className="text-[10px] bg-emerald-200 text-emerald-900 font-extrabold px-1.5 py-0.5 rounded">
                  1 Child
                </span>
              </button>
            </div>
          </div>

          {/* SIGN IN FORM */}
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Parent Email or Phone</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. ngozi.adeleke@example.com or 08031234567"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#008751]" />
                  <span>Remember on this device</span>
                </label>
                <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[#008751] hover:underline font-bold">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-[#008751] hover:bg-[#006038] text-white font-black text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* REGISTRATION FORM WITH FIRST CHILD PROFILE ONBOARDING */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Parent Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mrs. Folake Bakare"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0802 345 6789"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="folake@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">State in Nigeria</label>
                  <select
                    value={stateOfResidence}
                    onChange={(e) => setStateOfResidence(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-xs font-medium bg-white"
                  >
                    <option value="Lagos">Lagos</option>
                    <option value="FCT Abuja">FCT Abuja</option>
                    <option value="Rivers">Rivers (Port Harcourt)</option>
                    <option value="Oyo">Oyo (Ibadan)</option>
                    <option value="Enugu">Enugu</option>
                    <option value="Kaduna">Kaduna</option>
                    <option value="Kano">Kano</option>
                    <option value="Edo">Edo (Benin)</option>
                    <option value="Ogun">Ogun (Abeokuta)</option>
                    <option value="Other">Other States</option>
                  </select>
                </div>
              </div>

              {/* CHILD ONBOARDING BOX */}
              <div className="p-4 rounded-3xl bg-[#F0FDF4] border-2 border-emerald-300 space-y-3">
                <div className="flex items-center gap-2 text-xs font-black text-[#008751]">
                  <span>👧🏾👦🏾 Add Your First Child:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">Child's First Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Femi or Somto"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-emerald-300 focus:border-emerald-600 focus:outline-none text-xs font-bold bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">Class Level</label>
                    <select
                      value={childClass}
                      onChange={(e) => setChildClass(e.target.value as ClassLevel)}
                      className="w-full px-2 py-2 rounded-xl border border-emerald-300 focus:border-emerald-600 focus:outline-none text-xs font-bold bg-white"
                    >
                      {PRIMARY_CLASS_LEVELS.map((c) => (
                        <option key={c.level} value={c.level}>
                          [{c.code}] {c.level}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Teacher Selection */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Preferred AI Teacher</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['teacher_funmi', 'teacher_amaka', 'teacher_tunde'] as TeacherId[]).map((tId) => (
                      <button
                        key={tId}
                        type="button"
                        onClick={() => setChildTeacher(tId)}
                        className={`p-2 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                          childTeacher === tId
                            ? 'bg-emerald-600 text-white font-black border-emerald-700 shadow-xs ring-2 ring-emerald-300'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-300'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/60 shadow-xs shrink-0">
                          <img
                            src={TEACHERS[tId].avatarUrl}
                            alt={TEACHERS[tId].name}
                            className="w-full h-full object-cover object-top"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="text-xs font-bold leading-tight">{TEACHERS[tId].name.split(' ')[1]}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-[#008751] hover:bg-[#006038] text-white font-black text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Create Account & Start Learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="text-center pt-2">
            <span className="text-xs text-gray-500 font-medium">
              Protected by 256-Bit SSL Encryption • NERDC Curriculum Aligned
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
