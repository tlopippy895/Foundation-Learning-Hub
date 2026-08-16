import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Play,
  RotateCcw,
  Volume2,
  CheckCircle2,
  Lightbulb,
  Layers,
  ArrowRight,
  HelpCircle,
  Eye,
} from 'lucide-react';
import { speechService } from '../../services/speech';
import { TeacherProfile } from '../../types';

interface VisualWhiteboardDemonstratorProps {
  topic: string;
  subject: string;
  classLevel: string;
  phaseTitle: string;
  keyPoints: string[];
  teacher: TeacherProfile;
  activeStepIndex: number;
  onStepChange: (index: number) => void;
  isTeacherSpeaking: boolean;
}

export const VisualWhiteboardDemonstrator: React.FC<VisualWhiteboardDemonstratorProps> = ({
  topic,
  subject,
  classLevel,
  phaseTitle,
  keyPoints = [],
  teacher,
  activeStepIndex,
  onStepChange,
  isTeacherSpeaking,
}) => {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoStep, setDemoStep] = useState<number>(0);
  const [activePhonicsSound, setActivePhonicsSound] = useState<string | null>(null);
  const [mathTens, setMathTens] = useState<number>(2);
  const [mathUnits, setMathUnits] = useState<number>(8);
  const [interactiveCounter, setInteractiveCounter] = useState<number>(6);

  // Subject-specific demo detection
  const isMath = subject.toLowerCase().includes('math');
  const isEnglish = subject.toLowerCase().includes('english') || subject.toLowerCase().includes('phonic');
  const isScience = subject.toLowerCase().includes('science') || subject.toLowerCase().includes('basic');

  // Auto-play teacher step-by-step whiteboard demonstration
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlayingDemo) {
      if (demoStep < keyPoints.length) {
        onStepChange(demoStep);
        const textToSpeak = `Step ${demoStep + 1}: ${keyPoints[demoStep]}`;
        speechService.speak(textToSpeak, {
          teacherId: teacher.id,
          rate: 0.95,
        });

        timer = setTimeout(() => {
          setDemoStep((prev) => prev + 1);
        }, 5500);
      } else {
        setIsPlayingDemo(false);
        speechService.speak(`Excellent! That is our complete whiteboard working. Now try pointing or writing on the board!`, {
          teacherId: teacher.id,
          rate: 1.0,
        });
      }
    }
    return () => clearTimeout(timer);
  }, [isPlayingDemo, demoStep, keyPoints, teacher.id, onStepChange]);

  const handleStartDemonstration = () => {
    setDemoStep(0);
    setIsPlayingDemo(true);
    speechService.speak(`Watch the board closely my star. ${teacher.name} will demonstrate step by step!`, {
      teacherId: teacher.id,
      rate: 1.0,
    });
  };

  const handleStopDemonstration = () => {
    setIsPlayingDemo(false);
    speechService.stop();
  };

  return (
    <div className="w-full space-y-4">
      {/* Teacher Board Control Bar */}
      <div className="bg-white/95 backdrop-blur-xs border-2 border-emerald-300 rounded-2xl p-3 sm:p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 font-black text-sm">
            👨🏾‍🏫
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-black text-gray-900 flex items-center gap-1.5">
              <span>{teacher.name}'s Live Whiteboard Demonstration</span>
              {isPlayingDemo && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
              )}
            </h4>
            <p className="text-[11px] text-gray-600 font-medium">
              {isPlayingDemo ? 'Teacher is demonstrating live on the board...' : 'Click to watch teacher solve and explain!'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isPlayingDemo ? (
            <button
              type="button"
              onClick={handleStartDemonstration}
              className="bg-[#008751] hover:bg-[#065F46] text-white font-black text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch Teacher Demonstrate</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStopDemonstration}
              className="bg-red-600 hover:bg-red-700 text-white font-black text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <span>Pause Demo</span>
            </button>
          )}
        </div>
      </div>

      {/* Realistic Visual Whiteboard Working Columns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Column 1: Step-by-Step Working & Teacher Pointer (7 Cols) */}
        <div className="md:col-span-7 bg-white/95 rounded-3xl p-4 sm:p-5 border-2 border-[#CBD5E1] shadow-xs space-y-3.5 relative overflow-hidden">
          {/* Decorative Corner Magnet */}
          <div className="absolute top-2 right-2 w-3.5 h-3.5 rounded-full bg-blue-600 border border-white shadow-xs" />
          
          <div className="flex items-center justify-between border-b border-dashed border-gray-200 pb-2">
            <span className="text-[11px] font-black text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Teacher's Step-by-Step Board Workings</span>
            </span>
            <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
              Step {activeStepIndex + 1} of {keyPoints.length || 3}
            </span>
          </div>

          {/* Working Steps with Pointer Glow */}
          <div className="space-y-2.5">
            {keyPoints.map((point, idx) => {
              const isCurrent = idx === activeStepIndex;
              return (
                <div
                  key={idx}
                  onClick={() => onStepChange(idx)}
                  className={`p-3 rounded-2xl border-2 transition-all cursor-pointer relative ${
                    isCurrent
                      ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-200 shadow-xs translate-x-1'
                      : 'bg-[#FDFCF0] border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {/* Laser Pointer Indicator Stick */}
                  {isCurrent && (
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 flex items-center">
                      <span className="w-3 h-3 rounded-full bg-red-500 shadow-md ring-2 ring-white animate-pulse" />
                      <span className="w-4 h-0.5 bg-red-400" />
                    </div>
                  )}

                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                        isCurrent
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'bg-[#008751] text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-black text-gray-900 leading-snug">
                        {point}
                      </p>
                      {isCurrent && (
                        <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold text-amber-800">
                          <span>👉 Teacher is pointing & explaining this step right now</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Teacher Takeaway Rule Banner */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-start gap-2 text-xs font-bold text-emerald-950">
            <span className="text-sm">🌟</span>
            <div>
              <span className="font-black text-[#008751]">Teacher's Golden Rule: </span>
              <span>"In our home lesson, we understand by looking, counting, and doing it step by step!"</span>
            </div>
          </div>
        </div>

        {/* Column 2: Live Interactive Visual Manipulative Demonstrator (5 Cols) */}
        <div className="md:col-span-5 bg-gradient-to-b from-white to-slate-50 rounded-3xl p-4 sm:p-5 border-2 border-[#CBD5E1] shadow-xs space-y-3 relative">
          
          {/* Decorative Corner Magnet */}
          <div className="absolute top-2 right-2 w-3.5 h-3.5 rounded-full bg-red-600 border border-white shadow-xs" />

          <div className="flex items-center justify-between border-b border-dashed border-gray-200 pb-2">
            <span className="text-[11px] font-black text-gray-700 uppercase tracking-wider">
              {isMath ? '🧮 Visual Math Aid' : isEnglish ? '🔤 Phonics Sounds' : '🔬 Visual Science Model'}
            </span>
            <span className="text-[10px] font-bold text-gray-500">Magnetic Board</span>
          </div>

          {/* Visual Demonstrator Render based on Subject */}
          {isMath ? (
            <div className="space-y-3">
              {/* Tens and Units Place Value Box */}
              <div className="bg-[#FDFCF0] border-2 border-emerald-200 rounded-2xl p-3 text-center space-y-2">
                <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider block">
                  Place Value Chart (Tens & Units)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-emerald-100/70 border border-emerald-300 rounded-xl p-2.5 text-center">
                    <span className="text-xs font-black text-emerald-900 block">TENS (T)</span>
                    <div className="flex justify-center gap-1 mt-1.5 flex-wrap">
                      {Array.from({ length: mathTens }).map((_, i) => (
                        <div
                          key={i}
                          className="w-4 h-9 bg-emerald-600 rounded-xs border border-emerald-800 shadow-xs flex items-center justify-center text-[8px] text-white font-black"
                          title="1 Ten (10 units bundle)"
                        >
                          10
                        </div>
                      ))}
                    </div>
                    <span className="text-xs font-black text-emerald-900 block mt-1">{mathTens} Tens</span>
                  </div>

                  <div className="bg-amber-100/70 border border-amber-300 rounded-xl p-2.5 text-center">
                    <span className="text-xs font-black text-amber-900 block">UNITS (U)</span>
                    <div className="flex justify-center gap-1 mt-1.5 flex-wrap">
                      {Array.from({ length: mathUnits }).map((_, i) => (
                        <div
                          key={i}
                          className="w-3 h-3 bg-amber-500 rounded-full border border-amber-700 shadow-xs"
                          title="1 Unit"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-black text-amber-900 block mt-1">{mathUnits} Units</span>
                  </div>
                </div>

                <div className="text-xs font-black text-gray-800 pt-1">
                  Total Value = <span className="text-emerald-700 text-sm">{mathTens * 10 + mathUnits}</span>
                </div>
              </div>

              {/* Quick Fruit Counters */}
              <div className="bg-white border border-gray-200 rounded-2xl p-3 text-center space-y-2">
                <span className="text-[10px] font-black text-gray-700 uppercase tracking-wider block">
                  Interactive Nigerian Oranges 🍊
                </span>
                <div className="flex items-center justify-center gap-1.5 flex-wrap min-h-[44px] bg-orange-50/50 p-2 rounded-xl border border-orange-200">
                  {Array.from({ length: interactiveCounter }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => speechService.speak(`Orange ${i + 1}`, { rate: 1.0 })}
                      className="text-lg hover:scale-125 transition-transform cursor-pointer"
                      title={`Tap to count orange ${i + 1}`}
                    >
                      🍊
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (interactiveCounter > 1) {
                        setInteractiveCounter(interactiveCounter - 1);
                        speechService.speak(`${interactiveCounter - 1}`, { rate: 1.0 });
                      }
                    }}
                    className="px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-black text-gray-700 cursor-pointer"
                  >
                    - Less
                  </button>
                  <span className="text-xs font-black text-gray-800">
                    Count: {interactiveCounter}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (interactiveCounter < 15) {
                        setInteractiveCounter(interactiveCounter + 1);
                        speechService.speak(`${interactiveCounter + 1}`, { rate: 1.0 });
                      }
                    }}
                    className="px-2 py-1 bg-[#008751] hover:bg-[#065F46] rounded-lg text-xs font-black text-white cursor-pointer"
                  >
                    + More
                  </button>
                </div>
              </div>
            </div>
          ) : isEnglish ? (
            /* Phonics Sound-Out Card */
            <div className="space-y-3">
              <div className="bg-[#FDFCF0] border-2 border-blue-200 rounded-2xl p-4 text-center space-y-3">
                <span className="text-[10px] font-black text-blue-800 uppercase tracking-wider block">
                  Phonics Blending Sound-Out
                </span>
                
                {/* Sound cards */}
                <div className="flex items-center justify-center gap-2">
                  {['c', 'a', 't'].map((letter, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setActivePhonicsSound(letter);
                        speechService.speak(letter, { rate: 0.8 });
                      }}
                      className={`w-12 h-14 rounded-2xl border-2 text-xl font-black transition-all cursor-pointer flex flex-col items-center justify-center ${
                        activePhonicsSound === letter
                          ? 'bg-blue-600 text-white border-blue-800 ring-2 ring-blue-300 scale-110 shadow-md'
                          : 'bg-white text-blue-950 border-blue-200 hover:border-blue-400'
                      }`}
                    >
                      <span>{letter}</span>
                      <span className="text-[8px] opacity-70">/{letter}/</span>
                    </button>
                  ))}
                </div>

                {/* Blend into word */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      speechService.speak('c... a... t... CAT! A friendly domestic cat!', {
                        rate: 0.9,
                        teacherId: teacher.id,
                      });
                    }}
                    className="w-full bg-[#008751] hover:bg-[#065F46] text-white font-black py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Blend Sounds: /k/ /æ/ /t/ = CAT 🐱</span>
                  </button>
                </div>
              </div>

              {/* Grammar Word Order Tile */}
              <div className="bg-white border border-gray-200 rounded-2xl p-3 text-center space-y-2">
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-wider block">
                  Sentence Building Tiles
                </span>
                <div className="flex items-center justify-center gap-1.5 flex-wrap text-xs font-bold">
                  <span className="bg-blue-100 text-blue-900 px-2.5 py-1 rounded-lg border border-blue-200">
                    Mummy (Subject)
                  </span>
                  <span className="bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg border border-emerald-200">
                    cooks (Verb)
                  </span>
                  <span className="bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg border border-amber-200">
                    Jollof rice (Object)
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Science / Life Skills Poster */
            <div className="space-y-3">
              <div className="bg-[#FDFCF0] border-2 border-emerald-200 rounded-2xl p-4 text-center space-y-3">
                <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider block">
                  🌱 Living Things & Plant Parts
                </span>
                <div className="grid grid-cols-2 gap-2 text-left">
                  <div
                    onClick={() => speechService.speak('Flower: attracts bees and makes seeds', { rate: 1.0 })}
                    className="p-2 rounded-xl bg-pink-50 border border-pink-200 cursor-pointer text-xs font-bold text-pink-900"
                  >
                    🌸 Flower (Seeds)
                  </div>
                  <div
                    onClick={() => speechService.speak('Leaves: make food using sunlight', { rate: 1.0 })}
                    className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer text-xs font-bold text-emerald-900"
                  >
                    🍃 Leaves (Food)
                  </div>
                  <div
                    onClick={() => speechService.speak('Stem: carries water up the plant', { rate: 1.0 })}
                    className="p-2 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer text-xs font-bold text-amber-900"
                  >
                    🪵 Stem (Support)
                  </div>
                  <div
                    onClick={() => speechService.speak('Roots: absorb water and minerals from the soil', { rate: 1.0 })}
                    className="p-2 rounded-xl bg-orange-50 border border-orange-200 cursor-pointer text-xs font-bold text-orange-900"
                  >
                    🥕 Roots (Water)
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
