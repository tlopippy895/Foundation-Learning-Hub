import React, { useState } from 'react';
import { BookOpen, User, Users, Settings, Volume2, VolumeX, Sparkles, Home, CreditCard, Award, Menu, X, Headphones } from 'lucide-react';
import { UserRole, Pupil, VoicePattern } from '../../types';
import { TEACHERS } from '../../data/teachers';

interface NavbarProps {
  currentRole: UserRole | 'landing' | 'parent_auth';
  onSelectRole: (role: UserRole | 'landing' | 'parent_auth') => void;
  activePupil: Pupil | null;
  pupils: Pupil[];
  onSelectPupil: (pupil: Pupil) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  voicePattern?: VoicePattern;
  onToggleVoicePattern?: (pattern: VoicePattern) => void;
  onOpenPricing?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onSelectRole,
  activePupil,
  pupils,
  onSelectPupil,
  isMuted,
  onToggleMute,
  voicePattern = 'nigerian',
  onToggleVoicePattern,
  onOpenPricing,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTone: VoicePattern = activePupil?.voicePattern || voicePattern || 'nigerian';

  const handleNavClick = (role: UserRole | 'landing' | 'parent_auth') => {
    onSelectRole(role);
    setMobileMenuOpen(false);
  };

  const handleSwitchTone = (newPattern: VoicePattern) => {
    if (onToggleVoicePattern) {
      onToggleVoicePattern(newPattern);
    }
  };

  return (
    <>
      <header className="bg-white border-b-2 border-[#E2E8F0] sticky top-0 z-50 shadow-xs">
        {/* Top NERDC Nigerian Educational Ribbon */}
        <div className="bg-[#008751] text-white px-3 py-1 text-center text-[10px] sm:text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 line-clamp-1">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FFD54F] shrink-0" />
          <span className="truncate">BRIGHTLY HOME LESSON • "Learn. Understand. Practice. Master." • Teach for Mastery Before Speed (NERDC)</span>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand identity */}
          <div
            onClick={() => handleNavClick('landing')}
            className="flex items-center gap-2.5 sm:gap-3.5 cursor-pointer group shrink-0"
            title="Return to Landing Page"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl overflow-hidden shadow-xs border-2 border-emerald-400/40 bg-white group-hover:scale-105 transition-all shrink-0 p-0.5 flex items-center justify-center">
              <img
                src="/images/logo.png"
                alt="Brightly Home Lesson Logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-lg sm:text-2xl font-black tracking-tight text-[#008751]">BRIGHTLY</span>
                  <span className="text-lg sm:text-2xl font-black tracking-tight text-[#D97706]">HOME LESSON</span>
                  <span className="text-[9px] sm:text-[10px] font-black bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-full uppercase tracking-wider hidden md:inline-block border border-[#FDE68A]">
                    Primary 1–6
                  </span>
                </div>
                <div className="text-[9px] sm:text-[11px] font-bold text-[#008751] tracking-wide flex items-center gap-1.5 mt-0.5 hidden xs:flex">
                  <span className="font-black text-emerald-800 tracking-normal">Learn. Understand. Practice. Master.</span>
                  <span className="text-gray-300 hidden sm:inline">•</span>
                  <span className="italic text-gray-600 text-[10px] hidden sm:inline">Teach for Mastery Before Speed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side controls: Desktop View */}
          <div className="hidden lg:flex items-center gap-2.5 sm:gap-3 flex-wrap">
            {/* Active Pupil Selector if in pupil mode */}
            {currentRole === 'pupil' && pupils.length > 0 && activePupil && (
              <div className="flex items-center gap-2 bg-[#E3F2FD] border border-blue-200 px-3 py-1 rounded-2xl shadow-xs">
                <div
                  className="w-8 h-8 rounded-full border-2 border-[#008751] shadow-xs overflow-hidden shrink-0 bg-emerald-100"
                  title={`Pupil: ${activePupil.name}`}
                >
                  <img
                    src={activePupil.avatarUrl || '/images/pupil-learning.jpg'}
                    alt={activePupil.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-[#008751] uppercase tracking-wider">Active Learner</span>
                  <select
                    value={activePupil.id}
                    onChange={(e) => {
                      const found = pupils.find((p) => p.id === e.target.value);
                      if (found) onSelectPupil(found);
                    }}
                    className="bg-transparent font-black text-xs text-[#1A202C] focus:outline-none cursor-pointer"
                  >
                    {pupils.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.classLevel})
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  className="w-7 h-7 rounded-full border-2 border-amber-400 shadow-xs overflow-hidden shrink-0 bg-amber-100 relative ml-1"
                  title={`Teacher: ${TEACHERS[activePupil.selectedTeacherId]?.name || 'Teacher Funmi'}`}
                >
                  <img
                    src={TEACHERS[activePupil.selectedTeacherId]?.avatarUrl || '/images/teacher_amaka.jpg'}
                    alt={TEACHERS[activePupil.selectedTeacherId]?.name || 'Teacher'}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            )}

            {/* Teacher Tone Switcher (Normal Nigerian Teacher Tone vs Phonics Tone) */}
            <button
              type="button"
              onClick={() => handleSwitchTone(activeTone === 'nigerian' ? 'phonics' : 'nigerian')}
              className={`p-2 px-3 py-2 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-black shadow-xs ${
                activeTone === 'nigerian'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                  : 'bg-indigo-50 text-indigo-800 border-indigo-300 hover:bg-indigo-100'
              }`}
              title={`Active Tone: ${activeTone === 'nigerian' ? 'Normal Nigerian Teacher Tone' : 'Phonics Tone'}. Click to change anytime.`}
            >
              <span>{activeTone === 'nigerian' ? '🇳🇬' : '🔤'}</span>
              <span>{activeTone === 'nigerian' ? 'Nigerian Tone' : 'Phonics Tone'}</span>
              <span className="text-[10px] opacity-70 font-semibold underline ml-0.5">Change</span>
            </button>

            {/* Voice Mute Toggle */}
            <button
              onClick={onToggleMute}
              className={`p-2 px-3 py-2 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xs ${
                isMuted
                  ? 'bg-[#EDF2F7] text-gray-500 border-[#E2E8F0]'
                  : 'bg-[#FFFBEB] text-[#92400E] border-[#FFD54F]'
              }`}
              title={isMuted ? 'Unmute Teacher Voice' : 'Mute Teacher Voice'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D97706]" />}
              <span>{isMuted ? 'Voice Off' : 'Voice On'}</span>
            </button>

            {/* Subscribe / Paystack Trigger */}
            {onOpenPricing && (
              <button
                onClick={onOpenPricing}
                className="px-3.5 py-2 bg-[#FFD54F] hover:bg-[#FCD34D] text-[#92400E] font-black text-xs rounded-2xl shadow-xs border border-amber-400 flex items-center gap-1.5 transition-all cursor-pointer hover:scale-102"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Subscribe (Paystack)</span>
              </button>
            )}

            {/* Role Navigation Pills */}
            <nav className="flex items-center bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0] text-xs font-bold">
              <button
                onClick={() => handleNavClick('landing')}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                  currentRole === 'landing'
                    ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                    : 'text-[#4A5568] hover:text-[#1A202C]'
                }`}
              >
                <Home className="w-3.5 h-3.5 text-[#008751]" />
                <span>Home</span>
              </button>

              <button
                onClick={() => handleNavClick('pupil')}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                  currentRole === 'pupil'
                    ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                    : 'text-[#4A5568] hover:text-[#1A202C]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-[#008751]" />
                <span>Pupil</span>
              </button>

              <button
                onClick={() => handleNavClick('parent')}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                  currentRole === 'parent' || currentRole === 'parent_auth'
                    ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                    : 'text-[#4A5568] hover:text-[#1A202C]'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Parent</span>
              </button>

              <button
                onClick={() => handleNavClick('admin')}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                  currentRole === 'admin'
                    ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                    : 'text-[#4A5568] hover:text-[#1A202C]'
                }`}
              >
                <Settings className="w-3.5 h-3.5 text-purple-600" />
                <span>Admin</span>
              </button>
            </nav>
          </div>

          {/* Right side controls: Mobile / Tablet View (<1024px) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            {/* Quick Voice Mute */}
            <button
              onClick={onToggleMute}
              className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                isMuted
                  ? 'bg-gray-100 text-gray-400 border-gray-200'
                  : 'bg-amber-50 text-amber-700 border-amber-300'
              }`}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Quick Subscribe Button on mobile */}
            {onOpenPricing && (
              <button
                onClick={onOpenPricing}
                className="px-2.5 py-1.5 bg-[#FFD54F] text-[#92400E] font-black text-xs rounded-xl shadow-2xs border border-amber-400 flex items-center gap-1 cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#D97706]" />
                <span className="hidden sm:inline">Paystack</span>
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 cursor-pointer flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-[#E2E8F0] bg-white px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top-2 duration-200">
            {/* Active Pupil Selector inside mobile menu */}
            {pupils.length > 0 && (
              <div className="p-3 bg-[#E3F2FD] border border-blue-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#008751] uppercase tracking-wider">Active Learner Profile</span>
                  <span className="text-[10px] font-bold text-gray-500">Tap to Switch</span>
                </div>
                <div className="flex items-center gap-3">
                  {activePupil && (
                    <div className="w-10 h-10 rounded-full border-2 border-[#008751] shadow-xs overflow-hidden shrink-0 bg-emerald-100">
                      <img
                        src={activePupil.avatarUrl || '/images/pupil-learning.jpg'}
                        alt={activePupil.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <select
                    value={activePupil?.id || ''}
                    onChange={(e) => {
                      const found = pupils.find((p) => p.id === e.target.value);
                      if (found) {
                        onSelectPupil(found);
                        setMobileMenuOpen(false);
                      }
                    }}
                    className="flex-1 bg-white border border-blue-300 rounded-xl p-2 font-black text-xs text-[#1A202C] focus:outline-none"
                  >
                    {pupils.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.classLevel})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Mobile Teacher Tone Selector Card */}
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-gray-700 uppercase tracking-wider">
                  Teacher Tone (Change Anytime)
                </span>
                <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                  Parent Decision
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleSwitchTone('nigerian');
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTone === 'nigerian'
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-emerald-400'
                  }`}
                >
                  <span>🇳🇬</span>
                  <span className="truncate">Nigerian Tone</span>
                  {activeTone === 'nigerian' && <span>✓</span>}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSwitchTone('phonics');
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTone === 'phonics'
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-400'
                  }`}
                >
                  <span>🔤</span>
                  <span className="truncate">Phonics Tone</span>
                  {activeTone === 'phonics' && <span>✓</span>}
                </button>
              </div>
            </div>

            {/* Navigation Options List */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNavClick('landing')}
                className={`p-3 rounded-2xl flex items-center gap-2 text-xs font-black transition-all cursor-pointer border ${
                  currentRole === 'landing'
                    ? 'bg-emerald-50 text-[#008751] border-emerald-300 shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <Home className="w-4 h-4 text-[#008751]" />
                <span>Landing Page</span>
              </button>

              <button
                onClick={() => handleNavClick('pupil')}
                className={`p-3 rounded-2xl flex items-center gap-2 text-xs font-black transition-all cursor-pointer border ${
                  currentRole === 'pupil'
                    ? 'bg-emerald-50 text-[#008751] border-emerald-300 shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <BookOpen className="w-4 h-4 text-[#008751]" />
                <span>Pupil Lessons</span>
              </button>

              <button
                onClick={() => handleNavClick('parent')}
                className={`p-3 rounded-2xl flex items-center gap-2 text-xs font-black transition-all cursor-pointer border ${
                  currentRole === 'parent' || currentRole === 'parent_auth'
                    ? 'bg-amber-50 text-[#D97706] border-amber-300 shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <Users className="w-4 h-4 text-[#D97706]" />
                <span>Parent Portal</span>
              </button>

              <button
                onClick={() => handleNavClick('admin')}
                className={`p-3 rounded-2xl flex items-center gap-2 text-xs font-black transition-all cursor-pointer border ${
                  currentRole === 'admin'
                    ? 'bg-purple-50 text-purple-700 border-purple-300 shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <Settings className="w-4 h-4 text-purple-600" />
                <span>Admin Hub</span>
              </button>
            </div>

            {/* Paystack Subscription Trigger */}
            {onOpenPricing && (
              <button
                onClick={() => {
                  onOpenPricing();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 px-4 bg-[#FFD54F] hover:bg-[#FCD34D] text-[#92400E] font-black text-xs rounded-2xl shadow-sm border border-amber-400 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-[#D97706]" />
                <span>Paystack Nigerian School Plans (₦4,500+)</span>
              </button>
            )}
          </div>
        )}
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (for phones <768px for 1-thumb fast access) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#E2E8F0] px-2 py-1.5 flex items-center justify-around shadow-lg">
        <button
          onClick={() => handleNavClick('landing')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all cursor-pointer ${
            currentRole === 'landing' ? 'text-[#008751] font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <Home className={`w-5 h-5 ${currentRole === 'landing' ? 'text-[#008751]' : 'text-gray-400'}`} />
          <span className="text-[10px]">Home</span>
        </button>

        <button
          onClick={() => handleNavClick('pupil')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all cursor-pointer ${
            currentRole === 'pupil' ? 'text-[#008751] font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <BookOpen className={`w-5 h-5 ${currentRole === 'pupil' ? 'text-[#008751]' : 'text-gray-400'}`} />
          <span className="text-[10px]">Pupil</span>
        </button>

        <button
          onClick={() => handleNavClick('parent')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all cursor-pointer ${
            currentRole === 'parent' || currentRole === 'parent_auth' ? 'text-[#D97706] font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <Users className={`w-5 h-5 ${currentRole === 'parent' || currentRole === 'parent_auth' ? 'text-[#D97706]' : 'text-gray-400'}`} />
          <span className="text-[10px]">Parent</span>
        </button>

        <button
          onClick={() => handleNavClick('admin')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all cursor-pointer ${
            currentRole === 'admin' ? 'text-purple-600 font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <Settings className={`w-5 h-5 ${currentRole === 'admin' ? 'text-purple-600' : 'text-gray-400'}`} />
          <span className="text-[10px]">Admin</span>
        </button>
      </nav>
    </>
  );
};

