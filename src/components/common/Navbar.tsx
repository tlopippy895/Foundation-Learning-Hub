import React from 'react';
import { BookOpen, User, Users, Settings, Volume2, VolumeX, Sparkles, Home, CreditCard, Award } from 'lucide-react';
import { UserRole, Pupil } from '../../types';
import { TEACHERS } from '../../data/teachers';

interface NavbarProps {
  currentRole: UserRole | 'landing' | 'parent_auth';
  onSelectRole: (role: UserRole | 'landing' | 'parent_auth') => void;
  activePupil: Pupil | null;
  pupils: Pupil[];
  onSelectPupil: (pupil: Pupil) => void;
  isMuted: boolean;
  onToggleMute: () => void;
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
  onOpenPricing,
}) => {
  return (
    <header className="bg-white border-b-2 border-[#E2E8F0] sticky top-0 z-50 shadow-sm">
      {/* Top NERDC Nigerian Educational Ribbon */}
      <div className="bg-[#008751] text-white px-4 py-1.5 text-center text-xs font-bold tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#FFD54F]" />
        <span>BRIGHTLY HOME LESSON • "Learn. Understand. Practice. Master." • Teach for Mastery Before Speed (NERDC)</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand identity */}
        <div
          onClick={() => onSelectRole('landing')}
          className="flex items-center gap-3.5 cursor-pointer group"
          title="Return to Landing Page"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-[#008751] to-[#006038] rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-md border-2 border-emerald-400/40 group-hover:scale-105 transition-all">
            B
          </div>
          <div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#008751]">BRIGHTLY</span>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#D97706]">HOME LESSON</span>
                <span className="text-[10px] font-black bg-[#FEF3C7] text-[#92400E] px-2.5 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block border border-[#FDE68A]">
                  Primary 1–6
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#008751] tracking-wide flex items-center gap-1.5 mt-0.5">
                <span className="font-black text-emerald-800 tracking-normal">Learn. Understand. Practice. Master.</span>
                <span className="text-gray-300">•</span>
                <span className="italic text-gray-600 text-[10px]">Teach for Mastery Before Speed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side controls: Student Profile, Voice Toggle, Role Navigation */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          {/* Active Pupil Selector if in pupil mode */}
          {currentRole === 'pupil' && pupils.length > 0 && activePupil && (
            <div className="flex items-center gap-2 bg-[#E3F2FD] border border-blue-200 px-3 py-1 rounded-2xl shadow-xs">
              <div
                className="w-8 h-8 rounded-full border-2 border-[#008751] shadow-xs overflow-hidden shrink-0 bg-emerald-100"
                title={`Pupil: ${activePupil.name}`}
              >
                <img
                  src="/images/pupil-learning.jpg"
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

          {/* Voice Mute Toggle */}
          <button
            onClick={onToggleMute}
            className={`p-2 sm:px-3 sm:py-2 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xs ${
              isMuted
                ? 'bg-[#EDF2F7] text-gray-500 border-[#E2E8F0]'
                : 'bg-[#FFFBEB] text-[#92400E] border-[#FFD54F]'
            }`}
            title={isMuted ? 'Unmute Teacher Voice' : 'Mute Teacher Voice'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D97706]" />}
            <span className="hidden md:inline">{isMuted ? 'Voice Off' : 'Voice On'}</span>
          </button>

          {/* Subscribe / Paystack Trigger */}
          {onOpenPricing && (
            <button
              onClick={onOpenPricing}
              className="px-3 py-2 bg-[#FFD54F] hover:bg-[#FCD34D] text-[#92400E] font-black text-xs rounded-2xl shadow-xs border border-amber-400 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#D97706]" />
              <span className="hidden sm:inline">Subscribe (Paystack)</span>
            </button>
          )}

          {/* Role Navigation Pills */}
          <nav className="flex items-center bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0] text-xs font-bold">
            <button
              onClick={() => onSelectRole('landing')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                currentRole === 'landing'
                  ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                  : 'text-[#4A5568] hover:text-[#1A202C]'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-[#008751]" />
              <span className="hidden sm:inline">Home</span>
            </button>

            <button
              onClick={() => onSelectRole('pupil')}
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
              onClick={() => onSelectRole('parent')}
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
              onClick={() => onSelectRole('admin')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                currentRole === 'admin'
                  ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                  : 'text-[#4A5568] hover:text-[#1A202C]'
              }`}
            >
              <Settings className="w-3.5 h-3.5 text-purple-600" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
