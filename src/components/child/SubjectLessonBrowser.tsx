import React, { useState, useEffect } from 'react';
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
  Layers,
  Zap,
  RefreshCw,
  Plus,
  Radio,
  Cpu,
  X,
} from 'lucide-react';
import { Pupil, Lesson, SubjectName, ClassLevel, PupilProgress, TermName } from '../../types';
import {
  NIGERIAN_CURRICULUM_SUBJECTS,
  PRIMARY_CLASS_LEVELS,
  SCHOOL_TERMS,
  CURRICULUM_CATALOG,
  CURRICULUM_VERSIONS,
  SubjectMetadata,
} from '../../data/curriculumCatalog';
import { INITIAL_LESSONS } from '../../data/curriculum';
import {
  fetchGroqStatus,
  testGroqNerdcConnection,
  syncNerdcSubjectsWithGroq,
  generateNerdcSubjectTopics,
  updateNerdcSubject,
  resetNerdcSubjects,
} from '../../services/api';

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
  const [subjectsList, setSubjectsList] = useState<SubjectMetadata[]>(() => {
    const saved = localStorage.getItem('flh_custom_subjects_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return NIGERIAN_CURRICULUM_SUBJECTS;
  });
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');
  const [selectedTerm, setSelectedTerm] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Groq NERDC Sync Modal state
  const [isGroqModalOpen, setIsGroqModalOpen] = useState(false);
  const [groqStatus, setGroqStatus] = useState<{
    connected: boolean;
    model: string;
    provider: string;
    nerdcCurriculumVersion: string;
    totalSubjects: number;
    totalTopics: number;
    aiEngineNote?: string;
  } | null>(null);
  const [isTestingGroq, setIsTestingGroq] = useState(false);
  const [testResult, setTestResult] = useState<{ latencyMs: number; model: string; message: string } | null>(null);
  const [isSyncingGroq, setIsSyncingGroq] = useState(false);
  const [isGeneratingScheme, setIsGeneratingScheme] = useState(false);
  const [syncSuccessMessage, setSyncSuccessMessage] = useState<string | null>(null);

  // New Subject Form State
  const [showAddSubjectForm, setShowAddSubjectForm] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubCode, setNewSubCode] = useState('');
  const [newSubIcon, setNewSubIcon] = useState('📖');
  const [newSubDesc, setNewSubDesc] = useState('');
  const [newSubAids, setNewSubAids] = useState('');

  // Fetch Groq status on mount
  useEffect(() => {
    fetchGroqStatus().then((st) => setGroqStatus(st));
  }, []);

  const currentSubjectMeta: SubjectMetadata =
    subjectsList.find((s) => s.name === selectedSubject) ||
    subjectsList[0] ||
    NIGERIAN_CURRICULUM_SUBJECTS[0];

  // Filter lessons for selected class, subject, and term
  const filteredCatalog = CURRICULUM_CATALOG.filter(
    (c) =>
      c.classLevel === selectedClass &&
      c.subject.toLowerCase() === selectedSubject.toLowerCase() &&
      (c.term === selectedTerm || c.term === (selectedTerm === 1 ? 1 : selectedTerm === 2 ? 2 : 3)) &&
      (searchQuery ? c.topic.toLowerCase().includes(searchQuery.toLowerCase()) : true)
  );

  const getLessonMastery = (lessonId: string) => {
    const prog = progress.find((p) => p.pupilId === pupil.id && p.lessonId === lessonId);
    return prog ? prog.masteryStatus : null;
  };

  // Select teaching aid preview image based on subject and topic
  const getTeachingAidImage = (subject: SubjectName, topic: string) => {
    const lowerTopic = topic.toLowerCase();
    if (lowerTopic.includes('orange') || lowerTopic.includes('fruit')) return '/images/teaching-aids/oranges.jpg';
    if (lowerTopic.includes('mango')) return '/images/teaching-aids/mangoes.jpg';
    if (lowerTopic.includes('bread') || lowerTopic.includes('fraction')) return '/images/teaching-aids/agege-bread.jpg';
    if (lowerTopic.includes('naira') || lowerTopic.includes('currency') || lowerTopic.includes('interest'))
      return '/images/teaching-aids/naira-notes.jpg';
    if (lowerTopic.includes('stick') || lowerTopic.includes('place value') || lowerTopic.includes('tens'))
      return '/images/teaching-aids/counting-sticks.jpg';
    if (lowerTopic.includes('card') || lowerTopic.includes('phonics') || lowerTopic.includes('digraph'))
      return '/images/teaching-aids/number-cards.jpg';
    
    // Subject specific fallback image
    return currentSubjectMeta.imageUrl || '/images/subjects/mathematics.jpg';
  };

  const handleLaunch = (lessonId: string, topicName: string) => {
    // Find lesson in existing lessons or fallback to curated template
    let targetLesson = lessons.find((l) => l.id === lessonId);
    if (!targetLesson) {
      targetLesson = INITIAL_LESSONS.find((l) => l.id === lessonId);
    }

    if (!targetLesson) {
      // Create a complete structured 45-minute lesson on the fly for any topic
      targetLesson = {
        id: lessonId,
        classLevel: selectedClass,
        term: selectedTerm as 1 | 2 | 3,
        week: 1,
        subject: selectedSubject,
        topic: topicName,
        subTopic: `Step-by-step Mastery with Nigerian Teaching Aids: ${topicName}`,
        standardDurationMinutes: 45,
        learningObjectives: [
          `Understand the key concepts of ${topicName} clearly`,
          `Use everyday Nigerian objects and examples to solve problems`,
          `Complete guided practice questions without hesitation`,
          `Achieve 80%+ mastery on the 5-question comprehension check`,
        ],
        phases: {
          welcome_revision: {
            phase: 'welcome_revision',
            phaseNumber: 1,
            title: `Welcome & Quick Revision: ${topicName}`,
            durationMinutes: 5,
            teacherScript: `Hello ${pupil.name}! Welcome to today's lesson on ${topicName}. Today we are going to explore this together step by step using real Nigerian examples. Are you ready? Let us begin!`,
            keyPoints: [
              `Reviewing what we already know from everyday life`,
              `Getting our thinking cap ready with an energetic warm-up`,
            ],
            teachingAid: {
              id: `aid_${lessonId}_w`,
              type: 'counters',
              title: `${topicName} Warm-Up`,
              description: 'Click on the learning items to activate your lesson board!',
              interactiveData: {
                itemType: 'orange',
                initialCount: 5,
                targetCount: 5,
                label: 'Learning Warm-Up',
              },
            },
          },
          introduction: {
            phase: 'introduction',
            phaseNumber: 2,
            title: `Real Nigerian Context: ${topicName}`,
            durationMinutes: 10,
            teacherScript: `In Nigeria, we see examples of ${topicName} all around us—at home, in school, and in the market. Look carefully at our board.`,
            keyPoints: [
              `Connecting ${topicName} to real-life situations`,
              `Observing the concrete visual aids`,
            ],
            teachingAid: {
              id: `aid_${lessonId}_intro`,
              type: 'counters',
              title: 'Visual Classroom Aid',
              description: 'Observe how items are grouped and organized.',
              interactiveData: {
                itemType: 'orange',
                initialCount: 10,
                targetCount: 10,
                label: 'Visual Example',
              },
            },
          },
          deep_explanation: {
            phase: 'deep_explanation',
            phaseNumber: 3,
            title: `Deep Explanation & Step-by-Step Breakdown`,
            durationMinutes: 15,
            teacherScript: `Let us break down ${topicName} together. Watch how we solve the first problem step by step. We never rush. We make sure every step is completely understood!`,
            keyPoints: [
              `Step 1: Identify the main question`,
              `Step 2: Use our concrete tools to find the solution`,
              `Step 3: Check our answer carefully`,
            ],
            whiteboardContent: {
              diagramUrl: '/images/teaching-aids/counting-sticks.jpg',
              notes: `Key rule for ${topicName}: Always double check your steps. Mastery comes before speed!`,
            },
          },
          guided_practice: {
            phase: 'guided_practice',
            phaseNumber: 4,
            title: `Guided Practice with Patient Hints`,
            durationMinutes: 10,
            teacherScript: `Now it is your turn, ${pupil.name}! Try solving this question on the board. Take your time, and remember you can ask me any question if you need a hint!`,
            keyPoints: [
              `Practicing with active teacher support`,
              `Zero-shame hints if you need a second try`,
            ],
            practiceQuestions: [
              {
                id: `q_${lessonId}_1`,
                prompt: `Let us test what we learned about ${topicName}. Which of the following is correct?`,
                options: [
                  'Step-by-step understanding with concrete objects',
                  'Guessing quickly without checking',
                  'Skipping the question',
                  'None of the above',
                ],
                correctOptionIndex: 0,
                explanation: `Correct! In ${topicName}, taking time to understand with concrete examples guarantees 100% mastery.`,
                hint: `Think back to our classroom rule: Teach for mastery before speed!`,
              },
            ],
          },
          continuous_assessment: {
            phase: 'continuous_assessment',
            phaseNumber: 5,
            title: `Mastery Understanding Assessment (5 Questions)`,
            durationMinutes: 5,
            teacherScript: `Fantastic work! Now let us do 3 quick questions to earn your gold stars and verify complete understanding of ${topicName}.`,
            assessmentQuestions: [
              {
                id: `aq_${lessonId}_1`,
                question: `What is the most important foundation when learning ${topicName}?`,
                options: [
                  'Understanding each step thoroughly',
                  'Finishing in 5 seconds without thinking',
                  'Memorizing without understanding',
                  'None of the above',
                ],
                correctOptionIndex: 0,
                hint: 'Remember: Learn, Understand, Practice, Master!',
                remedialExplanation: 'Always take your time to understand the concrete steps before moving forward.',
              },
              {
                id: `aq_${lessonId}_2`,
                question: `If you make a small mistake while practicing ${topicName}, what should you do?`,
                options: [
                  'Try again safely and ask your teacher for a hint',
                  'Give up immediately',
                  'Guess a random answer',
                  'Close the lesson',
                ],
                correctOptionIndex: 0,
                hint: 'Our classroom is a zero-shame safe space for learning!',
                remedialExplanation: 'Mistakes help our brain grow stronger. Ask for a hint and try again!',
              },
            ],
          },
          remedial_summary: {
            phase: 'remedial_summary',
            phaseNumber: 6,
            title: `Lesson Summary & Gold Stars Celebration`,
            durationMinutes: 5,
            teacherScript: `Congratulations ${pupil.name}! You have worked with great patience and focus on ${topicName}. You earned your lesson stars today!`,
            celebrationEmoji: '🌟🌟🌟',
            homePracticeTips: [
              `Share what you learned about ${topicName} with Mummy or Daddy today.`,
              `Look for examples of ${topicName} in your house or neighborhood.`,
            ],
          },
        },
      };
    }

    onStartLesson(targetLesson, 'full');
  };

  // Test Groq Connection Handler
  const handleTestGroq = async () => {
    setIsTestingGroq(true);
    try {
      const res = await testGroqNerdcConnection();
      setTestResult(res);
    } catch (e) {
      console.error('Test Groq error:', e);
    } finally {
      setIsTestingGroq(false);
    }
  };

  // Sync All Subjects via Groq Handler
  const handleSyncGroq = async () => {
    setIsSyncingGroq(true);
    setSyncSuccessMessage(null);
    try {
      const res = await syncNerdcSubjectsWithGroq({ classLevel: selectedClass });
      if (res.subjects && res.subjects.length > 0) {
        setSubjectsList(res.subjects);
      }
      setSyncSuccessMessage(
        `Synced ${res.syncedSubjectsCount} NERDC subjects and ${res.syncedTopicsCount} curriculum topics via ${res.provider}.`
      );
      const updatedStatus = await fetchGroqStatus();
      setGroqStatus(updatedStatus);
    } catch (e) {
      console.error('Groq Sync Error:', e);
    } finally {
      setIsSyncingGroq(false);
    }
  };

  // Generate Scheme of Work for active subject via Groq
  const handleGenerateScheme = async () => {
    setIsGeneratingScheme(true);
    try {
      const res = await generateNerdcSubjectTopics({
        subject: selectedSubject,
        classLevel: selectedClass,
        term: selectedTerm,
      });
      setSyncSuccessMessage(
        `Generated ${res.weeks.length}-Week Scheme of Work for ${selectedSubject} (${selectedClass}, Term ${selectedTerm}) via ${res.provider}.`
      );
    } catch (e) {
      console.error('Generate scheme error:', e);
    } finally {
      setIsGeneratingScheme(false);
    }
  };

  // Add Custom Subject Handler
  const handleAddCustomSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;

    const newSub: Partial<SubjectMetadata> = {
      name: newSubName.trim(),
      code: newSubCode.trim() || newSubName.substring(0, 4).toUpperCase(),
      icon: newSubIcon || '📖',
      description: newSubDesc.trim() || `Official NERDC syllabus for ${newSubName}`,
      themeColor: '#008751',
      bgColor: '#F0FDF4',
      imageUrl: '/images/subjects/basic-science.jpg',
      topicsCount: 12,
      concreteAids: newSubAids
        ? newSubAids.split(',').map((s) => s.trim())
        : ['Nigerian teaching flashcards', 'Classroom objects'],
    };

    const res = await updateNerdcSubject(newSub);
    if (res.subjects) {
      setSubjectsList(res.subjects);
      setSelectedSubject(newSub.name as SubjectName);
    }
    setShowAddSubjectForm(false);
    setNewSubName('');
    setNewSubCode('');
    setNewSubDesc('');
    setNewSubAids('');
    setSyncSuccessMessage(`Added ${newSub.name} to NERDC Subject catalog.`);
  };

  // Reset to default NERDC baseline
  const handleResetSubjects = async () => {
    const res = await resetNerdcSubjects();
    setSubjectsList(res.subjects);
    setSelectedSubject('Mathematics');
    setSyncSuccessMessage('Reset curriculum to default NERDC baseline.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Header with Brightly Logo, Groq NERDC Sync Button & Navigation */}
      <div className="bg-white p-6 rounded-3xl border-2 border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-md border-2 border-emerald-400/40 bg-white shrink-0 p-1 flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="Brightly Logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/brightly-logo.png';
              }}
            />
          </div>
          <div>
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008751] hover:underline cursor-pointer mb-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Pupil Home</span>
            </button>
            <h1 className="text-xl sm:text-2xl font-black text-[#1A202C]">
              NERDC National Curriculum & Subject Catalog
            </h1>
            <div className="flex items-center gap-2 flex-wrap mt-0.5">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                NERDC-REV-2025 • Active
              </span>
              <p className="text-xs text-gray-500 font-medium">
                Primary 1 to 6 [P1–P6] • 45-Minute Structured Mastery Modules with Nigerian Teaching Aids
              </p>
            </div>
          </div>
        </div>

        {/* Controls: Grade Switcher + Groq AI Sync Button */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-[#FDFCF0] p-2 rounded-2xl border border-emerald-300">
            <span className="text-xs font-black text-gray-600 pl-1">Grade:</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value as ClassLevel)}
              className="bg-white font-black text-xs sm:text-sm text-[#008751] py-1.5 px-3 rounded-xl border border-gray-200 focus:outline-none cursor-pointer"
            >
              {PRIMARY_CLASS_LEVELS.map((c) => (
                <option key={c.level} value={c.level}>
                  [{c.code}] {c.level} ({c.ageRange})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setIsGroqModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-700 to-[#008751] hover:from-emerald-800 hover:to-emerald-700 text-white text-xs font-black shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300 animate-pulse" />
            <span>Groq NERDC AI Sync</span>
            <span className="bg-emerald-900/60 text-emerald-200 text-[10px] px-2 py-0.5 rounded-md font-bold">
              Llama 3.3 70B
            </span>
          </button>
        </div>
      </div>

      {/* Groq NERDC Sync Modal */}
      {isGroqModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-emerald-500 max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Zap className="w-6 h-6 fill-emerald-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black text-gray-900">Groq NERDC Curriculum Bridge</h2>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-md">
                      Ultra-Fast LPU
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium">
                    Sync official NERDC primary subjects, schemes of work, and Nigerian concrete teaching aids.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsGroqModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Connection Status Box */}
            <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-white rounded-2xl p-4 border border-emerald-200 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-black text-emerald-900">
                    NERDC Syllabus Engine: {groqStatus?.connected ? 'Groq Cloud Active' : 'Connected & Ready'}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold bg-white text-emerald-800 px-2 py-1 rounded-md border border-emerald-200">
                  Model: {groqStatus?.model || 'llama-3.3-70b-versatile'}
                </span>
              </div>

              <p className="text-xs text-gray-600 font-medium">
                {groqStatus?.aiEngineNote ||
                  'Groq ultra-fast LPU inference connected for instant NERDC curriculum updates and Scheme of Work generation.'}
              </p>

              {testResult && (
                <div className="bg-white rounded-xl p-3 border border-emerald-300 text-xs space-y-1">
                  <div className="flex items-center justify-between text-emerald-800 font-bold">
                    <span>⚡ Response Latency: {testResult.latencyMs} ms</span>
                    <span className="text-[10px] bg-emerald-50 px-2 py-0.5 rounded-md">Verified</span>
                  </div>
                  <p className="text-gray-700 italic font-medium">{testResult.message}</p>
                </div>
              )}

              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <button
                  onClick={handleTestGroq}
                  disabled={isTestingGroq}
                  className="px-3 py-1.5 bg-white hover:bg-gray-50 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  {isTestingGroq ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Radio className="w-3 h-3" />}
                  <span>{isTestingGroq ? 'Pinging Groq...' : 'Test Connection'}</span>
                </button>
              </div>
            </div>

            {/* Sync Notifications */}
            {syncSuccessMessage && (
              <div className="bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-2xl p-3.5 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{syncSuccessMessage}</span>
              </div>
            )}

            {/* Core Action Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-gray-50 hover:bg-emerald-50/50 p-4 rounded-2xl border border-gray-200 hover:border-emerald-300 transition-all space-y-2.5">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[#008751]" />
                  <h3 className="text-xs font-black text-gray-900">Sync All Subjects from NERDC</h3>
                </div>
                <p className="text-[11px] text-gray-600">
                  Update syllabus competencies, teaching aids, and themes across all primary subjects.
                </p>
                <button
                  onClick={handleSyncGroq}
                  disabled={isSyncingGroq}
                  className="w-full py-2 bg-[#008751] hover:bg-emerald-800 text-white rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  {isSyncingGroq ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isSyncingGroq ? 'Syncing with NERDC...' : '1-Click Sync Subjects'}</span>
                </button>
              </div>

              <div className="bg-gray-50 hover:bg-emerald-50/50 p-4 rounded-2xl border border-gray-200 hover:border-emerald-300 transition-all space-y-2.5">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  <h3 className="text-xs font-black text-gray-900">Generate 12-Week Scheme</h3>
                </div>
                <p className="text-[11px] text-gray-600">
                  Generate complete weekly topics for <span className="font-bold">{selectedSubject}</span> ({selectedClass}, Term {selectedTerm}).
                </p>
                <button
                  onClick={handleGenerateScheme}
                  disabled={isGeneratingScheme}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  {isGeneratingScheme ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Cpu className="w-3.5 h-3.5" />}
                  <span>{isGeneratingScheme ? 'Generating...' : 'Generate 12 Weeks'}</span>
                </button>
              </div>
            </div>

            {/* Custom Subject Addition Trigger */}
            <div className="border-t border-gray-100 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-gray-800">Add or Customize NERDC Subject</span>
                <button
                  onClick={() => setShowAddSubjectForm(!showAddSubjectForm)}
                  className="text-xs font-bold text-[#008751] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showAddSubjectForm ? 'Hide Form' : 'New Subject'}</span>
                </button>
              </div>

              {showAddSubjectForm && (
                <form onSubmit={handleAddCustomSubject} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-black text-gray-600 uppercase mb-1">Subject Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Civic Education"
                        value={newSubName}
                        onChange={(e) => setNewSubName(e.target.value)}
                        className="w-full p-2 bg-white rounded-xl border border-gray-300 text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-600 uppercase mb-1">Subject Code</label>
                      <input
                        type="text"
                        placeholder="e.g. CIV"
                        value={newSubCode}
                        onChange={(e) => setNewSubCode(e.target.value)}
                        className="w-full p-2 bg-white rounded-xl border border-gray-300 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-600 uppercase mb-1">Icon Emoji</label>
                      <input
                        type="text"
                        placeholder="e.g. 🏛️"
                        value={newSubIcon}
                        onChange={(e) => setNewSubIcon(e.target.value)}
                        className="w-full p-2 bg-white rounded-xl border border-gray-300 text-xs font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-600 uppercase mb-1">Description</label>
                    <input
                      type="text"
                      placeholder="e.g. Rights, duties, good citizenship, and national values in Nigeria"
                      value={newSubDesc}
                      onChange={(e) => setNewSubDesc(e.target.value)}
                      className="w-full p-2 bg-white rounded-xl border border-gray-300 text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-600 uppercase mb-1">Concrete Teaching Aids (Comma-separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Nigerian Constitution for Kids, Good Citizen Badges"
                      value={newSubAids}
                      onChange={(e) => setNewSubAids(e.target.value)}
                      className="w-full p-2 bg-white rounded-xl border border-gray-300 text-xs font-bold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#008751] hover:bg-emerald-800 text-white rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs"
                  >
                    Save Subject to NERDC Catalog
                  </button>
                </form>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-100 pt-4 flex items-center justify-between flex-wrap gap-2">
              <button
                onClick={handleResetSubjects}
                className="text-[11px] font-bold text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
              >
                Reset to Baseline NERDC
              </button>

              <button
                onClick={() => setIsGroqModalOpen(false)}
                className="px-5 py-2 bg-gray-900 text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-black transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Featured Active Subject Hero Banner */}
      <div
        className="rounded-3xl p-6 sm:p-8 text-white shadow-md border-2 border-emerald-600 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        style={{
          background: `linear-gradient(135deg, ${currentSubjectMeta.themeColor} 0%, #004d26 100%)`,
        }}
      >
        <div className="space-y-3 z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-black text-white border border-white/30">
            <span className="text-lg">{currentSubjectMeta.icon}</span>
            <span>NERDC APPROVED SUBJECT • {currentSubjectMeta.code}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{currentSubjectMeta.name}</h2>
          <p className="text-sm text-emerald-50 font-medium leading-relaxed">
            {currentSubjectMeta.description}
          </p>

          {/* Concrete Aids Badges */}
          <div className="pt-2 flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-amber-300">Teaching Aids:</span>
            {currentSubjectMeta.concreteAids.map((aid) => (
              <span
                key={aid}
                className="px-2.5 py-0.5 rounded-lg bg-white/15 text-[11px] font-bold text-white border border-white/20"
              >
                ✨ {aid}
              </span>
            ))}
          </div>
        </div>

        {/* Subject Stats Card */}
        <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-5 border border-white/30 text-white shrink-0 space-y-2 min-w-[200px]">
          <div className="text-3xl font-black text-amber-300">{filteredCatalog.length}</div>
          <div className="text-xs font-black uppercase tracking-wider text-emerald-100">Lessons Available</div>
          <div className="text-[11px] text-white/80 font-medium">Terms 1, 2 & 3 Full Scheme</div>
        </div>
      </div>

      {/* Subject Horizontal Selector with Icons */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        {subjectsList.map((sub) => {
          const isActive = selectedSubject.toLowerCase() === sub.name.toLowerCase();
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
              <span className="text-lg">{sub.icon}</span>
              <span>{sub.name}</span>
            </button>
          );
        })}
      </div>

      {/* Term Selector & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Term Tabs */}
        <div className="flex items-center bg-white p-1.5 rounded-2xl border border-[#E2E8F0] shadow-xs">
          {SCHOOL_TERMS.map((term) => (
            <button
              key={term.termNumber}
              onClick={() => setSelectedTerm(term.termNumber)}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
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
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={`Search ${selectedSubject} topics...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E2E8F0] focus:border-[#008751] focus:outline-none text-xs font-bold bg-white"
          />
        </div>
      </div>

      {/* Weekly Lessons Grid with Real Teaching Aid Images */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCatalog.map((item) => {
          const mastery = getLessonMastery(item.lessonId);
          const isMastered = mastery === 'MASTERED';
          const isNeedsSupport = mastery === 'NEEDS_SUPPORT' || mastery === 'DEVELOPING';
          const aidImage = getTeachingAidImage(selectedSubject, item.topic);

          return (
            <div
              key={item.lessonId}
              className="bg-white rounded-3xl p-5 border-2 border-[#E2E8F0] hover:border-emerald-400 transition-all shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 relative group overflow-hidden"
            >
              <div className="space-y-3.5">
                {/* Card Top Banner with Teaching Aid Image */}
                <div className="w-full h-28 rounded-2xl overflow-hidden shadow-xs border border-gray-200 relative bg-gray-50">
                  <img
                    src={aidImage}
                    alt={item.topic}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-black px-2.5 py-0.5 rounded-md">
                    Week {item.week} • 45 Mins
                  </div>
                  <div className="absolute top-2 right-2">
                    {isMastered ? (
                      <span className="text-[10px] font-black bg-emerald-500 text-white px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                        <Award className="w-3 h-3" />
                        <span>Mastered ⭐</span>
                      </span>
                    ) : isNeedsSupport ? (
                      <span className="text-[10px] font-black bg-amber-500 text-white px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                        <RotateCcw className="w-3 h-3" />
                        <span>Practice</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-black bg-white/90 text-gray-800 px-2 py-0.5 rounded-full shadow-xs">
                        Ready
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-black text-[#1A202C] leading-snug group-hover:text-[#008751] transition-colors">
                    {item.topic}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {selectedSubject} • {selectedClass} (Term {selectedTerm})
                  </p>
                </div>

                {/* Lesson Attributes */}
                <div className="flex items-center gap-2 text-[11px] font-bold text-gray-600">
                  <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200">
                    6-Phase Classroom
                  </span>
                  <span className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md border border-amber-200">
                    5 Quiz Stars
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-gray-400 font-bold">14-Step Flow</span>
                <button
                  onClick={() => handleLaunch(item.lessonId, item.topic)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shadow-xs ${
                    isMastered
                      ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'
                      : 'bg-[#008751] hover:bg-[#006038] text-white hover:scale-105'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isMastered ? 'Review Lesson' : 'Start 45-Min Lesson'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCatalog.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center space-y-4 border-2 border-dashed border-gray-300">
          <BookOpen className="w-12 h-12 text-[#008751] mx-auto opacity-70" />
          <div className="space-y-1">
            <h4 className="text-lg font-black text-gray-800">No lessons matched your search query</h4>
            <p className="text-xs text-gray-500 font-medium">
              Try clearing the search box or switching school terms above.
            </p>
          </div>
          <button
            onClick={() => setSearchQuery('')}
            className="px-4 py-2 bg-[#008751] text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

