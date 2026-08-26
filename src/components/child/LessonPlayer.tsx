import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Award,
  Send,
  MessageSquare,
  Clock,
} from 'lucide-react';
import {
  Lesson,
  LessonPhase,
  Pupil,
  InteractiveQuestion,
  PupilProgress,
  MasteryStatus,
  TeacherId,
} from '../../types';
import { TEACHERS } from '../../data/teachers';
import { TeacherAvatar } from '../common/TeacherAvatar';
import { StandingTeacherWhiteboard } from '../classroom/StandingTeacherWhiteboard';
import { speechService } from '../../services/speech';
import { askAITeacher, getPatientRemediation, recordLessonProgress } from '../../services/api';

interface LessonPlayerProps {
  lesson: Lesson;
  pupil: Pupil;
  initialPhase?: LessonPhase;
  onExit: () => void;
  onLessonComplete?: (progress: PupilProgress) => void;
}

const PHASES_ORDER: LessonPhase[] = [
  'welcome_revision',
  'introduction',
  'teaching_explanation',
  'guided_practice',
  'assessment',
  'feedback_recommendation',
];

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  pupil,
  initialPhase = 'welcome_revision',
  onExit,
  onLessonComplete,
}) => {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState<number>(() => {
    const idx = (PHASES_ORDER as string[]).indexOf(initialPhase);
    return idx >= 0 ? idx : 0;
  });

  const [selectedTeacherId, setSelectedTeacherId] = useState<TeacherId>(
    pupil.selectedTeacherId || 'teacher_funmi'
  );
  const teacher = TEACHERS[selectedTeacherId] || TEACHERS.teacher_funmi;

  const currentPhaseKey = PHASES_ORDER[currentPhaseIndex];
  const phaseContent = lesson.phases[currentPhaseKey];

  // AI Ask Teacher Modal State
  const [isAskingTeacher, setIsAskingTeacher] = useState<boolean>(false);
  const [childQuestionText, setChildQuestionText] = useState<string>('');
  const [isTeacherAnswering, setIsTeacherAnswering] = useState<boolean>(false);
  const [teacherCustomAnswer, setTeacherCustomAnswer] = useState<string | null>(null);

  // Guided Practice State
  const [gpQuestionIndex, setGpQuestionIndex] = useState<number>(0);
  const [selectedGpOption, setSelectedGpOption] = useState<string | null>(null);
  const [gpFeedback, setGpFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  // Assessment Quiz State (Part 5)
  const [assessmentIndex, setAssessmentIndex] = useState<number>(0);
  const [selectedAssessmentAnswers, setSelectedAssessmentAnswers] = useState<Record<string, string>>({});
  const [assessmentFeedback, setAssessmentFeedback] = useState<Record<string, { isCorrect: boolean; message: string }>>({});
  const [isAssessmentSubmitted, setIsAssessmentSubmitted] = useState<boolean>(false);

  // Completed Mastery Progress
  const [finalProgressRecord, setFinalProgressRecord] = useState<PupilProgress | null>(null);
  const [isSpeakingPhase, setIsSpeakingPhase] = useState<boolean>(false);

  // Auto-speak on phase entry
  useEffect(() => {
    if (phaseContent?.teacherScript) {
      speakTeacherScript(phaseContent.teacherScript);
    }
    return () => {
      speechService.stop();
    };
  }, [currentPhaseIndex, selectedTeacherId]);

  const speakTeacherScript = (text: string) => {
    setIsSpeakingPhase(true);
    speechService.speak(text, {
      teacherId: selectedTeacherId,
      voicePattern: pupil.voicePattern || 'nigerian',
      gender: teacher.voiceGender,
      pitch: teacher.voicePitch,
      rate: teacher.voiceRate,
      onStart: () => setIsSpeakingPhase(true),
      onEnd: () => setIsSpeakingPhase(false),
      onError: () => setIsSpeakingPhase(false),
    });
  };

  const handleAskTeacher = async (questionText: string) => {
    if (!questionText.trim()) return;

    setIsTeacherAnswering(true);
    try {
      const answer = await askAITeacher({
        teacherId: selectedTeacherId,
        pupilName: pupil.name,
        topic: lesson.topic,
        phaseTitle: phaseContent.title,
        childQuestion: questionText,
      });
      setTeacherCustomAnswer(answer);
      speakTeacherScript(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTeacherAnswering(false);
    }
  };

  // Handle Guided Practice Answer
  const handleCheckGpAnswer = async (question: InteractiveQuestion, optionId: string) => {
    setSelectedGpOption(optionId);
    const isCorrect = optionId === question.correctOptionId;
    const selectedOption = question.options.find((o) => o.id === optionId);

    if (isCorrect) {
      const randomPraise = teacher.encouragements[Math.floor(Math.random() * teacher.encouragements.length)];
      const msg = `${randomPraise} That is correct!`;
      setGpFeedback({ isCorrect: true, message: msg });
      speakTeacherScript(msg);
    } else {
      // Patient Remediation without "Wrong answer"
      let remediation = question.patientRemediation;
      try {
        const aiRemediation = await getPatientRemediation({
          teacherId: selectedTeacherId,
          pupilName: pupil.name,
          questionPrompt: question.prompt,
          selectedAnswer: selectedOption?.text || '',
          correctAnswer: question.options.find((o) => o.id === question.correctOptionId)?.text || '',
          topic: lesson.topic,
        });
        if (aiRemediation) remediation = aiRemediation;
      } catch (err) {
        // Fallback to static patient remediation
      }

      setGpFeedback({ isCorrect: false, message: remediation });
      speakTeacherScript(remediation);
    }
  };

  // Handle Assessment Answer Selection
  const handleSelectAssessmentOption = (questionId: string, optionId: string) => {
    setSelectedAssessmentAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  // Submit Assessment (Part 5)
  const handleSubmitAssessment = async () => {
    const questions = lesson.assessmentQuestions;
    let correctCount = 0;
    const feedbackMap: Record<string, { isCorrect: boolean; message: string }> = {};
    const weakAreas: string[] = [];
    const strongAreas: string[] = [];

    for (const q of questions) {
      const chosen = selectedAssessmentAnswers[q.id];
      const isCorrect = chosen === q.correctOptionId;
      if (isCorrect) {
        correctCount++;
        strongAreas.push(q.prompt.slice(0, 30));
        feedbackMap[q.id] = { isCorrect: true, message: 'Excellent! Correct answer.' };
      } else {
        weakAreas.push(q.prompt.slice(0, 30));
        feedbackMap[q.id] = { isCorrect: false, message: q.patientRemediation };
      }
    }

    const score = Math.round((correctCount / questions.length) * 100);

    let status: MasteryStatus = 'DEVELOPING';
    let recommendation = '';
    let teacherNote = '';

    if (score >= 80) {
      status = 'MASTERED';
      recommendation = 'Ready for the next lesson topic! Mastered successfully.';
      teacherNote = `Superstar work, ${pupil.name}! You scored ${score}%. You have completely mastered ${lesson.topic}!`;
      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {}
    } else if (score >= 70) {
      status = 'DEVELOPING';
      recommendation = 'Review guided practice and take extra practice questions.';
      teacherNote = `Good attempt, ${pupil.name}! You scored ${score}%. You are developing well. Let us do a few more practice questions.`;
    } else if (score >= 50) {
      status = 'NEEDS_SUPPORT';
      recommendation = 'Repeat the teaching explanation and counters exercise.';
      teacherNote = `Well done for trying your best, ${pupil.name}! You scored ${score}%. Let us repeat the difficult section together.`;
    } else {
      status = 'INTERVENTION_REQUIRED';
      recommendation = 'Reteach using simpler concrete teaching aids before proceeding.';
      teacherNote = `No shaking at all, my champion! We will reteach this with friendly visual counters until you understand completely.`;
    }

    setAssessmentFeedback(feedbackMap);
    setIsAssessmentSubmitted(true);

    const savedProgress = await recordLessonProgress({
      pupilId: pupil.id,
      lessonId: lesson.id,
      subject: lesson.subject,
      topic: lesson.topic,
      week: lesson.week,
      classLevel: lesson.classLevel,
      score,
      correctCount,
      totalQuestions: questions.length,
      weakAreas,
      strongAreas,
      teacherFeedback: teacherNote,
      actionRecommendation: recommendation,
    });

    setFinalProgressRecord(savedProgress);
    onLessonComplete?.(savedProgress);

    // Auto advance to feedback phase
    setCurrentPhaseIndex(5);
  };

  const currentGpQuestion = phaseContent?.guidedQuestions?.[gpQuestionIndex];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
      {/* Top Header Strip with Lesson Info & 45-Minute Lesson Navigator */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#E2E8F0] shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="p-2.5 rounded-2xl border-2 border-[#E2E8F0] bg-white hover:bg-gray-50 text-[#2D3748] transition-all cursor-pointer shadow-xs"
            title="Back to Lessons"
          >
            <ChevronLeft className="w-5 h-5 text-[#008751]" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black bg-emerald-50 text-[#008751] border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                {lesson.subject} • Week {lesson.week}
              </span>
              <span className="text-xs text-gray-500 font-bold">{lesson.classLevel}</span>
            </div>
            <h1 className="text-base sm:text-xl font-black text-[#1A202C] leading-tight mt-0.5">
              {lesson.topic}
            </h1>
          </div>
        </div>

        {/* 45-Minute Lesson Timeline Navigator */}
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {PHASES_ORDER.map((phaseKey, idx) => {
            const isActive = currentPhaseIndex === idx;
            const isCompleted = currentPhaseIndex > idx;
            return (
              <button
                key={phaseKey}
                onClick={() => {
                  setCurrentPhaseIndex(idx);
                  setTeacherCustomAnswer(null);
                }}
                className={`px-3 py-1.5 rounded-2xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#008751] text-white shadow-xs ring-2 ring-emerald-600'
                    : isCompleted
                    ? 'bg-emerald-50 text-[#008751] border border-emerald-200'
                    : 'bg-[#EDF2F7] text-gray-500 hover:text-gray-900 border border-[#E2E8F0]'
                }`}
              >
                <span>Part {idx + 1}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-[#008751]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Classroom Stage: Standing Teacher & Active Interactive Whiteboard */}
      <StandingTeacherWhiteboard
        lesson={lesson}
        pupil={pupil}
        currentPhaseKey={currentPhaseKey}
        currentPhaseIndex={currentPhaseIndex}
        phaseContent={phaseContent}
        teacher={teacher}
        isSpeaking={isSpeakingPhase}
        onSpeakAgain={() =>
          speakTeacherScript(teacherCustomAnswer || phaseContent.teacherScript)
        }
        onAskTeacher={handleAskTeacher}
        isTeacherAnswering={isTeacherAnswering}
        teacherCustomAnswer={teacherCustomAnswer}
        onSelectTeacher={(id) => setSelectedTeacherId(id)}
        currentGpQuestion={currentGpQuestion}
        gpQuestionIndex={gpQuestionIndex}
        totalGpQuestions={phaseContent.guidedQuestions?.length || 1}
        selectedGpOption={selectedGpOption}
        gpFeedback={gpFeedback}
        onSelectGpOption={handleCheckGpAnswer}
        onNextGpQuestion={() => {
          setGpQuestionIndex(gpQuestionIndex + 1);
          setSelectedGpOption(null);
          setGpFeedback(null);
        }}
        onProceedToAssessment={() => setCurrentPhaseIndex(4)}
        selectedAssessmentAnswers={selectedAssessmentAnswers}
        onSelectAssessmentOption={handleSelectAssessmentOption}
        onSubmitAssessment={handleSubmitAssessment}
        finalProgressRecord={finalProgressRecord}
        onExit={onExit}
        onRepeatLesson={() => {
          setCurrentPhaseIndex(0);
          setSelectedAssessmentAnswers({});
          setIsAssessmentSubmitted(false);
          setFinalProgressRecord(null);
        }}
      />

      {/* Bottom Lesson Part Navigation Controls */}
      {currentPhaseKey !== 'assessment' && currentPhaseKey !== 'feedback_recommendation' && (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-[#E2E8F0] shadow-sm flex items-center justify-between">
          <button
            onClick={() => setCurrentPhaseIndex(Math.max(0, currentPhaseIndex - 1))}
            disabled={currentPhaseIndex === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black bg-[#EDF2F7] hover:bg-gray-200 text-[#2D3748] border border-[#E2E8F0] disabled:opacity-30 cursor-pointer transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Part</span>
          </button>

          <button
            onClick={() =>
              setCurrentPhaseIndex(
                Math.min(PHASES_ORDER.length - 1, currentPhaseIndex + 1)
              )
            }
            className="flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black bg-[#008751] hover:bg-[#065F46] text-white shadow-xs cursor-pointer transition-all"
          >
            <span>Next Part ({currentPhaseIndex + 2} of 6)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

