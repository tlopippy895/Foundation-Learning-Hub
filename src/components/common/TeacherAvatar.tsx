import React from 'react';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';
import { TeacherProfile } from '../../types';
import { TEACHERS } from '../../data/teachers';

interface TeacherAvatarProps {
  teacherId: 'teacher_amaka' | 'teacher_tunde';
  isSpeaking?: boolean;
  onSpeakAgain?: () => void;
  speechText?: string;
  size?: 'sm' | 'md' | 'lg';
  showSpeechBubble?: boolean;
}

export const TeacherAvatar: React.FC<TeacherAvatarProps> = ({
  teacherId,
  isSpeaking = false,
  onSpeakAgain,
  speechText,
  size = 'md',
  showSpeechBubble = true,
}) => {
  const teacher: TeacherProfile = TEACHERS[teacherId] || TEACHERS.teacher_amaka;

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
  };

  return (
    <div className="flex items-start gap-3 relative">
      {/* Avatar Container */}
      <div className="relative shrink-0">
        <div
          className={`rounded-2xl overflow-hidden border-3 shadow-md bg-gradient-to-br ${teacher.avatarBg} ${sizeClasses[size]} ${
            isSpeaking ? 'border-amber-400 ring-4 ring-amber-300/60 scale-105 animate-pulse' : 'border-white ring-2 ring-slate-200'
          } transition-all duration-300`}
        >
          <img
            src={teacher.avatarUrl}
            alt={teacher.name}
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Online & Speaking Wave Badge */}
        {isSpeaking ? (
          <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-full p-1 shadow-md border-2 border-white flex items-center justify-center animate-bounce">
            <Volume2 className="w-3.5 h-3.5" />
          </div>
        ) : (
          <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full w-3.5 h-3.5 border-2 border-white"></div>
        )}
      </div>

      {/* Speech Bubble / Teacher Info */}
      {showSpeechBubble && (
        <div className="flex-1 bg-[#FDFCF0] border-2 border-[#E2E8F0] rounded-3xl p-4 shadow-sm relative before:absolute before:top-4 before:-left-2 before:w-3 before:h-3 before:bg-[#FDFCF0] before:border-l-2 before:border-b-2 before:border-[#E2E8F0] before:rotate-45">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-sm text-[#1A202C]">{teacher.name}</span>
              <span className="text-[10px] text-[#008751] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-black flex items-center gap-1">
                <span>🇳🇬</span>
                <span>Nigerian Accent</span>
              </span>
            </div>

            {onSpeakAgain && (
              <button
                onClick={onSpeakAgain}
                className="text-xs text-[#008751] hover:text-[#065F46] bg-white border border-[#E2E8F0] hover:bg-gray-50 px-2.5 py-1 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer font-bold shadow-xs"
                title="Repeat voice explanation"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Repeat</span>
              </button>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed font-semibold">
            {speechText || teacher.tagline}
          </p>
        </div>
      )}
    </div>
  );
};
