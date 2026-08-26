import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  ChevronRight,
  Play,
  CheckCircle2,
  Clock,
  RotateCcw,
  Search,
  Filter,
  ArrowLeft,
  Award,
} from 'lucide-react';
import { Pupil, Lesson, SubjectName, ClassLevel, PupilProgress, TermName } from '../../types';
import {
  NIGERIAN_CURRICULUM_SUBJECTS,
  PRIMARY_CLASS_LEVELS,
  SCHOOL_TERMS,
  CURRICULUM_CATALOG,
} from '../../data/curriculumCatalog';
import { INITIAL_LESSONS } from '../../data/curriculum';

interface SubjectLessonBrowserProps {
  pupil: Pupil;
  lessons: Lesson[];
  progress: PupilProgress[];
  onStartLesson: (lesson: Lesson, mode?: 'full' | 'practice') => void;
  onBackToHome: () => void;
}

export const SubjectLessonBrowser: React.FC<SubjectLessonBrowserProps> = ({
  pupil,
  lessons,
  progress,
  onStartLesson,
  onBackToHome,
}) => {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(pupil.classLevel);
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');
  const [selectedTerm, setSelectedTerm] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Combine full lessons with curriculum catalog summaries
  const filteredCatalog = CURRICULUM_CATALOG.filter(
    (c) =>
      c.classLevel === selectedClass &&
      c.subject === selectedSubject &&
      (c.term === selectedTerm || c.term === (selectedTerm === 1 ? 'First Term' : 'Second Term')) &&
      (searchQuery ? c.topic.toLowerCase().includes(searchQuery.toLowerCase()) : true)
  );

  const getLessonMastery = (lessonId: string) => {
    const prog = progress.find((p) => p.pupilId === pupil.id && p.lessonId === lessonId);
    return prog ? prog.masteryStatus : null;
  };

  const handleLaunch = (lessonId: string) => {
    // Find lesson in lessons array or fall back to template
    let targetLesson = lessons.find((l) => l.id === lessonId);
    if (!targetLesson) {
      targetLesson = INITIAL_LESSONS.find((l) => l.id === lessonId) || INITIAL_LESSONS[0];
    }
    onStartLesson(targetLesson, 'full');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
        <div>
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008751] hover:underline cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pupil Home</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1A202C]">
            NERDC Curriculum & Lesson Directory
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
            Browse and start 45-minute mastery lessons for Nigerian Primary 1 to 6.
          </p>
        </div>

        {/* Class Switcher */}
        <div className="flex items-center gap-2 bg-[#FDFCF0] p-1.5 rounded-2xl border border-emerald-300">
          <span className="text-xs font-bold text-gray-500 pl-2">Class:</span>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value as ClassLevel)}
            className="bg-white font-black text-xs sm:text-sm text-[#008751] py-1.5 px-3 rounded-xl border border-gray-200 focus:outline-none cursor-pointer"
          >
            {PRIMARY_CLASS_LEVELS.map((c) => (
              <option key={c.level} value={c.level}>
                {c.level}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Subject Bar */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        {NIGERIAN_CURRICULUM_SUBJECTS.map((sub) => {
          const isActive = selectedSubject === sub.name;
          return (
            <button
              key={sub.name}
              onClick={() => setSelectedSubject(sub.name)}
              className={`px-4 py-3 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 shrink-0 border-2 ${
                isActive
                  ? 'bg-[#008751] text-white border-emerald-600 shadow-md scale-[1.02]'
                  : 'bg-white text-gray-700 border-[#E2E8F0] hover:border-emerald-300'
              }`}
            >
              <span>{sub.icon}</span>
              <span>{sub.name}</span>
            </button>
          );
        })}
      </div>

      {/* Term & Search Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Term Tabs */}
        <div className="flex items-center bg-white p-1.5 rounded-2xl border border-[#E2E8F0] shadow-xs">
          {SCHOOL_TERMS.map((term) => (
            <button
              key={term.termNumber}
              onClick={() => setSelectedTerm(term.termNumber)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                selectedTerm === term.termNumber
                  ? 'bg-[#008751] text-white shadow-xs'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              {term.name}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search topic or skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-xs font-bold bg-white"
          />
        </div>
      </div>

      {/* Weekly Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCatalog.map((item) => {
          const mastery = getLessonMastery(item.lessonId);
          const isMastered = mastery === 'MASTERED';
          const isNeedsSupport = mastery === 'NEEDS_SUPPORT' || mastery === 'DEVELOPING';

          return (
            <div
              key={item.lessonId}
              className="bg-white rounded-3xl p-6 border-2 border-[#E2E8F0] hover:border-emerald-400 transition-all shadow-xs flex flex-col justify-between space-y-4 relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-[#008751] bg-emerald-50 px-2.5 py-1 rounded-lg">
                    Week {item.week} • 45 Mins
                  </span>

                  {isMastered ? (
                    <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Award className="w-3 h-3 text-emerald-600" />
                      <span>Mastered ⭐</span>
                    </span>
                  ) : isNeedsSupport ? (
                    <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <RotateCcw className="w-3 h-3 text-amber-600" />
                      <span>Needs Practice</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-black bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      Ready to Learn
                    </span>
                  )}
                </div>

                <h3 className="text-base font-black text-[#1A202C] leading-snug">
                  {item.topic}
                </h3>

                <p className="text-xs text-gray-500 font-medium">
                  {selectedSubject} • {selectedClass} ({selectedTerm === 1 ? '1st Term' : '2nd Term'})
                </p>
              </div>

              {/* Action */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-400 font-bold">14-Step Flow</span>
                <button
                  onClick={() => handleLaunch(item.lessonId)}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                    isMastered
                      ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                      : 'bg-[#008751] hover:bg-[#006038] text-white shadow-xs'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isMastered ? 'Review Lesson' : 'Start Lesson'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCatalog.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center space-y-3 border-2 border-dashed border-gray-300">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto" />
          <h4 className="text-base font-black text-gray-700">No lessons matched your search filter</h4>
          <p className="text-xs text-gray-500 font-medium">
            Try switching the school term or selecting another subject above.
          </p>
        </div>
      )}
    </div>
  );
};
