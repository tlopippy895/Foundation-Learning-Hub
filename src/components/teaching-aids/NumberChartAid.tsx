import React, { useState } from 'react';
import { Sparkles, Eye, RotateCcw } from 'lucide-react';
import { speechService } from '../../services/speech';

interface NumberChartAidProps {
  maxNumber?: number;
  highlightMultiples?: number;
  onSelectNumber?: (num: number) => void;
}

export const NumberChartAid: React.FC<NumberChartAidProps> = ({
  maxNumber = 50,
  highlightMultiples: initialHighlight = 1,
  onSelectNumber,
}) => {
  const [highlightMultiples, setHighlightMultiples] = useState<number>(initialHighlight);
  const [selectedNum, setSelectedNum] = useState<number | null>(null);

  const numbers = Array.from({ length: maxNumber }, (_, i) => i + 1);

  const handleNumberClick = (num: number) => {
    setSelectedNum(num);
    speechService.speak(`Number ${num}`, { rate: 0.9 });
    onSelectNumber?.(num);
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-amber-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg text-sm">🔢</span>
            Interactive 100-Square Number Grid
          </h4>
          <p className="text-xs text-slate-500">Tap numbers to hear them. Use the skip buttons to see patterns!</p>
        </div>

        {/* Skip Counting Controls */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl text-xs font-semibold">
          <span className="text-slate-500 px-1 hidden sm:inline">Highlight:</span>
          <button
            onClick={() => setHighlightMultiples(1)}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              highlightMultiples === 1 ? 'bg-amber-500 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setHighlightMultiples(2)}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              highlightMultiples === 2 ? 'bg-blue-600 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            Skip 2s
          </button>
          <button
            onClick={() => setHighlightMultiples(5)}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              highlightMultiples === 5 ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            Skip 5s
          </button>
          <button
            onClick={() => setHighlightMultiples(10)}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              highlightMultiples === 10 ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            Skip 10s
          </button>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 max-h-72 overflow-y-auto p-1">
        {numbers.map((num) => {
          const isHighlighted = highlightMultiples > 1 && num % highlightMultiples === 0;
          const isSelected = selectedNum === num;

          let colorClass = 'bg-slate-50 text-slate-700 border-slate-200 hover:border-amber-400 hover:bg-amber-50';
          if (isSelected) {
            colorClass = 'bg-amber-500 text-white border-amber-600 scale-105 shadow-md ring-2 ring-amber-300';
          } else if (isHighlighted) {
            if (highlightMultiples === 2) colorClass = 'bg-blue-100 text-blue-800 border-blue-300 font-bold';
            else if (highlightMultiples === 5) colorClass = 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold';
            else if (highlightMultiples === 10) colorClass = 'bg-purple-100 text-purple-800 border-purple-300 font-bold';
          }

          return (
            <button
              key={num}
              onClick={() => handleNumberClick(num)}
              className={`h-11 rounded-xl font-bold text-sm sm:text-base border flex items-center justify-center transition-all cursor-pointer ${colorClass}`}
            >
              {num}
            </button>
          );
        })}
      </div>

      {/* Detail info footer */}
      {selectedNum && (
        <div className="mt-3 p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="font-bold text-amber-900 text-lg">Number {selectedNum}</span>
            <span className="text-xs text-amber-700 bg-amber-200/60 px-2 py-0.5 rounded-md">
              {selectedNum >= 10
                ? `${Math.floor(selectedNum / 10)} Ten(s) and ${selectedNum % 10} Unit(s)`
                : `${selectedNum} Unit(s)`}
            </span>
          </div>
          <button
            onClick={() => setSelectedNum(null)}
            className="text-xs text-amber-800 hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Clear selection
          </button>
        </div>
      )}
    </div>
  );
};
