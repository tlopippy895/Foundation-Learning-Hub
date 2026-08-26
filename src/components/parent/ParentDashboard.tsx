import React, { useState } from 'react';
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
} from 'lucide-react';
import { Pupil, PupilProgress, Lesson, ClassLevel, LearningSupportLevel, TeacherId, VoicePattern } from '../../types';
import { TEACHERS } from '../../data/teachers';
import { generateParentReport, createPupil } from '../../services/api';
import { speechService } from '../../services/speech';

interface ParentDashboardProps {
  pupils: Pupil[];
  selectedPupil: Pupil;
  onSelectPupil: (pupil: Pupil) => void;
  onPupilAdded: (pupil: Pupil) => void;
  onUpdateVoicePattern?: (pattern: VoicePattern) => void;
  onUpdateTeacher?: (teacherId: TeacherId) => void;
  progress: PupilProgress[];
  lessons: Lesson[];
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
}) => {
  const [isAddingChild, setIsAddingChild] = useState<boolean>(false);
  const [newChildName, setNewChildName] = useState<string>('');
  const [newChildAge, setNewChildAge] = useState<number>(6);
  const [newChildClass, setNewChildClass] = useState<ClassLevel>('Primary 1');
  const [newChildLevel, setNewChildLevel] = useState<LearningSupportLevel>('Needs Extra Support');
  const [newChildTeacher, setNewChildTeacher] = useState<TeacherId>('teacher_funmi');
  const [newChildVoicePattern, setNewChildVoicePattern] = useState<VoicePattern>('nigerian');

  // Audio testing state
  const [testingVoiceType, setTestingVoiceType] = useState<VoicePattern | null>(null);
  const [voiceChangeNotice, setVoiceChangeNotice] = useState<string | null>(null);

  // AI Parent Report State
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [generatedReportText, setGeneratedReportText] = useState<string | null>(null);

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
      `Voice pattern set to ${pattern === 'nigerian' ? 'Real Nigerian Voice 🇳🇬' : 'Phonics Voice 🔤'} for ${selectedPupil.name}`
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
              src="/images/pupil-learning.jpg"
              alt="Nigerian Primary Pupil"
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
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0]">
            {pupils.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  onSelectPupil(p);
                  setGeneratedReportText(null);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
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
            className="bg-[#008751] hover:bg-[#065F46] text-white px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 shadow-xs cursor-pointer transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Child</span>
          </button>
        </div>
      </div>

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
                <option value="Primary 1">Primary 1</option>
                <option value="Primary 2">Primary 2</option>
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
            <span className="block text-xs font-black text-[#2D3748] uppercase tracking-wider">
              Choose Voice Pattern & Pronunciation Mode:
            </span>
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
                      <div className="text-xs font-black text-[#1A202C]">Real Nigerian Voice</div>
                      <div className="text-[10px] text-emerald-800 font-bold">Warm, maternal Nigerian classroom accent</div>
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
                      <div className="text-xs font-black text-[#1A202C]">Phonics Voice</div>
                      <div className="text-[10px] text-indigo-800 font-bold">Crisp RP phoneme sounds & reading precision</div>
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

      {/* PARENT VOICE PATTERN & PRONUNCIATION CONTROLS (Parent Decision & Right to Change Anytime) */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#008751] flex items-center justify-center font-black">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black text-[#1A202C]">Teacher Voice Pattern & Pronunciation Mode</h2>
                <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                  Parent Decision
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Choose how your child's teacher speaks during lessons. You can test both voices below and change your preference at any time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#F8FAFC] px-3 py-1.5 rounded-2xl border border-[#E2E8F0]">
            <span className="text-[11px] font-bold text-gray-500">Active Mode for {selectedPupil.name}:</span>
            <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
              currentVoicePattern === 'nigerian'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-indigo-100 text-indigo-800'
            }`}>
              {currentVoicePattern === 'nigerian' ? '🇳🇬 Real Nigerian Voice' : '🔤 Phonics Voice'}
            </span>
          </div>
        </div>

        {/* Dual Voice Pattern Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. REAL NIGERIAN VOICE */}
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
                    <h3 className="text-sm font-black text-[#1A202C]">Real Nigerian Voice</h3>
                    <span className="text-[10px] font-bold text-[#008751] uppercase tracking-wider">
                      Cultural Cadence & Classroom Warmth
                    </span>
                  </div>
                </div>

                {currentVoicePattern === 'nigerian' && (
                  <span className="bg-[#008751] text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> Active Voice
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Authentic, maternal, and reassuring Nigerian accent with encouraging classroom expressions (<span className="italic font-semibold text-emerald-800">"Ehen!", "Oya, let us count together"</span>). Warmly relatable and builds deep learning confidence.
              </p>

              <div className="bg-white/80 p-3 rounded-2xl border border-emerald-200/80 text-[11px] text-emerald-900 font-medium">
                <span className="font-bold block text-[10px] uppercase tracking-wider text-emerald-800">Ideal For:</span>
                Daily home lesson engagement, math concept explanations, revision sessions, and relatable encouragement.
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
                    <span>Stop Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-emerald-800" />
                    <span>Hear Nigerian Voice</span>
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
                {currentVoicePattern === 'nigerian' ? 'Selected for Lessons' : 'Select Nigerian Voice'}
              </button>
            </div>
          </div>

          {/* 2. PHONICS VOICE */}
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
                    <h3 className="text-sm font-black text-[#1A202C]">Phonics Voice</h3>
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider">
                      Crystal-Clear Received Pronunciation (RP)
                    </span>
                  </div>
                </div>

                {currentVoicePattern === 'phonics' && (
                  <span className="bg-indigo-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> Active Voice
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Methodical British English Received Pronunciation (RP) designed specifically for pure phoneme isolation, clear vowel articulation, consonant blending, and international reading diction.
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
                    <span>Stop Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-indigo-800" />
                    <span>Hear Phonics Voice</span>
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
                {currentVoicePattern === 'phonics' ? 'Selected for Lessons' : 'Select Phonics Voice'}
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
              <span className="text-[10px] font-bold text-gray-600">
                {currentVoicePattern === 'nigerian' ? '🇳🇬 Nigerian Voice' : '🔤 Phonics Voice'}
              </span>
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
  );
};
