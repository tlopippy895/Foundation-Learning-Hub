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
} from 'lucide-react';
import { Pupil, PupilProgress, Lesson, ClassLevel, LearningSupportLevel } from '../../types';
import { generateParentReport, createPupil } from '../../services/api';
import { speechService } from '../../services/speech';

interface ParentDashboardProps {
  pupils: Pupil[];
  selectedPupil: Pupil;
  onSelectPupil: (pupil: Pupil) => void;
  onPupilAdded: (pupil: Pupil) => void;
  progress: PupilProgress[];
  lessons: Lesson[];
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  pupils,
  selectedPupil,
  onSelectPupil,
  onPupilAdded,
  progress,
  lessons,
}) => {
  const [isAddingChild, setIsAddingChild] = useState<boolean>(false);
  const [newChildName, setNewChildName] = useState<string>('');
  const [newChildAge, setNewChildAge] = useState<number>(6);
  const [newChildClass, setNewChildClass] = useState<ClassLevel>('Primary 1');
  const [newChildLevel, setNewChildLevel] = useState<LearningSupportLevel>('Needs Extra Support');
  const [newChildTeacher, setNewChildTeacher] = useState<'teacher_amaka' | 'teacher_tunde'>('teacher_amaka');

  // AI Parent Report State
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [generatedReportText, setGeneratedReportText] = useState<string | null>(null);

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
    });

    onPupilAdded(created);
    setIsAddingChild(false);
    setNewChildName('');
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
        <div className="flex items-center gap-3">
          <span className="p-3 bg-[#FEF3C7] text-[#92400E] rounded-2xl border border-[#FDE68A]">
            <Users className="w-6 h-6" />
          </span>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#1A202C]">Parent Monitoring Dashboard</h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Track lesson mastery, curriculum pace, and receive actionable home coaching guidance.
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

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs font-black text-[#2D3748]">Preferred AI Teacher:</span>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2D3748] cursor-pointer">
                <input
                  type="radio"
                  name="teacher"
                  checked={newChildTeacher === 'teacher_amaka'}
                  onChange={() => setNewChildTeacher('teacher_amaka')}
                />
                Teacher Amaka (Warm & Motherly)
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2D3748] cursor-pointer">
                <input
                  type="radio"
                  name="teacher"
                  checked={newChildTeacher === 'teacher_tunde'}
                  onChange={() => setNewChildTeacher('teacher_tunde')}
                />
                Teacher Tunde (Calm & Methodical)
              </label>
            </div>

            <button
              type="submit"
              className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-3 rounded-2xl text-xs shadow-md cursor-pointer transition-all"
            >
              Save & Start Lessons
            </button>
          </div>
        </form>
      )}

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

        <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Learning Support</span>
            <div className="text-sm font-black text-[#1A202C] mt-1">{selectedPupil.learningLevel}</div>
          </div>
          <span className="text-[11px] text-gray-500 font-medium">Philosophy: "Mastery Before Speed"</span>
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
      </div>
    </div>
  );
};
