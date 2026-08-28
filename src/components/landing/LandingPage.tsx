import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  BookOpen,
  Users,
  Award,
  Clock,
  CheckCircle2,
  ChevronRight,
  Volume2,
  VolumeX,
  ShieldCheck,
  Zap,
  ArrowRight,
  Star,
  Play,
  RotateCcw,
  Layers,
  Heart,
  Smile,
  Target,
  FileText,
  CreditCard,
} from 'lucide-react';
import { TEACHERS } from '../../data/teachers';
import { NIGERIAN_CURRICULUM_SUBJECTS, PRIMARY_CLASS_LEVELS } from '../../data/curriculumCatalog';
import { speechService } from '../../services/speech';
import { TeacherId } from '../../types';

interface LandingPageProps {
  onStartPupilDemo: () => void;
  onOpenParentLogin: () => void;
  onOpenParentRegister: () => void;
  onOpenAdminHub: () => void;
  onOpenPricing: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartPupilDemo,
  onOpenParentLogin,
  onOpenParentRegister,
  onOpenAdminHub,
  onOpenPricing,
}) => {
  const [activeTeacherPreview, setActiveTeacherPreview] = useState<TeacherId>('teacher_funmi');
  const [selectedClassTab, setSelectedClassTab] = useState<string>('Primary 1');
  const [speakingTeacherId, setSpeakingTeacherId] = useState<TeacherId | null>(null);
  const [teacherPreviewTones, setTeacherPreviewTones] = useState<Record<TeacherId, VoicePattern>>({
    teacher_funmi: 'nigerian',
    teacher_amaka: 'nigerian',
    teacher_tunde: 'nigerian',
  });

  // Subscribe to speech controller state
  useEffect(() => {
    const unsub = speechService.subscribe((state) => {
      if (state.isSpeaking) {
        setSpeakingTeacherId(state.teacherId);
      } else {
        setSpeakingTeacherId(null);
      }
    });
    return () => unsub();
  }, []);

  const playTeacherSample = (teacherId: TeacherId, forcedPattern?: VoicePattern) => {
    const pattern = forcedPattern || teacherPreviewTones[teacherId] || 'nigerian';
    if (speakingTeacherId === teacherId) {
      speechService.stop();
      return;
    }

    setActiveTeacherPreview(teacherId);
    const teacher = TEACHERS[teacherId];
    const script =
      pattern === 'phonics'
        ? teacher.phonicsPattern?.sampleScript || teacher.introduction
        : teacher.nigerianPattern?.sampleScript || teacher.introduction;

    const pitch =
      pattern === 'phonics'
        ? teacher.phonicsPattern?.pitch || teacher.voicePitch
        : teacher.nigerianPattern?.pitch || teacher.voicePitch;

    const rate =
      pattern === 'phonics'
        ? teacher.phonicsPattern?.rate || teacher.voiceRate
        : teacher.nigerianPattern?.rate || teacher.voiceRate;

    speechService.speak(script, {
      teacherId,
      voicePattern: pattern,
      gender: teacher.voiceGender,
      pitch,
      rate,
      onStart: () => setSpeakingTeacherId(teacherId),
      onEnd: () => setSpeakingTeacherId(null),
      onError: () => setSpeakingTeacherId(null),
    });
  };

  return (
    <div className="min-h-screen bg-[#E3F2FD] text-[#2D3748] antialiased">
      {/* 1. TOP NATIONAL CURRICULUM BANNER */}
      <div className="bg-[#008751] text-white px-4 py-2 text-center text-xs font-bold tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-[#FFD54F]" />
        <span>BRIGHTLY HOME LESSON • 100% NERDC Nigerian Primary Curriculum Aligned (Primary 1 to 6)</span>
      </div>

      {/* 2. HEADER NAVIGATION */}
      <header className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl overflow-hidden shadow-md border-2 border-emerald-400/40 bg-white p-1 flex items-center justify-center shrink-0">
            <img
              src="/images/logo.png"
              alt="Brightly Home Lesson Logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-lg sm:text-2xl font-black text-[#008751] tracking-tight">BRIGHTLY</span>
              <span className="text-lg sm:text-2xl font-black text-[#D97706] tracking-tight">HOME LESSON</span>
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-emerald-900 tracking-wide">
              Learn. Understand. Practise. Master.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenParentLogin}
            className="px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold text-emerald-900 hover:bg-white/60 transition-all cursor-pointer"
          >
            Parent Sign In
          </button>
          <button
            onClick={onOpenParentRegister}
            className="px-4 sm:px-5 py-2.5 rounded-2xl bg-[#008751] hover:bg-[#006038] text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105"
          >
            <span>Register Free</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-16 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD54F]/40 border border-[#FFD54F] text-[#92400E] text-xs font-black tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>THE FOUNDATION LEARNING BREAKTHROUGH</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1A202C] leading-tight tracking-tight">
              Helping your child <span className="text-[#008751] underline decoration-[#FFD54F] decoration-4">understand</span> what they learn in school.
            </h1>

            <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed max-w-2xl">
              One 45-minute lesson at a time. Designed specifically for Nigerian primary pupils (Primary 1 to 6) with patient AI teachers, concrete everyday Nigerian teaching aids, and zero-shame mastery learning.
            </p>

            {/* Core Philosophy Badge */}
            <div className="p-4 rounded-3xl bg-white/90 border-2 border-emerald-500/30 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#008751] flex items-center justify-center shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-black text-[#008751] uppercase tracking-wider">
                  Our Core Philosophy
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#1A202C]">
                  "Teach for Mastery Before Speed."
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onStartPupilDemo}
                className="px-6 py-4 rounded-3xl bg-[#008751] hover:bg-[#006038] text-white font-black text-base shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Start Lesson Now (Pupil View)</span>
              </button>

              <button
                onClick={onOpenParentRegister}
                className="px-6 py-4 rounded-3xl bg-white hover:bg-gray-50 text-[#008751] font-black text-base border-2 border-[#008751] shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <Users className="w-5 h-5" />
                <span>Parent Dashboard Access</span>
              </button>
            </div>

            {/* Credo Micro-Badges */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-black text-gray-700">
              <div className="p-2 rounded-2xl bg-white/70 border border-blue-200">🌱 Learn at your pace</div>
              <div className="p-2 rounded-2xl bg-white/70 border border-blue-200">🔁 Try again safely</div>
              <div className="p-2 rounded-2xl bg-white/70 border border-blue-200">🙋🏾 Ask questions</div>
              <div className="p-2 rounded-2xl bg-white/70 border border-blue-200">⭐ Master it</div>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-3 border-emerald-500 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-sm shrink-0">
                    <img
                      src={TEACHERS.teacher_funmi.avatarUrl}
                      alt="Teacher Funmi"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-black text-[#1A202C]">Teacher Funmi</div>
                    <div className="text-[11px] font-bold text-[#008751]">Lead NERDC Mastery Specialist</div>
                  </div>
                </div>

                <span className="text-[10px] font-black bg-[#A5D6A7] text-emerald-900 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Live Classroom
                </span>
              </div>

              {/* Sample Whiteboard Screen */}
              <div className="bg-[#1A202C] text-white p-5 rounded-2xl space-y-3 font-mono text-xs shadow-inner">
                <div className="text-amber-300 font-bold flex items-center justify-between">
                  <span>📐 MATHEMATICS • PRIMARY 1</span>
                  <span>45 Mins</span>
                </div>
                <div className="text-emerald-300 text-sm font-black">Topic: Place Value (Tens & Units)</div>
                <p className="text-gray-300 text-[11px] leading-relaxed font-sans">
                  "If Chidi has 14 mangoes from the market, we bundle 10 mangoes together to make <strong className="text-amber-300">1 Ten</strong>, leaving <strong className="text-amber-300">4 Units</strong>."
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <div className="px-3 py-1 rounded-lg bg-emerald-700/60 border border-emerald-500 text-[11px] font-bold">
                    1 Ten + 4 Units = 14
                  </div>
                </div>
              </div>

              {/* Speech Voice Button */}
              <div className="flex items-center justify-between bg-emerald-50 p-3 rounded-2xl border border-emerald-200">
                <div className="text-xs font-bold text-emerald-900 flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Hear Teacher Funmi's patient voice:</span>
                </div>
                <button
                  onClick={() => playTeacherSample('teacher_funmi')}
                  className="px-3 py-1.5 bg-[#008751] hover:bg-[#006038] text-white font-black text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Listen</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-center text-xs font-bold">
                <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-amber-900">
                  <div className="text-xl font-black text-amber-800">45 Mins</div>
                  <div>Structured Lesson</div>
                </div>
                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-900">
                  <div className="text-xl font-black text-emerald-800">Zero Shame</div>
                  <div>Gentle Retry Hints</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REALISTIC NIGERIAN TEACHERS SHOWCASE (Dual Tone Patterns) */}
      <section className="bg-white py-16 px-4 sm:px-8 border-y-2 border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-black text-[#008751] uppercase tracking-widest">
                Two Voice Patterns Available
              </span>
              <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">
                Parent Choice • Change Anytime
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A202C]">
              Meet Your Child's Dedicated AI Home Teachers
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Every teacher can speak in two distinct styles: the <strong>Nigerian Primary Teacher Tone</strong> (warm, maternal, and culturally grounded with Naira & market examples) or the <strong>Phonics Tone</strong> (crystal-clear Received Pronunciation for pure reading & sound isolation). <em>Parents pick the one they prefer for their child and can change it anytime.</em>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Teacher Funmi */}
            <div className="bg-[#FDFCF0] rounded-3xl p-6 border-2 border-emerald-500 shadow-md flex flex-col justify-between space-y-5 hover:shadow-xl transition-all">
              <div className="space-y-4">
                <div className="w-32 h-40 rounded-2xl overflow-hidden shadow-md border-3 border-emerald-500 mx-auto bg-emerald-100">
                  <img
                    src={TEACHERS.teacher_funmi.avatarUrl}
                    alt="Teacher Funmi"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-black text-[#1A202C]">{TEACHERS.teacher_funmi.name}</h3>
                  <div className="text-xs font-extrabold text-[#008751]">{TEACHERS.teacher_funmi.title}</div>
                </div>
                <p className="text-xs text-gray-600 font-medium text-center leading-relaxed">
                  "{TEACHERS.teacher_funmi.tagline}"
                </p>

                {/* Tone Selector for Teacher Funmi */}
                <div className="p-2.5 bg-white/90 rounded-2xl border border-emerald-200 space-y-2">
                  <div className="text-[10px] font-black text-gray-600 uppercase tracking-wider text-center">
                    Sample Talking Style
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTeacherPreviewTones(prev => ({ ...prev, teacher_funmi: 'nigerian' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        teacherPreviewTones.teacher_funmi === 'nigerian'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>🇳🇬</span>
                      <span>Nigerian Tone</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTeacherPreviewTones(prev => ({ ...prev, teacher_funmi: 'phonics' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        teacherPreviewTones.teacher_funmi === 'phonics'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>🔤</span>
                      <span>Phonics Tone</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-500 italic text-center">
                    {teacherPreviewTones.teacher_funmi === 'nigerian'
                      ? 'Warm maternal Nigerian classroom accent with "Ehen!" & everyday examples'
                      : 'Crisp British RP phoneme isolation & clear vowel sounds'}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => playTeacherSample('teacher_funmi')}
                  className={`w-full py-2.5 font-bold text-xs rounded-xl border flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                    speakingTeacherId === 'teacher_funmi'
                      ? 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}
                >
                  {speakingTeacherId === 'teacher_funmi' ? (
                    <>
                      <VolumeX className="w-4 h-4 text-white" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-emerald-700" />
                      <span>
                        Hear {teacherPreviewTones.teacher_funmi === 'nigerian' ? 'Nigerian Tone' : 'Phonics Tone'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Teacher Amaka */}
            <div className="bg-[#FDFCF0] rounded-3xl p-6 border-2 border-amber-500 shadow-md flex flex-col justify-between space-y-5 hover:shadow-xl transition-all">
              <div className="space-y-4">
                <div className="w-32 h-40 rounded-2xl overflow-hidden shadow-md border-3 border-amber-500 mx-auto bg-amber-100">
                  <img
                    src={TEACHERS.teacher_amaka.avatarUrl}
                    alt="Teacher Amaka"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-black text-[#1A202C]">{TEACHERS.teacher_amaka.name}</h3>
                  <div className="text-xs font-extrabold text-amber-700">{TEACHERS.teacher_amaka.title}</div>
                </div>
                <p className="text-xs text-gray-600 font-medium text-center leading-relaxed">
                  "{TEACHERS.teacher_amaka.tagline}"
                </p>

                {/* Tone Selector for Teacher Amaka */}
                <div className="p-2.5 bg-white/90 rounded-2xl border border-amber-200 space-y-2">
                  <div className="text-[10px] font-black text-gray-600 uppercase tracking-wider text-center">
                    Sample Talking Style
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTeacherPreviewTones(prev => ({ ...prev, teacher_amaka: 'nigerian' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        teacherPreviewTones.teacher_amaka === 'nigerian'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>🇳🇬</span>
                      <span>Nigerian Tone</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTeacherPreviewTones(prev => ({ ...prev, teacher_amaka: 'phonics' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        teacherPreviewTones.teacher_amaka === 'phonics'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>🔤</span>
                      <span>Phonics Tone</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-500 italic text-center">
                    {teacherPreviewTones.teacher_amaka === 'nigerian'
                      ? 'Energetic, motherly math cadence with "Kedu!" and number celebrations'
                      : 'Structured rhythmic enunciation with crisp consonant endings'}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => playTeacherSample('teacher_amaka')}
                  className={`w-full py-2.5 font-bold text-xs rounded-xl border flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                    speakingTeacherId === 'teacher_amaka'
                      ? 'bg-amber-600 text-white border-amber-700 ring-2 ring-amber-300'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300'
                  }`}
                >
                  {speakingTeacherId === 'teacher_amaka' ? (
                    <>
                      <VolumeX className="w-4 h-4 text-white" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-amber-700" />
                      <span>
                        Hear {teacherPreviewTones.teacher_amaka === 'nigerian' ? 'Nigerian Tone' : 'Phonics Tone'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Teacher Tunde */}
            <div className="bg-[#FDFCF0] rounded-3xl p-6 border-2 border-teal-600 shadow-md flex flex-col justify-between space-y-5 hover:shadow-xl transition-all">
              <div className="space-y-4">
                <div className="w-32 h-40 rounded-2xl overflow-hidden shadow-md border-3 border-teal-500 mx-auto bg-teal-100">
                  <img
                    src={TEACHERS.teacher_tunde.avatarUrl}
                    alt="Teacher Tunde"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-black text-[#1A202C]">{TEACHERS.teacher_tunde.name}</h3>
                  <div className="text-xs font-extrabold text-teal-800">{TEACHERS.teacher_tunde.title}</div>
                </div>
                <p className="text-xs text-gray-600 font-medium text-center leading-relaxed">
                  "{TEACHERS.teacher_tunde.tagline}"
                </p>

                {/* Tone Selector for Teacher Tunde */}
                <div className="p-2.5 bg-white/90 rounded-2xl border border-teal-200 space-y-2">
                  <div className="text-[10px] font-black text-gray-600 uppercase tracking-wider text-center">
                    Sample Talking Style
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTeacherPreviewTones(prev => ({ ...prev, teacher_tunde: 'nigerian' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        teacherPreviewTones.teacher_tunde === 'nigerian'
                          ? 'bg-teal-700 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>🇳🇬</span>
                      <span>Nigerian Tone</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTeacherPreviewTones(prev => ({ ...prev, teacher_tunde: 'phonics' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        teacherPreviewTones.teacher_tunde === 'phonics'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>🔤</span>
                      <span>Phonics Tone</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-500 italic text-center">
                    {teacherPreviewTones.teacher_tunde === 'nigerian'
                      ? 'Calm baritone Nigerian male teacher voice with "Bawo ni" & steady mastery'
                      : 'Resonant British phonics modeling with clear word family endings'}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => playTeacherSample('teacher_tunde')}
                  className={`w-full py-2.5 font-bold text-xs rounded-xl border flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                    speakingTeacherId === 'teacher_tunde'
                      ? 'bg-teal-700 text-white border-teal-800 ring-2 ring-teal-300'
                      : 'bg-teal-50 hover:bg-teal-100 text-teal-800 border-teal-300'
                  }`}
                >
                  {speakingTeacherId === 'teacher_tunde' ? (
                    <>
                      <VolumeX className="w-4 h-4 text-white" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-teal-700" />
                      <span>
                        Hear {teacherPreviewTones.teacher_tunde === 'nigerian' ? 'Nigerian Tone' : 'Phonics Tone'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 45-MINUTE 14-STEP MASTERY LESSON STRUCTURE */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-black text-[#008751] uppercase tracking-widest">
            Structured Pedagogical Flow
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A202C]">
            Inside a 45-Minute Brightly Home Lesson
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            We follow a rigorous 14-step mastery cycle grouped into 6 standard phases to guarantee that every pupil progresses with high confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border-2 border-emerald-500/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-[#008751] bg-emerald-50 px-2.5 py-1 rounded-lg">
                Phase 1 (5 mins)
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <h3 className="text-lg font-black text-[#1A202C]">1. Welcome & Previous Knowledge Check</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Warm greeting from your Nigerian teacher, reviewing previous lesson ideas with a friendly confidence builder.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-amber-500/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                Phase 2 (5 mins)
              </span>
              <BookOpen className="w-4 h-4 text-amber-600" />
            </div>
            <h3 className="text-lg font-black text-[#1A202C]">2. Introduction & Real Nigerian Context</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Connecting new topics to everyday Nigerian life—counting mangoes, sharing oranges, buying goods with Naira notes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-emerald-500/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">
                Phase 3 (15 mins)
              </span>
              <Layers className="w-4 h-4 text-emerald-600" />
            </div>
            <h3 className="text-lg font-black text-[#1A202C]">3. Deep Explanation & Teaching Aids</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Interactive whiteboard demonstration with digital concrete teaching aids (fraction bars, place-value counters, phonics blenders).
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-blue-500/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
                Phase 4 (10 mins)
              </span>
              <Zap className="w-4 h-4 text-blue-600" />
            </div>
            <h3 className="text-lg font-black text-[#1A202C]">4. Guided Practice & Pupil Practice</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Step-by-step problem solving. If the pupil makes an error, the AI teacher gives a gentle hint and retries without shaming.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-purple-500/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg">
                Phase 5 (5 mins)
              </span>
              <CheckCircle2 className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-lg font-black text-[#1A202C]">5. Understanding & Continuous Assessment</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              3 to 5 formative questions checking true conceptual retention. Identifies specific learning gaps.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-emerald-600/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg">
                Phase 6 (5 mins)
              </span>
              <FileText className="w-4 h-4 text-emerald-700" />
            </div>
            <h3 className="text-lg font-black text-[#1A202C]">6. Remedial Summary & Parent Diagnostic</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Awards gold stars, provides weekend offline home practice tips, and automatically updates the Parent Dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* 6. NERDC CURRICULUM BROWSER (PRIMARY 1 TO 6) */}
      <section className="bg-white py-16 px-4 sm:px-8 border-y-2 border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="text-xs font-black text-[#008751] uppercase tracking-widest">
                Complete National Syllabus
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                NERDC-REV-2025 • Active
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A202C]">
              Comprehensive NERDC Curriculum Matrix
            </h2>
            <p className="text-sm text-gray-600 font-medium">
              Covering Mathematics, English Language, Basic Science & Technology, Social Studies, and Creative Art across all primary grades.
            </p>
          </div>

          {/* Class Level Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {PRIMARY_CLASS_LEVELS.map((c) => (
              <button
                key={c.level}
                onClick={() => setSelectedClassTab(c.level)}
                className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  selectedClassTab === c.level
                    ? 'bg-[#008751] text-white shadow-md'
                    : 'bg-[#EDF2F7] text-gray-700 hover:bg-[#E2E8F0]'
                }`}
              >
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                  selectedClassTab === c.level ? 'bg-white/20 text-white' : 'bg-gray-300 text-gray-800'
                }`}>
                  {c.code}
                </span>
                <span>{c.level}</span>
                <span className="text-[10px] font-normal opacity-80 hidden sm:inline">({c.ageRange})</span>
              </button>
            ))}
          </div>

          {/* Subjects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NIGERIAN_CURRICULUM_SUBJECTS.map((sub) => (
              <div
                key={sub.name}
                className="group p-5 rounded-3xl border-2 border-[#E2E8F0] hover:border-emerald-500 bg-white hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#008751] flex items-center justify-center text-2xl border border-emerald-200 group-hover:scale-105 transition-transform">
                      {sub.icon}
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                      {sub.code}
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-[#1A202C] group-hover:text-[#008751] transition-colors">
                    {sub.name}
                  </h4>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed mt-1.5">
                    {sub.description}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-[10px] font-bold text-gray-500">
                    <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">Curriculum:</span>
                    <span>{sub.topicsCount} Topics (Terms 1–3)</span>
                  </div>

                  {/* Concrete Teaching Aids Preview */}
                  <div className="flex flex-wrap gap-1">
                    {sub.concreteAids.slice(0, 3).map((aid) => (
                      <span
                        key={aid}
                        className="text-[9px] font-bold bg-[#F0FDF4] text-emerald-900 border border-emerald-200 px-2 py-0.5 rounded-md"
                      >
                        {aid}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARENT DIAGNOSTIC & HOME COACHING VALUE */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-[#008751] to-[#006038] rounded-3xl p-8 sm:p-12 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-black text-amber-300 uppercase tracking-widest">
              Actionable Parent Partnership
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight text-white">
              Weekly AI Diagnostic Reports with Simple Nigerian Household Tips
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base font-medium leading-relaxed">
              No more guessing if your child is following in school. Receive instant breakdown of what concepts they mastered, where they experienced hesitation, and simple 5-minute offline activities using kitchen beans, oranges, and Naira notes.
            </p>

            <div className="space-y-2 text-xs sm:text-sm font-bold text-emerald-50">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Instant WhatsApp-ready weekly summary cards</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Exact learning gap identification (e.g., regrouping vs place-value)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Multi-child tracking on a single family dashboard</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenParentRegister}
                className="px-6 py-3.5 bg-[#FFD54F] hover:bg-[#FCD34D] text-[#92400E] font-black text-sm rounded-2xl shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Create Free Parent Account</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sample Diagnostic Report Preview */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 text-[#2D3748] shadow-2xl space-y-4 border-2 border-emerald-400">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <div className="text-xs font-black text-[#008751]">SAMPLE REPORT: TUNDE (PRI 2)</div>
                <div className="text-[10px] text-gray-500 font-bold">Subject: Mathematics • Place Value</div>
              </div>
              <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                85% Mastered
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <strong className="text-emerald-900 block font-black">Strength:</strong>
                <span className="text-gray-700">Understands grouping 10 units into 1 bundle of Ten.</span>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <strong className="text-amber-900 block font-black">Home Coaching Tip:</strong>
                <span className="text-gray-700">
                  During dinner prep, ask Tunde to count 14 dry beans by creating 1 pile of 10 and 4 single beans.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. REAL NIGERIAN FAMILIES & PUPILS TESTIMONIALS */}
      <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-black text-[#008751] uppercase tracking-widest">
            Loved Across Nigerian Homes
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A202C]">
            Real Nigerian Parents & Pupils Sharing Their Breakthroughs
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            From Lagos to Abuja, Enugu, Port Harcourt, and Ibadan—see how our patient AI teachers and concrete aids transform primary education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial 1 - Mrs. Adeyemi & Amina (Lagos) */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-500/30 shadow-md flex flex-col justify-between space-y-5 hover:shadow-xl transition-all">
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium italic">
                "My daughter Amina used to cry whenever math homework came up. With Teacher Amaka using sweet oranges and Agege bread to explain division and fractions, she now runs to do her 45-minute lesson every evening without me shouting!"
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-xs border-2 border-emerald-500 shrink-0 bg-emerald-50">
                <img
                  src="/images/parents/parent-adeyemi.jpg"
                  alt="Mrs. Adeyemi"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-sm font-black text-[#1A202C]">Mrs. Funke Adeyemi</div>
                <div className="text-[11px] font-bold text-[#008751]">Mother of Amina (Primary 2, Lekki, Lagos)</div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 - Dr. Okon & Emeka (Abuja) */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-amber-500/30 shadow-md flex flex-col justify-between space-y-5 hover:shadow-xl transition-all">
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium italic">
                "The Phonics mode with Teacher Tunde is exceptional. Emeka is pronouncing consonant blends and reading storybooks fluently. The weekly diagnostic WhatsApp tip telling us to count Naira notes during weekend groceries is pure genius."
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-xs border-2 border-amber-500 shrink-0 bg-amber-50">
                <img
                  src="/images/parents/parent-okon.jpg"
                  alt="Mr. Okon"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-sm font-black text-[#1A202C]">Mr. Chukwuma Okon</div>
                <div className="text-[11px] font-bold text-[#D97706]">Father of Emeka (Primary 3, Garki, Abuja)</div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 - Mrs. Ibrahim & Zainab (Kano / Ibadan) */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-blue-500/30 shadow-md flex flex-col justify-between space-y-5 hover:shadow-xl transition-all">
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium italic">
                "What I love most is the zero-shame policy. When my child makes a mistake, Teacher Funmi gently says 'Try again, my dear' with helpful clues instead of rushing or judging. Her confidence has skyrocketed!"
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-xs border-2 border-blue-500 shrink-0 bg-blue-50">
                <img
                  src="/images/parents/parent-ibrahim.jpg"
                  alt="Mrs. Ibrahim"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-sm font-black text-[#1A202C]">Hajiya Maryam Ibrahim</div>
                <div className="text-[11px] font-bold text-blue-700">Mother of Zainab (Primary 1, Bodija, Ibadan)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Nigerian Pupils Learning Gallery */}
        <div className="bg-gradient-to-r from-emerald-50 via-[#FDFCF0] to-amber-50 rounded-3xl p-6 sm:p-8 border-2 border-[#E2E8F0] shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3 overflow-hidden">
                <img className="inline-block h-14 w-14 rounded-full ring-2 ring-white object-cover" src="/images/pupil-amina.jpg" alt="Nigerian pupil Amina" />
                <img className="inline-block h-14 w-14 rounded-full ring-2 ring-white object-cover" src="/images/pupil-emeka.jpg" alt="Nigerian pupil Emeka" />
                <img className="inline-block h-14 w-14 rounded-full ring-2 ring-white object-cover" src="/images/pupil-learning.jpg" alt="Nigerian pupil studying" />
              </div>
              <div>
                <h4 className="text-base font-black text-[#1A202C]">Over 12,000+ Nigerian Primary Pupils</h4>
                <p className="text-xs text-gray-600 font-medium">Mastering NERDC Math, English, and Science with joyful confidence.</p>
              </div>
            </div>

            <button
              onClick={onStartPupilDemo}
              className="px-5 py-3 rounded-2xl bg-[#008751] hover:bg-[#006038] text-white font-black text-xs shadow-md transition-all cursor-pointer flex items-center gap-2 hover:scale-105 shrink-0"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Experience Free Lesson</span>
            </button>
          </div>
        </div>
      </section>

      {/* 9. PRICING & SUBSCRIPTION SECTION */}
      <section className="bg-white py-16 px-4 sm:px-8 border-t-2 border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="text-xs font-black text-[#008751] uppercase tracking-widest">
              Simple, Affordable Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A202C]">
              Invest in Guaranteed Primary School Mastery
            </h2>
            <p className="text-sm text-gray-600 font-medium">
              Transparent Naira pricing with secure Paystack billing. Full access to all 3 AI Teachers and the entire NERDC syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Monthly */}
            <div className="bg-[#FDFCF0] p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#1A202C]">Monthly Plan</h3>
                <div>
                  <span className="text-3xl font-black text-[#008751]">₦4,500</span>
                  <span className="text-xs text-gray-500 font-bold"> / month</span>
                </div>
                <p className="text-xs text-gray-600">Great for getting started with personalized home lesson practice.</p>
                <div className="space-y-2 text-xs text-gray-700 pt-2 border-t border-gray-200">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> All Primary 1–6 Subjects</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Unlimited 45-Min Lessons</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Interactive Teaching Aids</div>
                </div>
              </div>
              <button
                onClick={onOpenPricing}
                className="w-full py-3 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-black text-xs transition-all cursor-pointer"
              >
                Choose Monthly
              </button>
            </div>

            {/* Termly (Recommended) */}
            <div className="bg-[#FDFCF0] p-6 rounded-3xl border-3 border-[#008751] ring-4 ring-emerald-200 shadow-xl flex flex-col justify-between space-y-6 relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
                MOST POPULAR • TERM PASS
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#1A202C]">Termly Mastery Plan</h3>
                <div>
                  <span className="text-3xl font-black text-[#008751]">₦12,500</span>
                  <span className="text-xs text-gray-500 font-bold"> / school term (4 months)</span>
                </div>
                <p className="text-xs text-gray-600">Complete curriculum coverage aligned with school terms.</p>
                <div className="space-y-2 text-xs text-gray-700 pt-2 border-t border-gray-200">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Up to 3 Pupil Profiles</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Weekly AI WhatsApp Reports</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Priority Homework Help</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Save 30% vs monthly</div>
                </div>
              </div>
              <button
                onClick={onOpenPricing}
                className="w-full py-3.5 rounded-2xl bg-[#008751] hover:bg-[#006038] text-white font-black text-xs shadow-md transition-all cursor-pointer"
              >
                Get Termly Plan (Paystack)
              </button>
            </div>

            {/* Annual */}
            <div className="bg-[#FDFCF0] p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#1A202C]">Full Academic Year</h3>
                <div>
                  <span className="text-3xl font-black text-[#008751]">₦32,000</span>
                  <span className="text-xs text-gray-500 font-bold"> / 12 months</span>
                </div>
                <p className="text-xs text-gray-600">Best long-term savings for full 3-term academic acceleration.</p>
                <div className="space-y-2 text-xs text-gray-700 pt-2 border-t border-gray-200">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Unlimited Pupils in Family</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Common Entrance Exam Prep</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" /> Dedicated Educational Support</div>
                </div>
              </div>
              <button
                onClick={onOpenPricing}
                className="w-full py-3 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-black text-xs transition-all cursor-pointer"
              >
                Choose Annual
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-[#1A202C] text-white py-12 px-4 sm:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-0.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo.png"
                  alt="Brightly Home Lesson Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black text-emerald-400">BRIGHTLY</span>
                <span className="text-xl font-black text-amber-400">HOME LESSON</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-medium">
              Empowering Nigerian primary school pupils through personalized, zero-shame mastery learning.
            </p>
            <div className="text-[11px] text-emerald-400 font-bold">
              "Teach for Mastery Before Speed."
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-3">Quick Roles</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button onClick={onStartPupilDemo} className="hover:text-amber-300 cursor-pointer">
                  Pupil Learning Studio
                </button>
              </li>
              <li>
                <button onClick={onOpenParentLogin} className="hover:text-amber-300 cursor-pointer">
                  Parent Portal & Reports
                </button>
              </li>
              <li>
                <button onClick={onOpenAdminHub} className="hover:text-amber-300 cursor-pointer">
                  Admin Curriculum Hub
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-3">Classes Supported</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>Primary 1 & 2 (Foundational Phonics & Numeracy)</li>
              <li>Primary 3 & 4 (Core Operations & Reading)</li>
              <li>Primary 5 & 6 (Common Entrance Preparation)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-3">Integration Status</h4>
            <div className="space-y-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>NERDC Standards: Live</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Paystack Gateway: Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>Gemini & Supabase: Configured</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <span>© {new Date().getFullYear()} Brightly Home Lesson • All Rights Reserved.</span>
          <span>Made for Nigerian Families with ❤️</span>
        </div>
      </footer>
    </div>
  );
};
