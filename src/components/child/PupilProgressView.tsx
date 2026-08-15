import React from 'react';
import { Award, Star, CheckCircle2, AlertTriangle, ArrowLeft, RotateCcw } from 'lucide-react';
import { Pupil, PupilProgress, Lesson } from '../../types';
import { TEACHERS } from '../../data/teachers';

interface PupilProgressViewProps {
  pupil: Pupil;
  progress: PupilProgress[];
  lessons: Lesson[];
  onBack: () => void;
  onRetakeLesson: (lesson: Lesson) => void;
}

export const PupilProgressView: React.FC<PupilProgressViewProps> = ({
  pupil,
  progress,
  lessons,
  onBack,
  onRetakeLesson,
}) => {
  const pupilRecords = progress.filter((p) => p.pupilId === pupil.id);
  const teacher = TEACHERS[pupil.selectedTeacherId] || TEACHERS.teacher_amaka;

  const totalMastered = pupilRecords.filter((p) => p.masteryStatus === 'MASTERED').length;
  const averageScore =
    pupilRecords.length > 0
      ? Math.round(pupilRecords.reduce((sum, r) => sum + r.score, 0) / pupilRecords.length)
      : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header with Back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-black text-[#2D3748] bg-white border-2 border-[#E2E8F0] px-4 py-2.5 rounded-2xl hover:bg-gray-50 cursor-pointer shadow-xs transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-[#008751]" /> Back to Home Lesson
        </button>

        <span className="text-xs font-black text-[#008751] bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
          {pupil.name} • {pupil.classLevel}
        </span>
      </div>

      {/* Trophies & Stats Showcase */}
      <div className="bg-[#008751] rounded-3xl p-6 sm:p-8 text-white shadow-md grid grid-cols-1 sm:grid-cols-3 gap-6 items-center relative overflow-hidden">
        <div className="text-center sm:text-left relative z-10">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-200">My Star Trophies</div>
          <div className="text-3xl sm:text-4xl font-black text-white mt-1 flex items-center justify-center sm:justify-start gap-2">
            <span>{totalMastered} Topics</span>
            <span className="text-2xl">🏆</span>
          </div>
          <p className="text-xs text-emerald-100 mt-1 font-medium">Mastered at 80% or higher</p>
        </div>

        <div className="text-center sm:text-left sm:border-l sm:border-emerald-600 sm:pl-6 relative z-10">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-200">Average Mastery Score</div>
          <div className="text-3xl sm:text-4xl font-black text-[#FCD34D] mt-1">
            {averageScore}%
          </div>
          <p className="text-xs text-emerald-100 mt-1 font-medium">Across all completed lessons</p>
        </div>

        <div className="text-center sm:text-left sm:border-l sm:border-emerald-600 sm:pl-6 relative z-10">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-200">Home Teacher</div>
          <div className="text-lg font-black text-white mt-1">{teacher.name}</div>
          <p className="text-xs text-emerald-100 mt-0.5 italic">"{teacher.tagline}"</p>
        </div>

        <div className="absolute -bottom-6 -right-6 text-9xl opacity-10 pointer-events-none select-none">
          🌟
        </div>
      </div>

      {/* Lesson Records History */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-[#1A202C]">Topic by Topic Mastery Record</h3>

        {pupilRecords.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border-2 border-[#E2E8F0] text-center text-gray-500 text-sm space-y-3 shadow-sm">
            <div className="text-4xl">📚</div>
            <div className="text-base font-black text-[#1A202C]">No lessons completed yet.</div>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              Start your first lesson today with Teacher Amaka or Teacher Tunde to build mastery step-by-step!
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {pupilRecords.map((rec) => {
              const matchedLesson = lessons.find((l) => l.id === rec.lessonId);
              return (
                <div
                  key={rec.id}
                  className="bg-white rounded-3xl p-6 border-2 border-[#E2E8F0] shadow-sm flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-[240px]">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-black bg-[#EDF2F7] text-[#2D3748] px-2.5 py-0.5 rounded-lg border border-[#E2E8F0]">
                        {rec.subject} • Week {rec.week}
                      </span>
                      <span
                        className={`text-xs font-black px-3 py-0.5 rounded-full ${
                          rec.masteryStatus === 'MASTERED'
                            ? 'bg-emerald-50 text-[#008751] border border-emerald-200'
                            : rec.masteryStatus === 'DEVELOPING'
                            ? 'bg-blue-50 text-blue-800 border border-blue-200'
                            : 'bg-[#FFFBEB] text-[#92400E] border border-[#FCD34D]'
                        }`}
                      >
                        {rec.masteryStatus.replace('_', ' ')}
                      </span>
                    </div>

                    <h4 className="text-base font-black text-[#1A202C]">{rec.topic}</h4>
                    <p className="text-xs text-gray-600 italic">"{rec.teacherFeedback}"</p>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <div className="text-2xl font-black text-[#1A202C]">{rec.score}%</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Attempts: {rec.attempts}</div>
                    </div>

                    {matchedLesson && (
                      <button
                        onClick={() => onRetakeLesson(matchedLesson)}
                        className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-4 py-2.5 rounded-2xl text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Practice</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
