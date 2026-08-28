import React, { useState, useRef, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  Send,
  PenTool,
  Eraser,
  RotateCcw,
  Palette,
  Eye,
  EyeOff,
  UserCheck,
  MessageCircle,
  Lightbulb,
  Play,
} from 'lucide-react';
import { Lesson, LessonPhase, Pupil, TeacherProfile, TeachingAidConfig, InteractiveQuestion, TeacherId } from '../../types';
import { TEACHERS } from '../../data/teachers';
import { TeachingAidViewer } from '../teaching-aids/TeachingAidViewer';
import { VisualWhiteboardDemonstrator } from './VisualWhiteboardDemonstrator';
import { speechService } from '../../services/speech';

interface StandingTeacherWhiteboardProps {
  lesson: Lesson;
  pupil: Pupil;
  currentPhaseKey: LessonPhase;
  currentPhaseIndex: number;
  phaseContent: any;
  teacher: TeacherProfile;
  isSpeaking: boolean;
  onSpeakAgain: () => void;
  onAskTeacher: (question: string) => Promise<void>;
  isTeacherAnswering: boolean;
  teacherCustomAnswer: string | null;
  onSelectTeacher?: (teacherId: TeacherId) => void;
  // Guided practice props
  currentGpQuestion?: InteractiveQuestion;
  gpQuestionIndex?: number;
  totalGpQuestions?: number;
  selectedGpOption?: string | null;
  gpFeedback?: { isCorrect: boolean; message: string } | null;
  onSelectGpOption?: (question: InteractiveQuestion, optionId: string) => void;
  onNextGpQuestion?: () => void;
  onProceedToAssessment?: () => void;
  // Assessment props
  selectedAssessmentAnswers?: Record<string, string>;
  onSelectAssessmentOption?: (questionId: string, optionId: string) => void;
  onSubmitAssessment?: () => void;
  // Feedback props
  finalProgressRecord?: any;
  onExit?: () => void;
  onRepeatLesson?: () => void;
}

export const StandingTeacherWhiteboard: React.FC<StandingTeacherWhiteboardProps> = ({
  lesson,
  pupil,
  currentPhaseKey,
  currentPhaseIndex,
  phaseContent,
  teacher,
  isSpeaking,
  onSpeakAgain,
  onAskTeacher,
  isTeacherAnswering,
  teacherCustomAnswer,
  onSelectTeacher,
  currentGpQuestion,
  gpQuestionIndex = 0,
  totalGpQuestions = 1,
  selectedGpOption,
  gpFeedback,
  onSelectGpOption,
  onNextGpQuestion,
  onProceedToAssessment,
  selectedAssessmentAnswers = {},
  onSelectAssessmentOption,
  onSubmitAssessment,
  finalProgressRecord,
  onExit,
  onRepeatLesson,
}) => {
  const [isAsking, setIsAsking] = useState(false);
  const [childQuestion, setChildQuestion] = useState('');
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [markerColor, setMarkerColor] = useState<string>('#1E40AF'); // Default blue dry-erase
  const [markerSize, setMarkerSize] = useState<number>(3);
  const [activeTab, setActiveTab] = useState<'board' | 'notes'>('board');
  const [activePointerIndex, setActivePointerIndex] = useState<number>(0);
  const [speechState, setSpeechState] = useState<{
    isSpeaking: boolean;
    sentenceIndex: number;
    totalSentences: number;
    currentSentence: string;
  }>({
    isSpeaking: false,
    sentenceIndex: 0,
    totalSentences: 0,
    currentSentence: '',
  });

  // Subscribe to real-time speech controller state for 1:1 voice-to-text alignment
  useEffect(() => {
    const unsubscribe = speechService.subscribe((state) => {
      setSpeechState({
        isSpeaking: state.isSpeaking,
        sentenceIndex: state.sentenceIndex,
        totalSentences: state.totalSentences,
        currentSentence: state.currentSentence,
      });
    });
    return () => {
      unsubscribe();
    };
  }, []);

  // Whiteboard drawing canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Resize canvas to match display size for crisp rendering on high-DPI screens and mobile
  useEffect(() => {
    const updateCanvasSize = () => {
      const canvas = canvasRef.current;
      const container = canvasContainerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Maintain internal drawing buffer
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx && canvas.width > 0 && canvas.height > 0) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        if (tempCanvas.width > 0 && tempCanvas.height > 0) {
          ctx.drawImage(tempCanvas, 0, 0, rect.width, rect.height);
        }
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, [isDrawingMode]);

  // Auto-cycle laser pointer on key points during explanation
  useEffect(() => {
    if (phaseContent?.keyPoints && phaseContent.keyPoints.length > 0) {
      const interval = setInterval(() => {
        setActivePointerIndex((prev) => (prev + 1) % phaseContent.keyPoints.length);
      }, 4500);
      return () => clearInterval(interval);
    }
  }, [phaseContent]);

  // Helper to get coordinates
  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientX : 'clientX' in e ? e.clientX : 0;
    const clientY = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientY : 'clientY' in e ? e.clientY : 0;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  // Handle pupil drawing on whiteboard
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = markerColor;
    ctx.lineWidth = markerSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !isDrawingMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
  };

  const handleAskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!childQuestion.trim()) return;
    await onAskTeacher(childQuestion);
    setChildQuestion('');
  };

  const standingImage = teacher.standingAvatarUrl || teacher.avatarUrl;

  return (
    <div className="w-full space-y-4">
      {/* Classroom Stage Layout: Standing Teacher (Left) + Interactive Whiteboard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ========================================================================= */}
        {/* LEFT: STANDING TEACHER PRESENTER STAGE (4 Columns)                         */}
        {/* ========================================================================= */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Standing Teacher Figure Card */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#E2E8F0] shadow-sm relative overflow-hidden flex flex-col items-center">
            
            {/* Header Badge & Switch Teacher Option */}
            <div className="w-full flex items-center justify-between mb-3">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#008751] bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
                <span>🇳🇬</span>
                <span>Active Home Teacher</span>
              </span>

              {/* Quick Teacher Switcher */}
              {onSelectTeacher && (
                <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => onSelectTeacher('teacher_funmi')}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                      teacher.id === 'teacher_funmi'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Funmi
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTeacher('teacher_amaka')}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                      teacher.id === 'teacher_amaka'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Amaka
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectTeacher('teacher_tunde')}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                      teacher.id === 'teacher_tunde'
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Tunde
                  </button>
                </div>
              )}
            </div>

            {/* Standing Teacher Visual Frame */}
            <div className="relative w-full max-w-[280px] h-[360px] sm:h-[400px] rounded-3xl overflow-hidden bg-gradient-to-b from-amber-50 via-orange-50/40 to-emerald-50/50 border-2 border-[#E2E8F0] shadow-inner flex items-center justify-center group">
              
              {/* Classroom Background Decorative Props */}
              <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#008751_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Standing Teacher Full Avatar Portrait */}
              <img
                src={standingImage}
                alt={teacher.name}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                  isSpeaking ? 'scale-105 filter drop-shadow-md' : 'scale-100'
                }`}
              />

              {/* Live Teaching Pointer / Action Indicator */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] p-2 rounded-2xl shadow-md flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                  <span className="text-[11px] font-black text-gray-800 truncate">
                    {isSpeaking ? `${teacher.name} is speaking...` : `Standing at Whiteboard`}
                  </span>
                </div>
                <button
                  onClick={onSpeakAgain}
                  className="p-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#008751] cursor-pointer transition-all shrink-0"
                  title="Listen to Teacher's explanation again"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Speaking Audio Wave Visualizer */}
              {isSpeaking && (
                <div className="absolute top-3 right-3 bg-[#008751] text-white px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1.5 shadow-md animate-pulse">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Speaking</span>
                </div>
              )}
            </div>

            {/* Teacher Details & Live Speech Bubble with Synchronized Text Tracking */}
            <div className="w-full mt-4 space-y-3">
              <div className="bg-[#FDFCF0] border-2 border-[#E2E8F0] rounded-2xl p-3.5 relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-black text-[#1A202C]">{teacher.name}</h3>
                    {isSpeaking && (
                      <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-black animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                        Speaking
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-amber-700">{teacher.title}</span>
                </div>

                {/* Script with Real-Time Sentence Alignment */}
                {(() => {
                  const rawText = teacherCustomAnswer || phaseContent?.teacherScript || teacher.tagline;
                  const sentences = speechService.splitIntoSentences(rawText);

                  return (
                    <div className="space-y-1.5 text-xs text-[#2D3748] font-medium leading-relaxed">
                      {sentences.map((sentence, idx) => {
                        const isCurrent = isSpeaking && speechState.sentenceIndex === idx;
                        return (
                          <span
                            key={idx}
                            className={`inline transition-all duration-300 rounded-md px-1 py-0.5 mr-1 ${
                              isCurrent
                                ? 'bg-emerald-200 text-emerald-950 font-bold shadow-xs border-b-2 border-emerald-500'
                                : 'text-gray-700'
                            }`}
                          >
                            {sentence}{' '}
                          </span>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* Audio Action Toolbar for the Child */}
                <div className="mt-3 pt-2.5 border-t border-gray-200 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-gray-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>{pupil.voicePattern === 'phonics' ? '🔤 Phonics Tone' : '🇳🇬 Normal Nigerian Teacher Tone'}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isSpeaking ? (
                      <button
                        type="button"
                        onClick={() => speechService.stop()}
                        className="px-2.5 py-1 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer border border-red-200"
                        title="Pause Teacher Audio"
                      >
                        <VolumeX className="w-3 h-3" />
                        <span>Stop Voice</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onSpeakAgain}
                        className="px-2.5 py-1 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer border border-emerald-300 shadow-xs"
                        title="Listen to Teacher's explanation again"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Listen Again</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Ask Question to Standing Teacher Button */}
              <button
                type="button"
                onClick={() => setIsAsking(!isAsking)}
                className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-black py-2.5 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Ask {teacher.name} a Question</span>
              </button>

              {/* Inline Ask Teacher Form */}
              {isAsking && (
                <form onSubmit={handleAskSubmit} className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={childQuestion}
                    onChange={(e) => setChildQuestion(e.target.value)}
                    placeholder={`e.g. Teacher ${teacher.name.split(' ')[1]}, explain step 2 again?`}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border-2 border-[#E2E8F0] focus:border-[#008751] focus:outline-none bg-[#FDFCF0]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="submit"
                      disabled={isTeacherAnswering || !childQuestion.trim()}
                      className="flex-1 bg-[#008751] hover:bg-[#065F46] text-white py-2 px-3 rounded-xl text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center justify-center gap-1.5 transition-all shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isTeacherAnswering ? 'Teacher is thinking...' : 'Send to Teacher'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAsking(false)}
                      className="text-xs text-gray-500 hover:text-gray-800 px-2 py-1 font-bold"
                    >
                      Close
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Quick Learning Goals Card */}
          <div className="bg-white rounded-3xl p-5 border-2 border-[#E2E8F0] shadow-sm space-y-4">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-500 block mb-2">
                Today's Board Mission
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

            {/* Child-facing encouragement creed */}
            <div className="bg-[#F0FDF4] border border-emerald-200 rounded-2xl p-3 text-xs space-y-1.5">
              <span className="text-[10px] font-black uppercase text-[#008751] tracking-wider block">
                Pupil Creed
              </span>
              <div className="space-y-1 font-bold text-gray-800 text-[11px]">
                <p className="flex items-center gap-1.5">
                  <span className="text-emerald-600">🌱</span> Learn at your own pace.
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="text-emerald-600">🔁</span> Try again.
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="text-emerald-600">🙋🏾</span> Ask questions.
                </p>
                <p className="flex items-center gap-1.5 text-[#008751] font-black">
                  <span className="text-amber-500">⭐</span> Master it.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT: THE REALISTIC CLASSROOM WHITEBOARD (8 Columns)                      */}
        {/* ========================================================================= */}
        <div className="lg:col-span-8 flex flex-col gap-3">

          {/* Whiteboard Frame (Metallic Bezel, Magnetic Surface, Marker Tray) */}
          <div className="relative bg-[#F8FAFC] rounded-3xl border-8 border-[#CBD5E1] shadow-2xl p-4 sm:p-6 overflow-hidden flex flex-col justify-between min-h-[620px]">
            
            {/* Top Corner Metallic Screws */}
            <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-[#94A3B8] border border-gray-400 shadow-inner" />
            <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#94A3B8] border border-gray-400 shadow-inner" />
            <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-[#94A3B8] border border-gray-400 shadow-inner" />
            <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full bg-[#94A3B8] border border-gray-400 shadow-inner" />

            {/* Whiteboard Header Stamped in Teacher Handwriting Style */}
            <div className="border-b-2 border-dashed border-[#CBD5E1] pb-3 mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black bg-blue-100 text-blue-900 border border-blue-200 px-2.5 py-0.5 rounded-lg">
                  {lesson.subject}
                </span>
                <span className="text-[11px] font-black bg-emerald-100 text-emerald-900 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                  {lesson.classLevel} • Week {lesson.week}
                </span>
                <span className="text-xs font-black text-gray-700 hidden sm:inline">
                  Part {currentPhaseIndex + 1}: {phaseContent?.title}
                </span>
              </div>

              {/* Whiteboard Pupil Tools (Draw / Marker / Eraser Mode) */}
              <div className="flex items-center gap-1.5 bg-white border border-[#CBD5E1] p-1.5 rounded-2xl shadow-xs">
                <button
                  type="button"
                  onClick={() => setIsDrawingMode(!isDrawingMode)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isDrawingMode
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  title="Toggle pupil whiteboard marker to draw along"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>{isDrawingMode ? 'Drawing On' : 'Write on Board'}</span>
                </button>

                {isDrawingMode && (
                  <>
                    <button
                      type="button"
                      onClick={() => setMarkerColor('#1E40AF')}
                      className={`w-5 h-5 rounded-full bg-blue-700 border-2 ${
                        markerColor === '#1E40AF' ? 'border-black ring-2 ring-blue-300' : 'border-transparent'
                      }`}
                      title="Blue Marker"
                    />
                    <button
                      type="button"
                      onClick={() => setMarkerColor('#DC2626')}
                      className={`w-5 h-5 rounded-full bg-red-600 border-2 ${
                        markerColor === '#DC2626' ? 'border-black ring-2 ring-red-300' : 'border-transparent'
                      }`}
                      title="Red Marker"
                    />
                    <button
                      type="button"
                      onClick={() => setMarkerColor('#059669')}
                      className={`w-5 h-5 rounded-full bg-emerald-600 border-2 ${
                        markerColor === '#059669' ? 'border-black ring-2 ring-emerald-300' : 'border-transparent'
                      }`}
                      title="Green Marker"
                    />
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold"
                      title="Erase pupil drawings"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Main Interactive Whiteboard Work Area */}
            <div ref={canvasContainerRef} className="relative flex-1 space-y-4">
              
              {/* Optional Pupil Drawing Overlay Canvas */}
              {isDrawingMode && (
                <canvas
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="absolute inset-0 z-30 w-full h-full cursor-crosshair rounded-2xl touch-none"
                />
              )}

              {/* ============================================================= */}
              {/* PART 1 & 2 & 3: TEACHER LESSON EXPLANATION & WORKINGS ON BOARD */}
              {/* ============================================================= */}
              {currentPhaseKey !== 'guided_practice' && currentPhaseKey !== 'assessment' && currentPhaseKey !== 'feedback_recommendation' && (
                <div className="space-y-4">
                  
                  {/* Topic Title Written on Whiteboard in Teacher Heading Style */}
                  <div className="bg-white/90 backdrop-blur-xs border-2 border-dashed border-blue-300 rounded-2xl p-4 shadow-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                        <PenTool className="w-3 h-3 text-blue-600" />
                        <span>Teacher's Whiteboard Topic & Scope</span>
                      </span>
                      <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        Duration: {phaseContent.durationMinutes} mins
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1A202C] tracking-tight">
                      {lesson.topic}
                    </h2>
                    {lesson.subTopic && (
                      <p className="text-xs font-semibold text-gray-600 mt-0.5">{lesson.subTopic}</p>
                    )}
                  </div>

                  {/* Visual Whiteboard Demonstrator with Teacher Pointer & Live Step Workings */}
                  <VisualWhiteboardDemonstrator
                    topic={lesson.topic}
                    subject={lesson.subject}
                    classLevel={lesson.classLevel}
                    phaseTitle={phaseContent.title}
                    keyPoints={phaseContent?.keyPoints || []}
                    teacher={teacher}
                    activeStepIndex={activePointerIndex}
                    onStepChange={(idx) => setActivePointerIndex(idx)}
                    isTeacherSpeaking={isSpeaking}
                  />

                  {/* Active Teaching Aid Pinned Magnetically to Whiteboard */}
                  {phaseContent?.teachingAid && (
                    <div className="bg-white border-2 border-[#CBD5E1] rounded-3xl p-4 sm:p-5 shadow-sm relative">
                      {/* Decorative Whiteboard Magnets on Corners */}
                      <div className="absolute top-2 left-2 w-3.5 h-3.5 rounded-full bg-red-500 shadow-xs border border-white" />
                      <div className="absolute top-2 right-2 w-3.5 h-3.5 rounded-full bg-blue-500 shadow-xs border border-white" />
                      
                      <div className="mb-3 text-center">
                        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-300 px-3.5 py-1 rounded-full">
                          📌 Concrete Classroom Teaching Aid: {phaseContent.teachingAid.title}
                        </span>
                      </div>
                      <TeachingAidViewer aidConfig={phaseContent.teachingAid} />
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================= */}
              {/* PART 4: GUIDED PRACTICE INTERACTIVE WHITEBOARD PROBLEM         */}
              {/* ============================================================= */}
              {currentPhaseKey === 'guided_practice' && currentGpQuestion && (
                <div className="space-y-4">
                  <div className="bg-white border-2 border-emerald-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#008751] uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                        Board Challenge {gpQuestionIndex + 1} of {totalGpQuestions}
                      </span>
                      <span className="text-xs font-bold text-gray-500">Click correct solution</span>
                    </div>

                    <h3 className="text-base sm:text-xl font-black text-[#1A202C] leading-snug">
                      {currentGpQuestion.prompt}
                    </h3>
                    {currentGpQuestion.subPrompt && (
                      <p className="text-xs font-medium text-gray-600">{currentGpQuestion.subPrompt}</p>
                    )}

                    {/* Question visual aid if attached */}
                    {currentGpQuestion.teachingAidRef && (
                      <div className="pt-2">
                        <TeachingAidViewer aidConfig={currentGpQuestion.teachingAidRef} />
                      </div>
                    )}

                    {/* Multiple Choice Options on Whiteboard */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      {currentGpQuestion.options.map((opt) => {
                        const isSelected = selectedGpOption === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onSelectGpOption?.(currentGpQuestion, opt.id)}
                            className={`p-4 rounded-2xl border-2 text-sm sm:text-base font-black transition-all cursor-pointer flex items-center justify-center text-center ${
                              isSelected
                                ? 'bg-[#008751] text-white border-[#008751] ring-4 ring-emerald-100 shadow-sm'
                                : 'bg-[#FDFCF0] text-[#2D3748] border-[#CBD5E1] hover:border-[#008751] hover:bg-emerald-50/50'
                            }`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>

                    {/* Remediation / Praise Feedback on Whiteboard */}
                    {gpFeedback && (
                      <div
                        className={`p-4 sm:p-5 rounded-2xl border-2 flex items-start gap-3 transition-all ${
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

                    {/* Navigation Buttons for Guided Practice */}
                    <div className="flex items-center justify-end gap-3 pt-2">
                      {gpQuestionIndex < totalGpQuestions - 1 ? (
                        <button
                          type="button"
                          onClick={onNextGpQuestion}
                          className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-2.5 rounded-2xl text-xs flex items-center gap-2 cursor-pointer transition-all shadow-xs"
                        >
                          <span>Next Board Question</span>
                          <span>→</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onProceedToAssessment}
                          className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-black px-6 py-2.5 rounded-2xl text-xs flex items-center gap-2 cursor-pointer shadow-md transition-all"
                        >
                          <span>Proceed to Mastery Assessment (Part 5)</span>
                          <span>→</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* PART 5: MASTERY ASSESSMENT QUIZ ON WHITEBOARD                  */}
              {/* ============================================================= */}
              {currentPhaseKey === 'assessment' && (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-emerald-950">Whiteboard Mastery Quiz</h3>
                      <p className="text-xs text-emerald-800 font-medium">Answer all 5 questions on the board. (80% to Master)</p>
                    </div>
                    <span className="text-xs font-black bg-emerald-200 text-emerald-900 px-3 py-1 rounded-full">
                      Pass: 80%
                    </span>
                  </div>

                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
                    {lesson.assessmentQuestions.map((q, idx) => {
                      const selectedOpt = selectedAssessmentAnswers[q.id];
                      return (
                        <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-[#CBD5E1] space-y-3">
                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-[#008751] text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <h4 className="text-xs sm:text-sm font-black text-[#1A202C]">{q.prompt}</h4>
                          </div>

                          {q.teachingAidRef && (
                            <div className="my-1">
                              <TeachingAidViewer aidConfig={q.teachingAidRef} />
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt) => {
                              const isSel = selectedOpt === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => onSelectAssessmentOption?.(q.id, opt.id)}
                                  className={`p-2.5 rounded-xl border-2 text-xs font-bold text-left transition-all cursor-pointer flex items-center gap-2 ${
                                    isSel
                                      ? 'bg-[#008751] text-white border-[#008751] ring-2 ring-emerald-200'
                                      : 'bg-[#FDFCF0] text-[#2D3748] border-[#E2E8F0] hover:border-emerald-300'
                                  }`}
                                >
                                  <span
                                    className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                                      isSel ? 'bg-white text-[#008751]' : 'bg-gray-200 text-gray-700'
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

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={onSubmitAssessment}
                      disabled={Object.keys(selectedAssessmentAnswers).length < lesson.assessmentQuestions.length}
                      className="bg-[#008751] hover:bg-[#065F46] text-white font-black text-xs sm:text-sm px-6 py-3 rounded-2xl shadow-md disabled:opacity-40 cursor-pointer transition-all"
                    >
                      Submit Whiteboard Answers & Check Mastery
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* PART 6: MASTERY CELEBRATION & FEEDBACK ON WHITEBOARD           */}
              {/* ============================================================= */}
              {currentPhaseKey === 'feedback_recommendation' && finalProgressRecord && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 text-center space-y-4 shadow-sm">
                  <div className="text-5xl">
                    {finalProgressRecord.masteryStatus === 'MASTERED' ? '🌟' : '🎯'}
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                      STATUS: {finalProgressRecord.masteryStatus.replace('_', ' ')}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#1A202C] mt-2">
                      Mastery Score: {finalProgressRecord.score}%
                    </h3>
                  </div>

                  <div className="max-w-md mx-auto bg-[#FDFCF0] p-4 rounded-2xl border border-[#CBD5E1] text-xs sm:text-sm font-semibold text-gray-800">
                    "{finalProgressRecord.teacherFeedback}"
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onExit}
                      className="bg-[#008751] hover:bg-[#065F46] text-white font-black px-6 py-3 rounded-2xl text-xs cursor-pointer shadow-md"
                    >
                      Return to Learning Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={onRepeatLesson}
                      className="bg-white hover:bg-gray-50 text-[#2D3748] border-2 border-[#CBD5E1] font-black px-6 py-3 rounded-2xl text-xs cursor-pointer"
                    >
                      Repeat Lesson on Board
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Physical Marker Tray on Whiteboard */}
            <div className="mt-4 pt-3 border-t-4 border-[#94A3B8] bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-b-2xl p-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                {/* Physical Dry-Erase Pens in Tray */}
                <div className="flex items-center gap-1.5">
                  <div className="w-7 sm:w-8 h-2.5 rounded-full bg-blue-700 shadow-xs" title="Blue Dry-Erase Pen" />
                  <div className="w-7 sm:w-8 h-2.5 rounded-full bg-red-600 shadow-xs" title="Red Dry-Erase Pen" />
                  <div className="w-7 sm:w-8 h-2.5 rounded-full bg-emerald-600 shadow-xs" title="Green Dry-Erase Pen" />
                  <div className="w-7 sm:w-8 h-2.5 rounded-full bg-black shadow-xs" title="Black Dry-Erase Pen" />
                </div>
                {/* Board Duster / Eraser */}
                <div className="bg-amber-800 text-amber-100 px-2 py-0.5 rounded text-[10px] font-bold shadow-xs flex items-center gap-1">
                  <Eraser className="w-2.5 h-2.5" />
                  <span>Duster</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] font-bold text-gray-500 flex-wrap">
                <span className="text-[#008751] font-black">BRIGHTLY HOME LESSON</span>
                <span className="hidden xs:inline">•</span>
                <span className="font-extrabold text-emerald-800 hidden xs:inline">Learn. Understand. Practice. Master.</span>
                <span className="hidden sm:inline">•</span>
                <span className="italic text-gray-600 hidden md:inline">"Teach for Mastery Before Speed"</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
