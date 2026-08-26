import React, { useState } from 'react';
import { Play, RotateCcw, Award, BookOpen, Calculator, Sparkles, CheckCircle2, ChevronRight, Volume2, UserCheck } from 'lucide-react';
import { Pupil, Lesson, SubjectName, PupilProgress, TeacherProfile, TeacherId } from '../../types';
import { TEACHERS } from '../../data/teachers';
import { TeacherAvatar } from '../common/TeacherAvatar';
import { speechService } from '../../services/speech';

interface ChildHomeProps {
  pupil: Pupil;
  lessons: Lesson[];
  progress: PupilProgress[];
  onStartLesson: (lesson: Lesson, mode?: 'full' | 'practice') => void;
  onViewProgress: () => void;
  onBrowseCurriculum?: () => void;
  onUpdateTeacher: (teacherId: TeacherId) => void;
}

export const ChildHome: React.FC<ChildHomeProps> = ({
  pupil,
  lessons,
  progress,
  onStartLesson,
  onViewProgress,
  onBrowseCurriculum,
  onUpdateTeacher,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');

  const teacher: TeacherProfile = TEACHERS[pupil.selectedTeacherId] || TEACHERS.teacher_funmi;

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

  const handleTeacherChange = (teacherId: TeacherId) => {
    onUpdateTeacher(teacherId);
    const newTeacher = TEACHERS[teacherId];
    speechService.speak(
      `Hello ${pupil.name}! I am ${newTeacher.name}. I am so happy to be your home teacher today. Let us learn together!`,
      {
        teacherId,
        voicePattern: pupil.voicePattern || 'nigerian',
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
                  onClick={() => handleTeacherChange('teacher_funmi')}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    pupil.selectedTeacherId === 'teacher_funmi'
                      ? 'bg-[#008751] text-white shadow-xs'
                      : 'bg-[#EDF2F7] text-gray-600 hover:bg-[#E2E8F0]'
                  }`}
                >
                  Funmi
                </button>
                <button
                  onClick={() => handleTeacherChange('teacher_amaka')}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    pupil.selectedTeacherId === 'teacher_amaka'
                      ? 'bg-[#D97706] text-white shadow-xs'
                      : 'bg-[#EDF2F7] text-gray-600 hover:bg-[#E2E8F0]'
                  }`}
                >
                  Amaka
                </button>
                <button
                  onClick={() => handleTeacherChange('teacher_tunde')}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    pupil.selectedTeacherId === 'teacher_tunde'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#EDF2F7] text-gray-600 hover:bg-[#E2E8F0]'
                  }`}
                >
                  Tunde
                </button>
              </div>
            </div>
          </div>

          {/* Mastery Goal Card with Nigerian Pupil Photo */}
          <div className="bg-[#008751] p-6 rounded-3xl text-white shadow-md flex-1 relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#FCD34D]" />
                  <h2 className="text-lg font-black tracking-wide uppercase">Mastery Goal</h2>
                </div>
                <span className="text-[10px] font-black uppercase bg-[#FCD34D] text-[#92400E] px-2.5 py-0.5 rounded-full">
                  Nigerian Primary
                </span>
              </div>

              {/* Nigerian Pupil Profile Photo Banner */}
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs p-2.5 rounded-2xl border border-white/20">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border-2 border-[#FCD34D] shadow-xs">
                  <img
                    src="/images/pupil-learning.jpg"
                    alt="Nigerian Primary Pupil"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-white">{pupil.name}'s Weekly Target</p>
                  <p className="text-[11px] text-emerald-100 font-medium">3 lessons to earn Maths Whiz badge!</p>
                </div>
              </div>

              {/* Child-facing encouragement steps */}
              <div className="bg-emerald-950/40 border border-emerald-400/30 rounded-2xl p-3 space-y-1.5">
                <span className="text-[10px] font-black uppercase text-[#FCD34D] tracking-wider block">
                  Your Learning Creed
                </span>
                <div className="grid grid-cols-1 gap-1 text-[11px] font-bold text-emerald-50">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FCD34D]"></span>
                    <span>Learn at your own pace.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FCD34D]"></span>
                    <span>Try again.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FCD34D]"></span>
                    <span>Ask questions.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FCD34D]"></span>
                    <span className="text-[#FCD34D] font-extrabold">Master it.</span>
                  </div>
                </div>
              </div>

              <p className="text-xs opacity-90 leading-relaxed font-medium">
                Every concept is mastered with real Nigerian examples before moving forward.
              </p>
            </div>

            <div className="relative z-10 pt-3 text-xs font-bold text-emerald-100 flex items-center gap-2">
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1A202C] tracking-tight">
                    {teacher.name} is at the Whiteboard!
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      speechService.speak(`Good morning ${pupil.name}! I am ${teacher.name}. Today we are going to explore ${todaysLesson?.topic || 'our primary lesson'} together step by step!`, {
                        teacherId: pupil.selectedTeacherId,
                        voicePattern: pupil.voicePattern || 'nigerian',
                        gender: teacher.voiceGender,
                        pitch: teacher.voicePitch,
                        rate: teacher.voiceRate,
                      });
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#008751] text-xs font-black flex items-center gap-1.5 border border-emerald-200 shadow-xs cursor-pointer transition-all"
                    title="Hear Teacher greeting"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Hear Teacher</span>
                  </button>
                </div>
                <p className="text-base sm:text-lg text-gray-600 font-medium mt-1">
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

      {/* Meet Your Nigerian AI Teachers Showcase */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E2E8F0] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#008751] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-1">
              <span>🇳🇬</span>
              <span>Authentic Nigerian Primary Educators</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1A202C] tracking-tight">
              Meet Your AI Home Teachers
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Choose who stands at the whiteboard to guide {pupil.name} with patience and cultural context.
            </p>
          </div>
          <span className="text-xs font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
            Click any teacher to assign
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Teacher Funmi Card */}
          <div
            onClick={() => handleTeacherChange('teacher_funmi')}
            className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col items-center sm:items-start gap-4 relative overflow-hidden ${
              pupil.selectedTeacherId === 'teacher_funmi'
                ? 'bg-emerald-50/80 border-emerald-600 ring-4 ring-emerald-200 shadow-md'
                : 'bg-[#FDFCF0] border-[#E2E8F0] hover:border-emerald-300 hover:shadow-sm'
            }`}
          >
            {pupil.selectedTeacherId === 'teacher_funmi' && (
              <div className="absolute top-3 right-3 bg-emerald-700 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Active Teacher</span>
              </div>
            )}

            {/* Teacher Funmi Portrait Photo */}
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden shadow-md border-3 border-emerald-400 shrink-0 bg-emerald-100 self-center sm:self-start">
              <img
                src={TEACHERS.teacher_funmi.avatarUrl}
                alt={TEACHERS.teacher_funmi.name}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div>
                <h3 className="text-lg font-black text-[#1A202C]">{TEACHERS.teacher_funmi.name}</h3>
                <p className="text-xs font-bold text-emerald-800">{TEACHERS.teacher_funmi.title}</p>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed line-clamp-3">
                "{TEACHERS.teacher_funmi.tagline}"
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                <span className="text-[10px] font-bold bg-white text-gray-700 px-2 py-0.5 rounded-lg border border-emerald-200">
                  ✨ Lead NERDC
                </span>
                <span className="text-[10px] font-bold bg-white text-gray-700 px-2 py-0.5 rounded-lg border border-emerald-200">
                  🎙️ Maternal Voice
                </span>
              </div>
            </div>
          </div>

          {/* Teacher Amaka Card */}
          <div
            onClick={() => handleTeacherChange('teacher_amaka')}
            className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col items-center sm:items-start gap-4 relative overflow-hidden ${
              pupil.selectedTeacherId === 'teacher_amaka'
                ? 'bg-amber-50/80 border-amber-500 ring-4 ring-amber-200 shadow-md'
                : 'bg-[#FDFCF0] border-[#E2E8F0] hover:border-amber-300 hover:shadow-sm'
            }`}
          >
            {pupil.selectedTeacherId === 'teacher_amaka' && (
              <div className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Active Teacher</span>
              </div>
            )}

            {/* Teacher Amaka Portrait Photo */}
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden shadow-md border-3 border-amber-300 shrink-0 bg-amber-100 self-center sm:self-start">
              <img
                src={TEACHERS.teacher_amaka.avatarUrl}
                alt={TEACHERS.teacher_amaka.name}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div>
                <h3 className="text-lg font-black text-[#1A202C]">{TEACHERS.teacher_amaka.name}</h3>
                <p className="text-xs font-bold text-amber-700">{TEACHERS.teacher_amaka.title}</p>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed line-clamp-3">
                "{TEACHERS.teacher_amaka.tagline}"
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                <span className="text-[10px] font-bold bg-white text-gray-700 px-2 py-0.5 rounded-lg border border-amber-200">
                  ✨ Math Lead
                </span>
                <span className="text-[10px] font-bold bg-white text-gray-700 px-2 py-0.5 rounded-lg border border-amber-200">
                  🎙️ Melodic
                </span>
              </div>
            </div>
          </div>

          {/* Teacher Tunde Card */}
          <div
            onClick={() => handleTeacherChange('teacher_tunde')}
            className={`rounded-3xl p-5 sm:p-6 border-2 transition-all cursor-pointer flex flex-col items-center sm:items-start gap-4 relative overflow-hidden ${
              pupil.selectedTeacherId === 'teacher_tunde'
                ? 'bg-teal-50/80 border-teal-600 ring-4 ring-teal-200 shadow-md'
                : 'bg-[#FDFCF0] border-[#E2E8F0] hover:border-teal-300 hover:shadow-sm'
            }`}
          >
            {pupil.selectedTeacherId === 'teacher_tunde' && (
              <div className="absolute top-3 right-3 bg-teal-700 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Active Teacher</span>
              </div>
            )}

            {/* Teacher Tunde Portrait Photo */}
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden shadow-md border-3 border-teal-400 shrink-0 bg-teal-100 self-center sm:self-start">
              <img
                src={TEACHERS.teacher_tunde.avatarUrl}
                alt={TEACHERS.teacher_tunde.name}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div>
                <h3 className="text-lg font-black text-[#1A202C]">{TEACHERS.teacher_tunde.name}</h3>
                <p className="text-xs font-bold text-teal-700">{TEACHERS.teacher_tunde.title}</p>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed line-clamp-3">
                "{TEACHERS.teacher_tunde.tagline}"
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                <span className="text-[10px] font-bold bg-white text-gray-700 px-2 py-0.5 rounded-lg border border-teal-200">
                  🌿 Literacy
                </span>
                <span className="text-[10px] font-bold bg-white text-gray-700 px-2 py-0.5 rounded-lg border border-teal-200">
                  🎙️ Calm Baritone
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authentic Nigerian Concrete Teaching Aids Showcase */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E2E8F0] shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-1">
              <span>🥖 🍊 💵</span>
              <span>Concrete Everyday Nigerian Teaching Aids</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1A202C] tracking-tight">
              Real-World Nigerian Learning Objects
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              We anchor every math and literacy concept in familiar Nigerian daily life before moving to abstract equations.
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
            NERDC Concrete Method
          </span>
        </div>

        {/* Real Photo Aid Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Sweet Oranges */}
          <div className="bg-[#FDFCF0] rounded-2xl p-3 border-2 border-[#E2E8F0] hover:border-amber-400 transition-all group flex flex-col justify-between">
            <div className="w-full h-28 sm:h-32 rounded-xl overflow-hidden shadow-xs border border-amber-200 mb-2.5 bg-amber-50">
              <img
                src="/images/teaching-aids/oranges.jpg"
                alt="Nigerian Sweet Oranges in Basket"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-black text-[#1A202C]">Sweet Market Oranges</div>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">Bodija / Mile 12 counting & addition</p>
            </div>
          </div>

          {/* Agege Bread */}
          <div className="bg-[#FDFCF0] rounded-2xl p-3 border-2 border-[#E2E8F0] hover:border-amber-400 transition-all group flex flex-col justify-between">
            <div className="w-full h-28 sm:h-32 rounded-xl overflow-hidden shadow-xs border border-amber-200 mb-2.5 bg-amber-50">
              <img
                src="/images/teaching-aids/agege-bread.jpg"
                alt="Nigerian Agege Bread Loaf"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-black text-[#1A202C]">Fresh Agege Bread</div>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">Fractions, sharing & halves/quarters</p>
            </div>
          </div>

          {/* Naira Notes */}
          <div className="bg-[#FDFCF0] rounded-2xl p-3 border-2 border-[#E2E8F0] hover:border-emerald-400 transition-all group flex flex-col justify-between">
            <div className="w-full h-28 sm:h-32 rounded-xl overflow-hidden shadow-xs border border-emerald-200 mb-2.5 bg-emerald-50">
              <img
                src="/images/teaching-aids/naira-notes.jpg"
                alt="Nigerian Naira Currency Notes"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-black text-[#1A202C]">Nigerian Naira Notes</div>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">₦50, ₦100, ₦200 shopping & money</p>
            </div>
          </div>

          {/* Nigerian Classroom & Study Table */}
          <div className="bg-[#FDFCF0] rounded-2xl p-3 border-2 border-[#E2E8F0] hover:border-blue-400 transition-all group flex flex-col justify-between">
            <div className="w-full h-28 sm:h-32 rounded-xl overflow-hidden shadow-xs border border-blue-200 mb-2.5 bg-blue-50">
              <img
                src="/images/nigerian-classroom.jpg"
                alt="Nigerian Primary Classroom"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-black text-[#1A202C]">Classroom & Study Mat</div>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">Quiet focus & board lessons</p>
            </div>
          </div>
        </div>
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

          <div className="flex items-center gap-2 flex-wrap">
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

            {onBrowseCurriculum && (
              <button
                onClick={onBrowseCurriculum}
                className="flex items-center gap-1.5 px-4 py-3 rounded-2xl text-xs font-black bg-white hover:bg-gray-50 text-[#008751] border-2 border-[#008751] transition-all cursor-pointer shadow-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Browse All Curriculum</span>
              </button>
            )}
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
