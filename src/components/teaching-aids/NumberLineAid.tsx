import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Volume2, RotateCcw } from 'lucide-react';
import { speechService } from '../../services/speech';

interface NumberLineAidProps {
  start?: number;
  end?: number;
  step?: number;
  highlightNumbers?: number[];
}

export const NumberLineAid: React.FC<NumberLineAidProps> = ({
  start = 0,
  end = 20,
  step = 1,
  highlightNumbers = [],
}) => {
  const [currentPosition, setCurrentPosition] = useState<number>(start);

  const numbers = [];
  for (let i = start; i <= end; i += step) {
    numbers.push(i);
  }

  const handleHop = (target: number) => {
    setCurrentPosition(target);
    speechService.speak(`Hop to ${target}`, { rate: 1.0 });
  };

  const handleNext = () => {
    const currentIndex = numbers.indexOf(currentPosition);
    if (currentIndex < numbers.length - 1) {
      handleHop(numbers[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    const currentIndex = numbers.indexOf(currentPosition);
    if (currentIndex > 0) {
      handleHop(numbers[currentIndex - 1]);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-teal-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-teal-100 text-teal-700 rounded-lg text-sm">🐸</span>
            Number Line Hopper & Ordering Path
          </h4>
          <p className="text-xs text-slate-500">
            Hop forward to add or count up. Hop backward to count down!
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={currentPosition <= start}
            className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> Hop Back
          </button>
          <button
            onClick={handleNext}
            disabled={currentPosition >= end}
            className="flex items-center gap-1 bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold disabled:opacity-40 shadow-xs"
          >
            Hop Forward <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleHop(start)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            title="Reset to start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Number Line Stage */}
      <div className="py-6 px-2 overflow-x-auto">
        <div className="min-w-[500px] relative pb-6 pt-10">
          {/* Frog Mascot Marker */}
          <div
            className="absolute -top-1 transition-all duration-300 transform -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none"
            style={{
              left: `${((currentPosition - start) / (end - start)) * 92 + 4}%`,
            }}
          >
            <div className="animate-bounce text-2xl filter drop-shadow-md">🐸</div>
            <span className="text-[10px] font-black bg-teal-600 text-white px-2 py-0.5 rounded-full shadow-xs">
              {currentPosition}
            </span>
          </div>

          {/* Continuous Line */}
          <div className="h-3 bg-teal-600 rounded-full relative flex items-center justify-between px-2 shadow-inner">
            {numbers.map((num) => {
              const isCurrent = currentPosition === num;
              const isHighlight = highlightNumbers.includes(num);

              return (
                <div key={num} className="relative flex flex-col items-center">
                  {/* Tick marker */}
                  <button
                    onClick={() => handleHop(num)}
                    className={`w-5 h-5 rounded-full border-2 transition-all cursor-pointer flex items-center justify-center -my-1 ${
                      isCurrent
                        ? 'bg-amber-400 border-white ring-4 ring-teal-400 scale-125 z-20'
                        : isHighlight
                        ? 'bg-amber-200 border-amber-500 hover:scale-110'
                        : 'bg-white border-teal-800 hover:scale-110'
                    }`}
                  ></button>

                  {/* Number Label */}
                  <span
                    onClick={() => handleHop(num)}
                    className={`absolute top-6 text-xs font-bold transition-all cursor-pointer ${
                      isCurrent ? 'text-teal-900 font-extrabold text-sm scale-110' : 'text-slate-600 hover:text-teal-700'
                    }`}
                  >
                    {num}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Info strip */}
      <div className="mt-2 bg-teal-50 border border-teal-100 rounded-xl p-3 flex items-center justify-between text-xs text-teal-900">
        <span>
          Current Position: <strong>{currentPosition}</strong>
        </span>
        <span>
          Step interval: <strong>{step}</strong>
        </span>
      </div>
    </div>
  );
};
