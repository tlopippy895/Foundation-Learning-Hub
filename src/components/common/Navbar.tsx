import React from 'react';
import { BookOpen, User, Users, Settings, Volume2, VolumeX, Sparkles, GraduationCap } from 'lucide-react';
import { UserRole, Pupil } from '../../types';
import { speechService } from '../../services/speech';

interface NavbarProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  activePupil: Pupil | null;
  pupils: Pupil[];
  onSelectPupil: (pupil: Pupil) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onSelectRole,
  activePupil,
  pupils,
  onSelectPupil,
  isMuted,
  onToggleMute,
}) => {
  return (
    <header className="bg-white border-b-2 border-[#E2E8F0] sticky top-0 z-50 shadow-sm">
      {/* Top NERDC Nigerian Educational Ribbon */}
      <div className="bg-[#008751] text-white px-4 py-1.5 text-center text-xs font-bold tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#FCD34D]" />
        <span>Foundation Learning Hub: "Teach for Mastery Before Speed" • Nigerian Primary 1 & 2</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-[#008751] rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-sm">
            F
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black tracking-tight text-[#008751] flex items-center gap-1.5">
              <span>FOUNDATION</span>
              <span className="text-[#F59E0B]">LEARNING</span>
              <span className="text-[10px] font-bold bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block border border-[#FDE68A]">
                Home Lesson
              </span>
            </div>
            <div className="text-[11px] text-[#718096] font-medium hidden sm:block">
              Nigerian Primary Curriculum Standards (NERDC)
            </div>
          </div>
        </div>

        {/* Right side controls: Student Profile, Voice Toggle, Role Navigation */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          {/* Active Pupil Selector if in pupil mode */}
          {currentRole === 'pupil' && pupils.length > 0 && activePupil && (
            <div className="flex items-center gap-3 bg-[#FDFCF0] border-2 border-[#E2E8F0] px-3.5 py-1.5 rounded-2xl shadow-xs">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-[#718096] uppercase tracking-wider">Learner Profile</span>
                <select
                  value={activePupil.id}
                  onChange={(e) => {
                    const found = pupils.find((p) => p.id === e.target.value);
                    if (found) onSelectPupil(found);
                  }}
                  className="bg-transparent font-black text-sm text-[#1A202C] focus:outline-none cursor-pointer"
                >
                  {pupils.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.classLevel})
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-10 h-10 bg-[#FCD34D] rounded-full border-2 border-white shadow-sm flex items-center justify-center text-lg overflow-hidden shrink-0">
                {activePupil.selectedTeacherId === 'teacher_tunde' ? '👦🏾' : '👧🏾'}
              </div>
            </div>
          )}

          {/* Voice Mute Toggle */}
          <button
            onClick={onToggleMute}
            className={`p-2 sm:px-3 sm:py-2 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xs ${
              isMuted
                ? 'bg-[#EDF2F7] text-gray-500 border-[#E2E8F0]'
                : 'bg-[#FFFBEB] text-[#92400E] border-[#FCD34D]'
            }`}
            title={isMuted ? 'Unmute Teacher Voice' : 'Mute Teacher Voice'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D97706]" />}
            <span className="hidden md:inline">{isMuted ? 'Voice Off' : 'Voice On'}</span>
          </button>

          {/* Role Navigation Pills */}
          <nav className="flex items-center bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0] text-xs font-bold">
            <button
              onClick={() => onSelectRole('pupil')}
              className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                currentRole === 'pupil'
                  ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                  : 'text-[#4A5568] hover:text-[#1A202C]'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#008751]" />
              <span>Pupil Lesson</span>
            </button>

            <button
              onClick={() => onSelectRole('parent')}
              className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                currentRole === 'parent'
                  ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                  : 'text-[#4A5568] hover:text-[#1A202C]'
              }`}
            >
              <Users className="w-4 h-4 text-[#F59E0B]" />
              <span>Parent Dashboard</span>
            </button>

            <button
              onClick={() => onSelectRole('admin')}
              className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                currentRole === 'admin'
                  ? 'bg-white text-[#008751] shadow-xs font-black border border-[#E2E8F0]'
                  : 'text-[#4A5568] hover:text-[#1A202C]'
              }`}
            >
              <Settings className="w-4 h-4 text-purple-600" />
              <span>Admin Hub</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
