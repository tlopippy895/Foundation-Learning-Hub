import React, { useState } from 'react';
import { Play, RotateCcw, Award, BookOpen, Calculator, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { Pupil, Lesson, SubjectName, PupilProgress, TeacherProfile } from '../../types';
import { TEACHERS } from '../../data/teachers';
import { TeacherAvatar } from '../common/TeacherAvatar';
import { speechService } from '../../services/speech';

interface ChildHomeProps {
  pupil: Pupil;
  lessons: Lesson[];
  progress: PupilProgress[];
  onStartLesson: (lesson: Lesson, mode?: 'full' | 'practice') => void;
  onViewProgress: () => void;
  onUpdateTeacher: (teacherId: 'teacher_amaka' | 'teacher_tunde') => void;
}

export const ChildHome: React.FC<ChildHomeProps> = ({
  pupil,
  lessons,
  progress,
  onStartLesson,
  onViewProgress,
  onUpdateTeacher,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');

  const teacher: TeacherProfile = TEACHERS[pupil.selectedTeacherId] || TEACHERS.teacher_amaka;

  // Filter lessons for child's class and selected subject
  const availableLessons = lessons.filter(
    (l) => l.classLevel === pupil.classLevel && l.subject === selectedSubject
  );

  // Find today's recommended lesson (first unmastered or latest)
  const completedLessonIds = progress
    .filter((p) => p.pupilId === pupil.id && p.masteryStatus === 'MASTERED')
    .map((p) => p.lessonId);

  const todaysLesson =
    availableLessons.find((l) => !completedLessonIds.includes(l.id)) || availableLessons[0];

  // Subject Progress Calculations
  const mathLessons = lessons.filter((l) => l.classLevel === pupil.classLevel && l.subject === 'Mathematics');
  const engLessons = lessons.filter((l) => l.classLevel === pupil.classLevel && l.subject === 'English Language');

  const mathMastered = progress.filter(
    (p) => p.pupilId === pupil.id && p.subject === 'Mathematics' && p.masteryStatus === 'MASTERED'
  ).length;
  const engMastered = progress.filter(
    (p) => p.pupilId === pupil.id && p.subject === 'English Language' && p.masteryStatus === 'MASTERED'
  ).length;

  const mathPercent = mathLessons.length > 0 ? Math.round((mathMastered / mathLessons.length) * 100) : 0;
  const engPercent = engLessons.length > 0 ? Math.round((engMastered / engLessons.length) * 100) : 0;

  const handleTeacherChange = (teacherId: 'teacher_amaka' | 'teacher_tunde') => {
    onUpdateTeacher(teacherId);
    const newTeacher = TEACHERS[teacherId];
    speechService.speak(
      `Hello ${pupil.name}! I am ${newTeacher.name}. I am so happy to be your home teacher today. Let us learn together!`,
      {
        teacherId,
        gender: newTeacher.voiceGender,
        pitch: newTeacher.voicePitch,
        rate: newTeacher.voiceRate,
      }
    );
  };

  const getLessonMasteryStatus = (lessonId: string) => {
    const prog = progress.find((p) => p.pupilId === pupil.id && p.lessonId === lessonId);
    return prog ? prog.masteryStatus : null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-8">
      {/* Top Section: Progress Sidebar + Hero Lesson Card Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Stats & Mastery Goal Column */}
        <aside className="lg:col-span-4 flex flex-col gap-5">
          {/* Progress Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-[#E2E8F0]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Progress</h2>
              <button
                onClick={onViewProgress}
                className="text-xs font-bold text-[#008751] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>View Details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-bold text-[#2D3748] mb-1.5">
                  <span>Mathematics</span>
                  <span className="text-[#008751] font-black">{mathPercent}%</span>
                </div>
                <div className="h-3 bg-[#EDF2F7] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#008751] transition-all duration-500 rounded-full"
                    style={{ width: `${mathPercent || 5}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold text-[#2D3748] mb-1.5">
                  <span>English Language</span>
                  <span className="text-[#F59E0B] font-black">{engPercent}%</span>
                </div>
                <div className="h-3 bg-[#EDF2F7] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#F59E0B] transition-all duration-500 rounded-full"
                    style={{ width: `${engPercent || 5}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Teacher Persona Selector in Progress Card */}
            <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-gray-500">Teacher:</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleTeacherChange('teacher_amaka')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    pupil.selectedTeacherId === 'teacher_amaka'
                      ? 'bg-[#F59E0B] text-white shadow-xs'
                      : 'bg-[#EDF2F7] text-gray-600 hover:bg-[#E2E8F0]'
                  }`}
                >
                  Amaka 👩🏾‍🏫
                </button>
                <button
                  onClick={() => handleTeacherChange('teacher_tunde')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    pupil.selectedTeacherId === 'teacher_tunde'
                      ? 'bg-[#008751] text-white shadow-xs'
                      : 'bg-[#EDF2F7] text-gray-600 hover:bg-[#E2E8F0]'
                  }`}
                >
                  Tunde 👨🏾‍🏫
                </button>
              </div>
            </div>
          </div>

          {/* Mastery Goal Card */}
          <div className="bg-[#008751] p-6 rounded-3xl text-white shadow-md flex-1 relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10 space-y-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#FCD34D]" />
                <h2 className="text-lg font-black tracking-wide uppercase">Mastery Goal</h2>
              </div>
              <p className="text-sm opacity-90 leading-relaxed font-medium">
                Finish 3 more lessons this week to earn the <strong>'Maths Whiz'</strong> badge!
              </p>
            </div>
            <div className="relative z-10 pt-4 text-xs font-bold text-emerald-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FCD34D]" />
              <span>Teach for Mastery Before Speed</span>
            </div>
            <div className="absolute -bottom-4 -right-4 text-9xl opacity-15 pointer-events-none select-none">
              🏆
            </div>
          </div>
        </aside>

        {/* Right Main Hero Card: Ready Lesson Container */}
        <section className="lg:col-span-8 flex flex-col">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 shadow-md border-2 border-[#E2E8F0] flex flex-col flex-1 justify-between">
            {/* Teacher Greeting Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 mb-6">
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#FEF3C7] rounded-[28px] sm:rounded-[32px] border-4 border-[#008751] flex items-center justify-center shrink-0 overflow-hidden shadow-sm relative">
                {teacher.standingAvatarUrl || teacher.avatarUrl ? (
                  <img
                    src={teacher.standingAvatarUrl || teacher.avatarUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-5xl sm:text-6xl">
                    {pupil.selectedTeacherId === 'teacher_tunde' ? '👨🏾‍🏫' : '👩🏾‍🏫'}
                  </span>
                )}
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="flex-1">
                <div className="bg-[#F3F4F6] border border-[#E2E8F0] inline-block px-3.5 py-1 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                  {pupil.classLevel} • {todaysLesson?.subject || 'Curriculum'} • Week {todaysLesson?.week || 1}
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#1A202C] tracking-tight">
                  {teacher.name} is at the Whiteboard!
                </h2>
                <p className="text-base sm:text-lg text-gray-600 font-medium mt-0.5">
                  "Good morning {pupil.name}. Let's learn together step by step!"
                </p>
              </div>
            </div>

            {/* Today's Topic Highlight Box */}
            {todaysLesson ? (
              <div className="bg-[#FFFBEB] border-2 border-dashed border-[#FCD34D] rounded-3xl p-6 sm:p-8 mb-6 sm:mb-8 text-center">
                <div className="text-xs font-bold text-[#D97706] uppercase tracking-widest mb-2">
                  Today's Featured Topic
                </div>
                <div className="text-2xl sm:text-4xl font-black text-[#92400E] mb-4 tracking-tight">
                  {todaysLesson.topic}
                </div>
                <p className="text-sm text-[#92400E]/80 font-medium max-w-xl mx-auto mb-5">
                  {todaysLesson.subTopic || todaysLesson.learningObjectives[0]}
                </p>

                {/* Concrete Visual preview chips */}
                <div className="flex justify-center flex-wrap gap-3">
                  <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-[#FDE68A] text-xl sm:text-2xl font-black text-[#1A202C]">
                    {todaysLesson.subject === 'Mathematics' ? '2' : 'Phonics'}
                  </div>
                  <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-[#FDE68A] text-xl sm:text-2xl font-black text-[#1A202C]">
                    {todaysLesson.subject === 'Mathematics' ? '4' : 'Sounds'}
                  </div>
                  <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-[#FDE68A] text-xl sm:text-2xl font-black text-[#1A202C]">
                    {todaysLesson.subject === 'Mathematics' ? '6' : 'Blending'}
                  </div>
                  <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-[#FDE68A] text-xl sm:text-2xl font-black text-[#1A202C] italic opacity-40">
                    ?
                  </div>
                </div>
              </div>
            ) : null}

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-4">
              {todaysLesson && (
                <button
                  onClick={() => onStartLesson(todaysLesson, 'full')}
                  className="flex-1 bg-[#008751] hover:bg-[#065F46] text-white py-4 sm:py-5 px-6 rounded-2xl sm:rounded-3xl font-black text-lg sm:text-xl shadow-md transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>START LESSON</span>
                  <Play className="w-5 h-5 fill-current" />
                </button>
              )}

              {todaysLesson && (
                <button
                  onClick={() => onStartLesson(todaysLesson, 'practice')}
                  className="bg-white border-2 border-[#E2E8F0] hover:bg-gray-50 text-[#2D3748] py-4 sm:py-5 px-6 rounded-2xl sm:rounded-3xl font-black text-sm sm:text-base shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  title="Jump straight to Guided Practice"
                >
                  <RotateCcw className="w-4 h-4 text-[#D97706]" />
                  <span>Practice Only</span>
                </button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Curriculum Lessons Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-black text-[#1A202C] tracking-tight">
              Curriculum Lessons ({pupil.classLevel})
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Structured 45-minute mastery modules with Nigerian concrete teaching aids.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0]">
            <button
              onClick={() => setSelectedSubject('Mathematics')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                selectedSubject === 'Mathematics'
                  ? 'bg-[#008751] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Mathematics</span>
            </button>

            <button
              onClick={() => setSelectedSubject('English Language')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                selectedSubject === 'English Language'
                  ? 'bg-[#F59E0B] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>English Language</span>
            </button>
          </div>
        </div>

        {/* Lesson Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {availableLessons.map((lesson) => {
            const mastery = getLessonMasteryStatus(lesson.id);

            return (
              <div
                key={lesson.id}
                className="bg-white rounded-3xl p-6 border-2 border-[#E2E8F0] hover:border-[#008751] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-black px-3 py-1 rounded-xl bg-[#EDF2F7] text-[#2D3748] border border-[#E2E8F0]">
                      WEEK {lesson.week}
                    </span>

                    {mastery === 'MASTERED' && (
                      <span className="flex items-center gap-1 text-xs font-black text-[#008751] bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> MASTERED
                      </span>
                    )}
                    {mastery === 'DEVELOPING' && (
                      <span className="text-xs font-black text-blue-700 bg-blue-50 border border-blue-200 px-3 py-0.5 rounded-full">
                        DEVELOPING (70-79%)
                      </span>
                    )}
                    {mastery === 'NEEDS_SUPPORT' && (
                      <span className="text-xs font-black text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] px-3 py-0.5 rounded-full">
                        NEEDS SUPPORT (50-69%)
                      </span>
                    )}
                    {mastery === 'INTERVENTION_REQUIRED' && (
                      <span className="text-xs font-black text-rose-800 bg-rose-50 border border-rose-200 px-3 py-0.5 rounded-full">
                        RETEACH NEEDED (&lt;50%)
                      </span>
                    )}
                    {!mastery && (
                      <span className="text-xs font-semibold text-gray-400 bg-gray-50 border border-gray-200 px-3 py-0.5 rounded-full">
                        Not Started
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black text-[#1A202C] leading-snug">{lesson.topic}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1.5 line-clamp-2">
                    {lesson.subTopic || lesson.learningObjectives[0]}
                  </p>

                  {/* 6-Part Structure Preview Pill */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[11px] bg-[#EDF2F7] text-gray-600 px-2.5 py-1 rounded-lg font-bold">
                      ⏱️ 45 Mins
                    </span>
                    <span className="text-[11px] bg-[#FEF3C7] text-[#92400E] px-2.5 py-1 rounded-lg font-bold border border-[#FDE68A]">
                      🎨 Teaching Aids
                    </span>
                    <span className="text-[11px] bg-emerald-50 text-[#008751] px-2.5 py-1 rounded-lg font-bold border border-emerald-200">
                      📝 5 Mastery Quiz
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <button
                    onClick={() => onStartLesson(lesson, 'full')}
                    className="flex-1 bg-[#008751] hover:bg-[#065F46] text-white font-black py-3 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                  >
                    <span>{mastery ? 'Re-Attend Lesson' : 'Start Lesson'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onStartLesson(lesson, 'practice')}
                    className="bg-[#EDF2F7] hover:bg-[#E2E8F0] text-[#2D3748] font-bold py-3 px-4 rounded-2xl text-xs sm:text-sm transition-all cursor-pointer border border-[#E2E8F0]"
                    title="Jump straight to Guided Practice & Quiz"
                  >
                    Practice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
