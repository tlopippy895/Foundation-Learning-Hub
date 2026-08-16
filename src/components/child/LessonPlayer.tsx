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
} from '../../types';
import { TEACHERS } from '../../data/teachers';
import { TeacherAvatar } from '../common/TeacherAvatar';
import { TeachingAidViewer } from '../teaching-aids/TeachingAidViewer';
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

  const teacher = TEACHERS[pupil.selectedTeacherId] || TEACHERS.teacher_amaka;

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
  }, [currentPhaseIndex]);

  const speakTeacherScript = (text: string) => {
    setIsSpeakingPhase(true);
    speechService.speak(text, {
      teacherId: pupil.selectedTeacherId,
      gender: teacher.voiceGender,
      pitch: teacher.voicePitch,
      rate: teacher.voiceRate,
      onStart: () => setIsSpeakingPhase(true),
      onEnd: () => setIsSpeakingPhase(false),
      onError: () => setIsSpeakingPhase(false),
    });
  };

  const handleAskTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!childQuestionText.trim()) return;

    setIsTeacherAnswering(true);
    try {
      const answer = await askAITeacher({
        teacherId: pupil.selectedTeacherId,
        pupilName: pupil.name,
        topic: lesson.topic,
        phaseTitle: phaseContent.title,
        childQuestion: childQuestionText,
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
          teacherId: pupil.selectedTeacherId,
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
      {/* Top Header Strip with Lesson Info & Exit Button */}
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

      {/* Main Lesson Stage Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Top: AI Teacher Interaction Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl p-6 border-2 border-[#E2E8F0] shadow-sm space-y-5">
            <TeacherAvatar
              teacherId={pupil.selectedTeacherId}
              isSpeaking={isSpeakingPhase}
              onSpeakAgain={() =>
                speakTeacherScript(teacherCustomAnswer || phaseContent.teacherScript)
              }
              speechText={teacherCustomAnswer || phaseContent.teacherScript}
              size="md"
            />

            {/* Live Ask Teacher Button */}
            <div className="pt-2 border-t border-[#E2E8F0]">
              <button
                onClick={() => setIsAskingTeacher(!isAskingTeacher)}
                className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-black py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Ask {teacher.name} a Question</span>
              </button>
            </div>

            {/* Ask Teacher Inline Drawer */}
            {isAskingTeacher && (
              <form onSubmit={handleAskTeacher} className="space-y-3 pt-2">
                <label className="text-xs font-black text-[#2D3748] block">
                  What is confusing you, {pupil.name}?
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={childQuestionText}
                    onChange={(e) => setChildQuestionText(e.target.value)}
                    placeholder="e.g. Can you explain skip counting again?"
                    className="flex-1 text-xs font-bold p-3 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
                  />
                  <button
                    type="submit"
                    disabled={isTeacherAnswering || !childQuestionText.trim()}
                    className="bg-[#008751] hover:bg-[#065F46] text-white p-3 rounded-2xl disabled:opacity-40 cursor-pointer transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                {isTeacherAnswering && (
                  <p className="text-xs text-[#008751] font-bold animate-pulse">
                    {teacher.name} is preparing a friendly answer...
                  </p>
                )}
              </form>
            )}

            {/* Lesson Objectives Checklist */}
            <div className="bg-[#FDFCF0] rounded-2xl p-4 border border-[#E2E8F0]">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-500 block mb-2.5">
                Lesson Objectives
              </span>
              <ul className="space-y-2">
                {lesson.learningObjectives.map((obj, i) => (
                  <li key={i} className="text-xs font-medium text-[#2D3748] flex items-start gap-2">
                    <span className="text-[#008751] font-black">✓</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Active Phase Content & Teaching Aid Stage (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E2E8F0] shadow-sm min-h-[500px] flex flex-col justify-between">
            {/* Phase Title Badge & Duration */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-5">
              <div>
                <span className="text-xs font-black text-[#92400E] bg-[#FEF3C7] px-3 py-1 rounded-full uppercase tracking-wider">
                  PART {phaseContent.phaseNumber} OF 6
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#1A202C] mt-2">{phaseContent.title}</h2>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 bg-[#EDF2F7] px-3.5 py-1.5 rounded-2xl border border-[#E2E8F0]">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>{phaseContent.durationMinutes} Minutes</span>
              </div>
            </div>

            {/* Dynamic Content based on Phase */}
            <div className="space-y-6 flex-1">
              {/* Key Points Cards */}
              {phaseContent.keyPoints && phaseContent.keyPoints.length > 0 && currentPhaseKey !== 'assessment' && currentPhaseKey !== 'feedback_recommendation' && (
                <div className="bg-[#FDFCF0] border-2 border-[#E2E8F0] rounded-3xl p-5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#1A202C] mb-3">
                    Key Ideas to Remember:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {phaseContent.keyPoints.map((pt, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs font-bold text-[#2D3748] bg-white p-3 rounded-2xl border border-[#E2E8F0] shadow-xs">
                        <span className="w-6 h-6 rounded-full bg-[#008751] text-white text-[11px] font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Teaching Aid Component (If present in phase) */}
              {phaseContent.teachingAid && currentPhaseKey !== 'guided_practice' && currentPhaseKey !== 'assessment' && currentPhaseKey !== 'feedback_recommendation' && (
                <div className="mt-2">
                  <TeachingAidViewer aidConfig={phaseContent.teachingAid} />
                </div>
              )}

              {/* PART 4: Guided Practice Interactive Question Engine */}
              {currentPhaseKey === 'guided_practice' && (
                <div className="space-y-5">
                  {currentGpQuestion ? (
                    <div className="space-y-5">
                      {/* Optional question visual aid */}
                      {currentGpQuestion.teachingAidRef && (
                        <TeachingAidViewer aidConfig={currentGpQuestion.teachingAidRef} />
                      )}

                      <div className="bg-[#FDFCF0] p-5 rounded-3xl border-2 border-[#E2E8F0]">
                        <div className="text-xs font-black text-[#008751] uppercase tracking-wider mb-1.5">
                          Practice Challenge {gpQuestionIndex + 1} of {phaseContent.guidedQuestions?.length || 1}
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-[#1A202C]">
                          {currentGpQuestion.prompt}
                        </h3>
                        {currentGpQuestion.subPrompt && (
                          <p className="text-xs font-medium text-gray-500 mt-1">{currentGpQuestion.subPrompt}</p>
                        )}
                      </div>

                      {/* Interactive Options Buttons */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {currentGpQuestion.options.map((opt) => {
                          const isSelected = selectedGpOption === opt.id;
                          return (
                            <button
                              key={opt.id}
                              onClick={() => handleCheckGpAnswer(currentGpQuestion, opt.id)}
                              className={`p-4 rounded-2xl border-2 text-sm sm:text-base font-black transition-all cursor-pointer flex items-center justify-center text-center ${
                                isSelected
                                  ? 'bg-[#008751] text-white border-[#008751] ring-4 ring-emerald-100 shadow-sm'
                                  : 'bg-[#FDFCF0] text-[#2D3748] border-[#E2E8F0] hover:border-[#008751] hover:bg-emerald-50/50'
                              }`}
                            >
                              {opt.text}
                            </button>
                          );
                        })}
                      </div>

                      {/* Patient Remediation Feedback Banner */}
                      {gpFeedback && (
                        <div
                          className={`p-5 rounded-3xl border-2 flex items-start gap-3 transition-all ${
                            gpFeedback.isCorrect
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                              : 'bg-[#FFFBEB] border-[#FCD34D] text-[#92400E]'
                          }`}
                        >
                          {gpFeedback.isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-[#008751] shrink-0 mt-0.5" />
                          ) : (
                            <Sparkles className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                          )}
                          <div className="text-xs sm:text-sm font-bold leading-relaxed">
                            {gpFeedback.message}
                          </div>
                        </div>
                      )}

                      {/* Next GP Question or Next Phase Button */}
                      <div className="flex items-center justify-end gap-3 pt-2">
                        {gpQuestionIndex < (phaseContent.guidedQuestions?.length || 1) - 1 ? (
                          <button
                            onClick={() => {
                              setGpQuestionIndex(gpQuestionIndex + 1);
                              setSelectedGpOption(null);
                              setGpFeedback(null);
                            }}
                            className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-3 rounded-2xl text-xs flex items-center gap-2 cursor-pointer transition-all shadow-xs"
                          >
                            <span>Next Practice Question</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setCurrentPhaseIndex(4)}
                            className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-black px-6 py-3 rounded-2xl text-xs flex items-center gap-2 cursor-pointer shadow-md transition-all"
                          >
                            <span>Proceed to Mastery Assessment (Part 5)</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500">No practice questions for this phase.</p>
                  )}
                </div>
              )}

              {/* PART 5: 5-Question Mastery Assessment */}
              {currentPhaseKey === 'assessment' && (
                <div className="space-y-6">
                  <div className="bg-emerald-50 p-5 rounded-3xl border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-black text-emerald-950">
                        Topic Mastery Quiz (5 Questions)
                      </h3>
                      <p className="text-xs text-emerald-800 font-medium mt-0.5">
                        Score 80%+ to achieve <strong>MASTERED</strong> status and earn your Star Trophy!
                      </p>
                    </div>
                    <span className="text-xs font-black bg-emerald-200 text-emerald-800 px-3.5 py-1.5 rounded-full">
                      Pass Mark: 80%
                    </span>
                  </div>

                  <div className="space-y-5">
                    {lesson.assessmentQuestions.map((q, idx) => {
                      const selectedOptionId = selectedAssessmentAnswers[q.id];
                      return (
                        <div
                          key={q.id}
                          className="bg-[#FDFCF0] rounded-3xl p-5 border-2 border-[#E2E8F0] space-y-4"
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#008751] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <div className="flex-1">
                              <h4 className="text-sm sm:text-base font-black text-[#1A202C]">
                                {q.prompt}
                              </h4>
                            </div>
                          </div>

                          {/* Visual aid if available */}
                          {q.teachingAidRef && (
                            <div className="my-2">
                              <TeachingAidViewer aidConfig={q.teachingAidRef} />
                            </div>
                          )}

                          {/* Choice Options */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {q.options.map((opt) => {
                              const isSelected = selectedOptionId === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  onClick={() => handleSelectAssessmentOption(q.id, opt.id)}
                                  className={`p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-bold text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                                    isSelected
                                      ? 'bg-[#008751] text-white border-[#008751] ring-2 ring-emerald-200 shadow-sm'
                                      : 'bg-white text-[#2D3748] border-[#E2E8F0] hover:border-emerald-300 hover:bg-emerald-50/50'
                                  }`}
                                >
                                  <span
                                    className={`w-6 h-6 rounded-full text-[10px] font-black flex items-center justify-center ${
                                      isSelected
                                        ? 'bg-white text-[#008751]'
                                        : 'bg-[#EDF2F7] text-gray-700'
                                    }`}
                                  >
                                    {opt.id.slice(-1).toUpperCase()}
                                  </span>
                                  <span>{opt.text}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Submit Assessment Button */}
                  <div className="pt-3 flex justify-end">
                    <button
                      onClick={handleSubmitAssessment}
                      disabled={
                        Object.keys(selectedAssessmentAnswers).length <
                        lesson.assessmentQuestions.length
                      }
                      className="bg-[#008751] hover:bg-[#065F46] text-white font-black text-sm sm:text-base px-8 py-4 rounded-2xl shadow-md disabled:opacity-40 cursor-pointer flex items-center gap-2 transition-all"
                    >
                      <Award className="w-5 h-5" />
                      <span>Submit Answers & Calculate Mastery</span>
                    </button>
                  </div>
                </div>
              )}

              {/* PART 6: Feedback and Recommendation Report */}
              {currentPhaseKey === 'feedback_recommendation' && finalProgressRecord && (
                <div className="space-y-6">
                  {/* Mastery Score Header Card */}
                  <div
                    className={`rounded-3xl p-8 text-center border-2 space-y-4 ${
                      finalProgressRecord.masteryStatus === 'MASTERED'
                        ? 'bg-emerald-50 border-[#008751]'
                        : finalProgressRecord.masteryStatus === 'DEVELOPING'
                        ? 'bg-blue-50 border-blue-400'
                        : 'bg-[#FFFBEB] border-[#FCD34D]'
                    }`}
                  >
                    <div className="text-5xl animate-bounce">
                      {finalProgressRecord.masteryStatus === 'MASTERED'
                        ? '🌟'
                        : finalProgressRecord.masteryStatus === 'DEVELOPING'
                        ? '🎯'
                        : '🌱'}
                    </div>

                    <div>
                      <span className="text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white shadow-xs border border-[#E2E8F0] text-[#1A202C]">
                        STATUS: {finalProgressRecord.masteryStatus.replace('_', ' ')}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#1A202C] mt-3">
                        Mastery Score: {finalProgressRecord.score}%
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
                        {finalProgressRecord.correctCount} out of {finalProgressRecord.totalQuestions} questions correct!
                      </p>
                    </div>

                    <div className="max-w-lg mx-auto bg-white p-5 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-semibold text-[#2D3748] shadow-xs">
                      "{finalProgressRecord.teacherFeedback}"
                    </div>

                    <div className="pt-2">
                      <div className="inline-block bg-[#1A202C] text-[#FCD34D] font-black px-5 py-2.5 rounded-2xl text-xs">
                        Action Plan: {finalProgressRecord.actionRecommendation}
                      </div>
                    </div>
                  </div>

                  {/* Actions after feedback */}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <button
                      onClick={onExit}
                      className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-3.5 rounded-2xl text-xs sm:text-sm cursor-pointer shadow-md transition-all"
                    >
                      Return to Learning Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setCurrentPhaseIndex(0);
                        setSelectedAssessmentAnswers({});
                        setIsAssessmentSubmitted(false);
                      }}
                      className="bg-white hover:bg-gray-50 text-[#2D3748] border-2 border-[#E2E8F0] font-black px-6 py-3.5 rounded-2xl text-xs sm:text-sm cursor-pointer transition-all"
                    >
                      Repeat This Lesson
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Stepper Buttons */}
            {currentPhaseKey !== 'assessment' && currentPhaseKey !== 'feedback_recommendation' && (
              <div className="pt-6 border-t border-[#E2E8F0] flex items-center justify-between">
                <button
                  onClick={() => setCurrentPhaseIndex(Math.max(0, currentPhaseIndex - 1))}
                  disabled={currentPhaseIndex === 0}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black bg-[#EDF2F7] hover:bg-gray-200 text-[#2D3748] border border-[#E2E8F0] disabled:opacity-30 cursor-pointer transition-all"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous Part
                </button>

                <button
                  onClick={() =>
                    setCurrentPhaseIndex(
                      Math.min(PHASES_ORDER.length - 1, currentPhaseIndex + 1)
                    )
                  }
                  className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black bg-[#008751] hover:bg-[#065F46] text-white shadow-xs cursor-pointer transition-all"
                >
                  <span>Next Part ({currentPhaseIndex + 2} of 6)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
