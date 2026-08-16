import React, { useState } from 'react';
import {
  Settings,
  BookOpen,
  Users,
  Plus,
  Edit,
  Save,
  CheckCircle2,
  Sliders,
  Sparkles,
  BarChart3,
  Layers,
  Volume2,
} from 'lucide-react';
import { Lesson, Pupil, PupilProgress, TeacherProfile, LessonPhaseContent, LessonPhase } from '../../types';
import { TEACHERS } from '../../data/teachers';
import { saveLesson } from '../../services/api';
import { speechService } from '../../services/speech';

interface AdminDashboardProps {
  lessons: Lesson[];
  pupils: Pupil[];
  progress: PupilProgress[];
  onLessonsUpdated: (updatedLessons: Lesson[]) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lessons,
  pupils,
  progress,
  onLessonsUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<'curriculum' | 'analytics' | 'teachers'>('curriculum');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(lessons[0] || null);
  const [isEditingLesson, setIsEditingLesson] = useState<boolean>(false);
  const [lessonForm, setLessonForm] = useState<Partial<Lesson>>({});

  // Teacher settings state
  const [teacherAmaka, setTeacherAmaka] = useState<TeacherProfile>(TEACHERS.teacher_amaka);
  const [teacherTunde, setTeacherTunde] = useState<TeacherProfile>(TEACHERS.teacher_tunde);
  const [savedSettingsNotice, setSavedSettingsNotice] = useState<boolean>(false);

  const handleEditLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setLessonForm({ ...lesson });
    setIsEditingLesson(true);
  };

  const handleSaveLessonForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLesson || !lessonForm.topic) return;

    const updated: Lesson = {
      ...selectedLesson,
      ...lessonForm,
    } as Lesson;

    const allUpdated = await saveLesson(updated);
    onLessonsUpdated(allUpdated);
    setSelectedLesson(updated);
    setIsEditingLesson(false);
  };

  const handleSaveTeacherSettings = () => {
    TEACHERS.teacher_amaka = teacherAmaka;
    TEACHERS.teacher_tunde = teacherTunde;
    setSavedSettingsNotice(true);
    setTimeout(() => setSavedSettingsNotice(false), 3000);
  };

  // Analytics Metrics
  const totalMasteredRecords = progress.filter((p) => p.masteryStatus === 'MASTERED').length;
  const interventionNeededCount = progress.filter(
    (p) => p.masteryStatus === 'INTERVENTION_REQUIRED' || p.masteryStatus === 'NEEDS_SUPPORT'
  ).length;
  const averageCohortScore =
    progress.length > 0
      ? Math.round(progress.reduce((sum, p) => sum + p.score, 0) / progress.length)
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header & Tabs */}
      <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-emerald-50 text-[#008751] rounded-2xl border border-emerald-200">
            <Settings className="w-6 h-6" />
          </span>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#1A202C]">Curriculum & System Hub</h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Manage Nigerian Primary 1 & 2 curriculum, 6-part lesson delivery, teaching aids, and AI teacher personas.
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-[#EDF2F7] p-1.5 rounded-2xl border border-[#E2E8F0] text-xs font-black">
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'curriculum'
                ? 'bg-[#008751] text-white shadow-xs font-black'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Curriculum Manager
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'analytics'
                ? 'bg-[#008751] text-white shadow-xs font-black'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Cohort Analytics
          </button>
          <button
            onClick={() => setActiveTab('teachers')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'teachers'
                ? 'bg-[#008751] text-white shadow-xs font-black'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Teacher Personas
          </button>
        </div>
      </div>

      {/* TAB 1: CURRICULUM MANAGER */}
      {activeTab === 'curriculum' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Lessons list (4 cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-black text-[#1A202C]">All Curriculum Lessons ({lessons.length})</h3>
            </div>

            <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
              {lessons.map((l) => {
                const isSelected = selectedLesson?.id === l.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => {
                      setSelectedLesson(l);
                      setIsEditingLesson(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50 border-[#008751] shadow-xs ring-2 ring-emerald-200'
                        : 'bg-[#FDFCF0] border-[#E2E8F0] hover:border-emerald-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-black text-[#008751] mb-1">
                      <span>{l.subject}</span>
                      <span>Week {l.week} • {l.classLevel}</span>
                    </div>
                    <div className="text-xs font-black text-[#1A202C] line-clamp-1">{l.topic}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lesson Details & 6-Part Structure (8 cols) */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-5">
            {selectedLesson ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-5">
                  <div>
                    <span className="text-xs font-black bg-emerald-50 text-[#008751] border border-emerald-200 px-3 py-1 rounded-lg">
                      {selectedLesson.subject} • {selectedLesson.classLevel} • Week {selectedLesson.week}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1A202C] mt-2">{selectedLesson.topic}</h2>
                  </div>

                  <button
                    onClick={() => handleEditLesson(selectedLesson)}
                    className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-xs cursor-pointer transition-all"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Edit Lesson Content</span>
                  </button>
                </div>

                {isEditingLesson ? (
                  <form onSubmit={handleSaveLessonForm} className="space-y-4">
                    <div>
                      <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Topic Title</label>
                      <input
                        type="text"
                        value={lessonForm.topic || ''}
                        onChange={(e) => setLessonForm({ ...lessonForm, topic: e.target.value })}
                        className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Sub-topic / Context</label>
                      <input
                        type="text"
                        value={lessonForm.subTopic || ''}
                        onChange={(e) => setLessonForm({ ...lessonForm, subTopic: e.target.value })}
                        className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingLesson(false)}
                        className="px-4 py-2.5 rounded-2xl text-xs font-bold text-gray-600 bg-[#EDF2F7] hover:bg-gray-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-2xl text-xs font-black text-white bg-[#008751] hover:bg-[#065F46] shadow-xs flex items-center gap-2 cursor-pointer transition-all"
                      >
                        <Save className="w-3.5 h-3.5" /> Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-5">
                    {/* 6-Part Structured Breakdown */}
                    <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">
                      Standard 6-Part 45-Minute Lesson Plan
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {(Object.entries(selectedLesson.phases) as [string, LessonPhaseContent][]).map(([key, phase]) => (
                        <div key={key} className="p-4 bg-[#FDFCF0] rounded-2xl border-2 border-[#E2E8F0] space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-[#008751] uppercase">
                              Part {phase.phaseNumber} • {phase.durationMinutes} Mins
                            </span>
                            {phase.teachingAid && (
                              <span className="text-[10px] bg-[#FEF3C7] text-[#92400E] font-bold px-2 py-0.5 rounded-full border border-[#FDE68A]">
                                🎨 {phase.teachingAid.type}
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs font-black text-[#1A202C]">{phase.title}</h4>
                          <p className="text-[11px] text-gray-600 line-clamp-2 italic">"{phase.teacherScript}"</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <span className="text-xs font-black uppercase tracking-wider text-gray-400 block mb-2.5">
                        5 Mastery Assessment Questions
                      </span>
                      <div className="space-y-2">
                        {selectedLesson.assessmentQuestions.map((q, idx) => (
                          <div key={q.id} className="p-3 bg-[#FDFCF0] border border-[#E2E8F0] rounded-2xl text-xs flex items-center justify-between">
                            <span className="font-bold text-[#2D3748]">
                              {idx + 1}. {q.prompt}
                            </span>
                            <span className="text-[#008751] font-black bg-emerald-100 px-2.5 py-0.5 rounded-full text-[10px]">
                              Pass Check
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-gray-400">Select a lesson to preview details.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: COHORT ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Enrolled Pupils</span>
              <div className="text-3xl font-black text-[#1A202C] mt-2">{pupils.length}</div>
              <span className="text-xs text-[#008751] font-bold mt-1 block">Active across P1 & P2</span>
            </div>

            <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-[#008751]">Mastered Certifications</span>
              <div className="text-3xl font-black text-[#008751] mt-2">{totalMasteredRecords}</div>
              <span className="text-xs text-gray-500 font-bold mt-1 block">Score ≥ 80%</span>
            </div>

            <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">Interventions Triggered</span>
              <div className="text-3xl font-black text-[#D97706] mt-2">{interventionNeededCount}</div>
              <span className="text-xs text-gray-500 font-bold mt-1 block">Score &lt; 70% (Auto-remediation active)</span>
            </div>
          </div>

          {/* Pupils Cohort Table */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-4">
            <h3 className="text-base font-black text-[#1A202C]">Pupil Cohort Mastery Status</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-gray-400 font-bold uppercase tracking-wider">
                    <th className="pb-3">Learner Name</th>
                    <th className="pb-3">Class</th>
                    <th className="pb-3">Support Level</th>
                    <th className="pb-3">Assigned Teacher</th>
                    <th className="pb-3">Mastery Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {pupils.map((p) => {
                    const mCount = progress.filter((r) => r.pupilId === p.id && r.masteryStatus === 'MASTERED').length;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="py-3.5 font-black text-[#1A202C]">{p.name}</td>
                        <td className="py-3.5 text-gray-600 font-medium">{p.classLevel}</td>
                        <td className="py-3.5 font-bold text-purple-700">{p.learningLevel}</td>
                        <td className="py-3.5 text-gray-600 font-medium">
                          {p.selectedTeacherId === 'teacher_amaka' ? 'Teacher Amaka' : 'Teacher Tunde'}
                        </td>
                        <td className="py-3.5 font-black text-[#008751]">{mCount} Mastered</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TEACHER PERSONAS */}
      {activeTab === 'teachers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Teacher Amaka Configuration */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#FCD34D]">
                    <img src={teacherAmaka.avatarUrl} alt="Teacher Amaka" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-black text-[#1A202C]">{teacherAmaka.name}</h3>
                      <span className="text-[10px] font-black bg-emerald-50 text-[#008751] border border-emerald-200 px-2 py-0.5 rounded-full">
                        🇳🇬 en-NG Voice
                      </span>
                    </div>
                    <p className="text-xs text-[#D97706] font-bold">{teacherAmaka.personality || 'Senior Primary Specialist'}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speechService.speak(
                      'Kedu, my champion! I am Teacher Amaka. Every child is a superstar when we take our time and count together!',
                      {
                        teacherId: 'teacher_amaka',
                        gender: 'female',
                        pitch: teacherAmaka.voicePitch,
                        rate: teacherAmaka.voiceRate,
                      }
                    )
                  }
                  className="bg-emerald-50 hover:bg-emerald-100 text-[#008751] border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-all"
                  title="Test Nigerian voice for Teacher Amaka"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Test Voice</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Tagline</label>
                <input
                  type="text"
                  value={teacherAmaka.tagline}
                  onChange={(e) => setTeacherAmaka({ ...teacherAmaka, tagline: e.target.value })}
                  className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">
                    Voice Pitch ({teacherAmaka.voicePitch})
                  </label>
                  <input
                    type="range"
                    min="0.8"
                    max="1.5"
                    step="0.05"
                    value={teacherAmaka.voicePitch}
                    onChange={(e) => setTeacherAmaka({ ...teacherAmaka, voicePitch: Number(e.target.value) })}
                    className="w-full cursor-pointer accent-[#008751]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">
                    Speech Rate ({teacherAmaka.voiceRate})
                  </label>
                  <input
                    type="range"
                    min="0.7"
                    max="1.2"
                    step="0.05"
                    value={teacherAmaka.voiceRate}
                    onChange={(e) => setTeacherAmaka({ ...teacherAmaka, voiceRate: Number(e.target.value) })}
                    className="w-full cursor-pointer accent-[#008751]"
                  />
                </div>
              </div>
            </div>

            {/* Teacher Tunde Configuration */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#E2E8F0] shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-emerald-300">
                    <img src={teacherTunde.avatarUrl} alt="Teacher Tunde" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-black text-[#1A202C]">{teacherTunde.name}</h3>
                      <span className="text-[10px] font-black bg-emerald-50 text-[#008751] border border-emerald-200 px-2 py-0.5 rounded-full">
                        🇳🇬 en-NG Voice
                      </span>
                    </div>
                    <p className="text-xs text-[#008751] font-bold">{teacherTunde.personality || 'Literacy Specialist'}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speechService.speak(
                      'Bawo ni, my smart student! I am Teacher Tunde. Welcome to our home lesson. We will master every single concept together.',
                      {
                        teacherId: 'teacher_tunde',
                        gender: 'male',
                        pitch: teacherTunde.voicePitch,
                        rate: teacherTunde.voiceRate,
                      }
                    )
                  }
                  className="bg-emerald-50 hover:bg-emerald-100 text-[#008751] border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-all"
                  title="Test Nigerian voice for Teacher Tunde"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Test Voice</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">Tagline</label>
                <input
                  type="text"
                  value={teacherTunde.tagline}
                  onChange={(e) => setTeacherTunde({ ...teacherTunde, tagline: e.target.value })}
                  className="w-full text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">
                    Voice Pitch ({teacherTunde.voicePitch})
                  </label>
                  <input
                    type="range"
                    min="0.8"
                    max="1.5"
                    step="0.05"
                    value={teacherTunde.voicePitch}
                    onChange={(e) => setTeacherTunde({ ...teacherTunde, voicePitch: Number(e.target.value) })}
                    className="w-full cursor-pointer accent-[#008751]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#2D3748] mb-1.5 uppercase tracking-wider">
                    Speech Rate ({teacherTunde.voiceRate})
                  </label>
                  <input
                    type="range"
                    min="0.7"
                    max="1.2"
                    step="0.05"
                    value={teacherTunde.voiceRate}
                    onChange={(e) => setTeacherTunde({ ...teacherTunde, voiceRate: Number(e.target.value) })}
                    className="w-full cursor-pointer accent-[#008751]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            {savedSettingsNotice && (
              <span className="text-xs font-black text-[#008751] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Persona settings saved!
              </span>
            )}
            <button
              onClick={handleSaveTeacherSettings}
              className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-3 rounded-2xl text-xs shadow-md cursor-pointer transition-all"
            >
              Save Personas Configuration
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
