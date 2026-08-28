import React, { useState } from 'react';
import {
  NIGERIAN_CURRICULUM_SUBJECTS,
  PRIMARY_CLASS_LEVELS,
  SCHOOL_TERMS,
  CURRICULUM_CATALOG,
  CURRICULUM_VERSIONS,
  getNerdcHierarchyDetails,
  getWeeksForTerm,
  AcademicWeek
} from '../../data/curriculumCatalog';
import { ClassLevel, SubjectName, TermName, CurriculumTopicSummary, CurriculumVersionCode } from '../../types';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Layers,
  GraduationCap,
  Clock,
  Sparkles,
  Award,
  Target,
  FileText,
  Boxes,
  HelpCircle,
  BarChart3,
  Calendar,
  X,
  Compass,
  Lightbulb,
  ShieldCheck
} from 'lucide-react';

interface Props {
  initialSubject?: SubjectName;
  initialClassLevel?: ClassLevel;
  initialTerm?: number | TermName;
  onSelectTopic?: (topic: CurriculumTopicSummary) => void;
  onClose?: () => void;
}

export const CurriculumHierarchyViewer: React.FC<Props> = ({
  initialSubject = 'Mathematics',
  initialClassLevel = 'Primary 1',
  initialTerm = 1,
  onSelectTopic,
  onClose
}) => {
  const [selectedVersion, setSelectedVersion] = useState<CurriculumVersionCode>('NERDC-REV-2025');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(initialClassLevel);
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>(initialSubject);
  const [selectedTerm, setSelectedTerm] = useState<number>(
    typeof initialTerm === 'number'
      ? initialTerm
      : initialTerm === 'First Term'
      ? 1
      : initialTerm === 'Second Term'
      ? 2
      : 3
  );

  const activeVersionMeta = CURRICULUM_VERSIONS.find((v) => v.code === selectedVersion) || CURRICULUM_VERSIONS[0];
  const activeTermMeta = SCHOOL_TERMS.find((t) => t.termNumber === selectedTerm) || SCHOOL_TERMS[0];
  const currentTermWeeks: AcademicWeek[] = getWeeksForTerm(selectedTerm);

  // Filter topics for the current selection
  const matchingTopics = CURRICULUM_CATALOG.filter(
    (t) =>
      t.classLevel === selectedClass &&
      t.subject.toLowerCase() === selectedSubject.toLowerCase() &&
      (Number(t.term) === selectedTerm || t.term === `Term ${selectedTerm}` || (selectedTerm === 1 && t.term === 'First Term'))
  );

  const [activeTopic, setActiveTopic] = useState<CurriculumTopicSummary>(
    matchingTopics[0] || CURRICULUM_CATALOG[0]
  );

  // Find active week metadata
  const activeWeekMeta = currentTermWeeks.find((w) => w.week_number === activeTopic.week) || {
    week_number: activeTopic.week || 1,
    week_label: `Week ${activeTopic.week || 1}`,
    start_date: activeTermMeta.start_date,
    end_date: activeTermMeta.end_date,
    is_revision_week: false,
    is_assessment_week: false,
  };

  // Update active topic if matchingTopics changes
  React.useEffect(() => {
    if (matchingTopics.length > 0) {
      setActiveTopic(matchingTopics[0]);
    }
  }, [selectedClass, selectedSubject, selectedTerm]);

  const hierarchy = getNerdcHierarchyDetails(activeTopic);

  const subjectMeta = NIGERIAN_CURRICULUM_SUBJECTS.find(
    (s) => s.name.toLowerCase() === selectedSubject.toLowerCase()
  ) || NIGERIAN_CURRICULUM_SUBJECTS[0];

  return (
    <div
      id="curriculum-hierarchy-modal"
      className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-w-6xl w-full max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
    >
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-teal-950 text-white p-5 md:p-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 text-2xl shadow-inner">
            🇳🇬
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 border border-emerald-400/30">
                Official Curriculum Standard
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                {activeVersionMeta.code} • {activeVersionMeta.status}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-white mt-0.5">
              Brightly Home Lesson Curriculum Hierarchy
            </h2>
          </div>
        </div>

        {onClose && (
          <button
            id="close-hierarchy-modal-btn"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title="Close Specification"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Selectors Bar */}
      <div className="bg-gray-50 border-b border-gray-200 p-4 shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 1. Curriculum Version */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            1. Curriculum Version
          </label>
          <select
            id="hierarchy-version-select"
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value as CurriculumVersionCode)}
            className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none shadow-2xs"
          >
            {CURRICULUM_VERSIONS.map((v) => (
              <option key={v.code} value={v.code}>
                [{v.code}] {v.name} ({v.status})
              </option>
            ))}
          </select>
        </div>

        {/* Class Level Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
            2. Class Level
          </label>
          <select
            id="hierarchy-class-select"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value as ClassLevel)}
            className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none shadow-2xs"
          >
            {PRIMARY_CLASS_LEVELS.map((c) => (
              <option key={c.level} value={c.level}>
                [{c.code}] {c.level} ({c.ageRange}) - {c.badge}
              </option>
            ))}
          </select>
        </div>

        {/* Subject Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            3. Subject
          </label>
          <select
            id="hierarchy-subject-select"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value as SubjectName)}
            className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-2xs"
          >
            {NIGERIAN_CURRICULUM_SUBJECTS.map((s) => (
              <option key={s.name} value={s.name}>
                {s.icon} {s.name} ({s.code})
              </option>
            ))}
          </select>
        </div>

        {/* Term Selector */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              4. Term
            </label>
            <span
              className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded border ${
                activeTermMeta.status === 'Active'
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : activeTermMeta.status === 'Upcoming'
                  ? 'bg-blue-100 text-blue-800 border-blue-300'
                  : 'bg-gray-100 text-gray-700 border-gray-300'
              }`}
            >
              {activeTermMeta.status}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1 bg-gray-200/80 p-1 rounded-xl">
            {SCHOOL_TERMS.map((t) => (
              <button
                key={t.termNumber}
                type="button"
                id={`term-btn-${t.termNumber}`}
                onClick={() => setSelectedTerm(t.termNumber)}
                className={`py-1.5 px-1 rounded-lg text-xs font-bold text-center transition-all cursor-pointer ${
                  selectedTerm === t.termNumber
                    ? 'bg-white text-emerald-800 shadow-2xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Term {t.termNumber}
              </button>
            ))}
          </div>
          <div className="text-[10px] text-gray-500 font-medium mt-1 truncate">
            {activeTermMeta.period} ({activeTermMeta.start_date} to {activeTermMeta.end_date})
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/60">
        {/* Left Column: Weekly Topic Tree Navigation (L5 to L7) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-700" />
              Syllabus Weeks & Topics
            </h3>
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
              {matchingTopics.length} Units Available
            </span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {currentTermWeeks.map((weekItem) => {
              const topic = matchingTopics.find((t) => t.week === weekItem.week_number) || {
                curriculumVersion: activeVersionMeta.name,
                week: weekItem.week_number,
                topic: weekItem.topic_title || `${selectedSubject} - ${weekItem.week_label}`,
                subtopic: weekItem.is_assessment_week
                  ? 'Continuous Mastery Assessment and Practical Testing'
                  : weekItem.is_revision_week
                  ? 'Consolidated Revision of Key Competencies'
                  : `Core Instructional Unit for ${weekItem.week_label}`,
                theme: weekItem.is_assessment_week
                  ? 'Continuous Assessment'
                  : weekItem.is_revision_week
                  ? 'Revision & Remediation'
                  : 'Curriculum Core',
                subject: selectedSubject,
                classLevel: selectedClass,
                term: selectedTerm,
                lessonId: `${selectedClass.toLowerCase()}_${selectedSubject.toLowerCase().slice(0, 4)}_w${weekItem.week_number}`,
                durationMinutes: 45,
                learningOutcome: `Pupils master the curriculum objectives specified for ${weekItem.week_label}.`,
                performanceObjectives: [
                  `Complete lesson exercises for ${weekItem.week_label}`,
                  'Demonstrate active participation with Nigerian teaching aids',
                  'Achieve benchmark mastery score on assessment'
                ],
                competencies: ['Problem Solving', 'Critical Thinking', 'Numeracy/Literacy'],
                contentSummary: `Standard NERDC framework content for ${weekItem.week_label}.`,
                learningActivities: ['Interactive teaching session', 'Concrete aid demonstration', 'Practice drill'],
                teachingResources: ['Wall Charts', 'Concrete Flashcards', 'Digital Whiteboard'],
                practiceOverview: `Practice activities aligned to ${weekItem.week_label} curriculum goals.`,
                assessmentCount: 5,
                masteryBenchmark: 'Score ≥ 80% on practice and assessment.'
              };

              const isSelected = activeTopic.week === weekItem.week_number;

              return (
                <div
                  key={`${weekItem.week_number}-${weekItem.start_date}`}
                  onClick={() => setActiveTopic(topic)}
                  id={`topic-card-w${weekItem.week_number}`}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'bg-emerald-800 text-white border-emerald-900 shadow-md shadow-emerald-900/10'
                      : 'bg-white text-gray-800 border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                          isSelected
                            ? 'bg-white/20 text-emerald-100'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        5. {weekItem.week_label}
                      </span>
                      {weekItem.is_revision_week && (
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                            isSelected
                              ? 'bg-amber-400/20 text-amber-200 border-amber-300/40'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          📝 Revision
                        </span>
                      )}
                      {weekItem.is_assessment_week && (
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                            isSelected
                              ? 'bg-rose-400/20 text-rose-200 border-rose-300/40'
                              : 'bg-rose-50 text-rose-800 border-rose-200'
                          }`}
                        >
                          🎯 Assessment
                        </span>
                      )}
                    </div>
                    <span className={`text-[10px] font-medium ${isSelected ? 'text-emerald-200' : 'text-gray-500'}`}>
                      {weekItem.start_date.slice(5)} to {weekItem.end_date.slice(5)}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm leading-snug line-clamp-2 mt-1">
                    {topic.topic}
                  </h4>

                  {topic.theme && (
                    <p className={`text-[11px] mt-1.5 flex items-center gap-1 ${isSelected ? 'text-emerald-200' : 'text-gray-500'}`}>
                      <Compass className="w-3 h-3 shrink-0" />
                      <span className="truncate">Theme: {topic.theme}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Subject Meta Pill */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-2xl">{subjectMeta.icon}</span>
              <div>
                <h4 className="font-bold text-sm text-gray-900 leading-tight">{subjectMeta.name}</h4>
                <p className="text-xs text-emerald-700 font-semibold">{subjectMeta.code} Standards</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mb-2.5">
              {subjectMeta.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {subjectMeta.concreteAids.map((aid) => (
                <span
                  key={aid}
                  className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md border border-slate-200"
                >
                  🌾 {aid}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Complete 18-Level Structured Hierarchy Card */}
        <div className="lg:col-span-8 space-y-4">
          {/* Top Breadcrumb Tree */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
            <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              <Boxes className="w-3.5 h-3.5 text-emerald-600" />
              Hierarchical Tree Node
            </div>
            <div className="flex items-center flex-wrap gap-1.5 text-xs font-semibold text-gray-700">
              <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-md flex items-center gap-1">
                <span>1.</span>
                <span className="font-mono text-[10px] bg-emerald-200/80 px-1 py-0.2 rounded font-bold">
                  {activeVersionMeta.code}
                </span>
                <span>{activeVersionMeta.name}</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="bg-blue-100 text-blue-900 px-2 py-0.5 rounded-md">
                2. {hierarchy.classLevel}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md">
                3. {hierarchy.subject}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md flex items-center gap-1">
                <span>4.</span>
                <span>{activeTermMeta.name}</span>
                <span className="text-[10px] opacity-75">({activeTermMeta.status})</span>
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="bg-rose-100 text-rose-900 px-2 py-0.5 rounded-md flex items-center gap-1">
                <span>5.</span>
                <span>{activeWeekMeta.week_label}</span>
                <span className="text-[10px] opacity-75">
                  ({activeWeekMeta.start_date} to {activeWeekMeta.end_date})
                </span>
                {activeWeekMeta.is_revision_week && (
                  <span className="bg-amber-200 text-amber-900 text-[9px] font-bold px-1 py-0.2 rounded">
                    Revision
                  </span>
                )}
                {activeWeekMeta.is_assessment_week && (
                  <span className="bg-rose-200 text-rose-900 text-[9px] font-bold px-1 py-0.2 rounded">
                    Assessment
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Theme, Topic & Subtopic Details (L6 - L8) */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  6. Theme
                </span>
                <h3 className="text-base font-bold text-gray-900 mt-1">
                  {hierarchy.theme}
                </h3>
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  7. Topic
                </span>
                <h3 className="text-base font-bold text-gray-900 mt-1">
                  {hierarchy.topic}
                </h3>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                8. Subtopic
              </span>
              <p className="text-sm font-semibold text-gray-800 mt-1">
                {hierarchy.subtopic}
              </p>
            </div>
          </div>

          {/* Learning Outcome & Performance Objectives (L9 - L10) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Learning Outcome */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <Target className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  9. Learning Outcome
                </span>
              </div>
              <p className="text-xs font-medium text-gray-800 leading-relaxed bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                {hierarchy.learningOutcome}
              </p>
            </div>

            {/* Performance Objectives */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  10. Performance Objectives
                </span>
              </div>
              <ul className="space-y-1.5">
                {hierarchy.performanceObjectives.map((obj, i) => (
                  <li key={i} className="text-xs text-gray-700 flex items-start gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Competencies & Content (L11 - L12) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Competencies */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  11. 21st-Century Competencies
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {hierarchy.competencies.map((comp) => (
                  <span
                    key={comp}
                    className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg"
                  >
                    ⭐ {comp}
                  </span>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <FileText className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  12. Core Content Summary
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">
                {hierarchy.content}
              </p>
            </div>
          </div>

          {/* Learning Activities & Teaching Resources (L13 - L14) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Learning Activities */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  13. Learning Activities
                </span>
              </div>
              <ul className="space-y-1.5">
                {hierarchy.learningActivities.map((act, i) => (
                  <li key={i} className="text-xs text-gray-700 flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Teaching Resources */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-2">
                <Boxes className="w-4 h-4 text-teal-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  14. Teaching Resources (Nigerian Aids)
                </span>
              </div>
              <div className="space-y-1.5">
                {hierarchy.teachingResources.map((res) => (
                  <div
                    key={res}
                    className="text-xs font-semibold text-teal-900 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200 flex items-center gap-1.5"
                  >
                    <span>🌴</span>
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 45-Minute Lesson Breakdown (L15) */}
          <div className="bg-white p-4 md:p-5 rounded-2xl border border-gray-200 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-700" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-800">
                  15. 45-Minute Step-by-Step Lesson Architecture
                </span>
              </div>
              <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                5 Structured Phases
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {hierarchy.lesson45MinPhases.map((phase, idx) => (
                <div
                  key={phase.phase}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                      {phase.durationMinutes} mins
                    </span>
                    <h5 className="font-bold text-xs text-gray-900 mt-1 leading-tight">
                      {phase.phase}
                    </h5>
                    <p className="text-[11px] text-gray-500 mt-1 leading-normal line-clamp-3">
                      {phase.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Practice, Assessment & Mastery (L16 - L18) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Practice */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-1.5">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  16. Practice
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {hierarchy.practice}
              </p>
            </div>

            {/* Assessment */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-1.5 mb-1.5">
                <BarChart3 className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  17. Assessment
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {hierarchy.assessment}
              </p>
            </div>

            {/* Mastery */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs bg-gradient-to-br from-amber-50 to-orange-50/30 border-amber-200">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  18. Mastery Standard
                </span>
              </div>
              <p className="text-xs font-semibold text-amber-900 leading-relaxed">
                {hierarchy.mastery}
              </p>
            </div>
          </div>

          {/* Launch Lesson Button */}
          {onSelectTopic && (
            <div className="pt-2 flex justify-end">
              <button
                id="launch-lesson-from-hierarchy-btn"
                onClick={() => onSelectTopic(activeTopic)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Launch This 45-Minute Lesson</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
