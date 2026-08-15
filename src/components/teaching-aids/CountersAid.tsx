import React, { useState } from 'react';
import { Plus, Minus, RotateCcw, Volume2, Sparkles } from 'lucide-react';
import { speechService } from '../../services/speech';

interface CountersAidProps {
  itemType?: string;
  initialCount?: number;
  maxCount?: number;
  targetCount?: number;
  readOnly?: boolean;
  label?: string;
  onCountChange?: (count: number) => void;
}

export const CountersAid: React.FC<CountersAidProps> = ({
  itemType = 'orange',
  initialCount = 6,
  maxCount = 20,
  targetCount,
  readOnly = false,
  label = 'Counting Objects',
  onCountChange,
}) => {
  const [count, setCount] = useState<number>(initialCount);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const getItemEmoji = (type: string) => {
    switch (type.toLowerCase()) {
      case 'orange':
        return '🍊';
      case 'mango':
        return '🥭';
      case 'star':
        return '⭐';
      case 'book':
        return '📚';
      case 'pencil':
        return '✏️';
      case 'pair':
      case 'shoe':
        return '👟';
      case 'naira':
      case 'coin':
        return '🪙';
      default:
        return '🍊';
    }
  };

  const emoji = getItemEmoji(itemType);

  const handleAdd = () => {
    if (count < maxCount) {
      const next = count + 1;
      setCount(next);
      speechService.speak(`${next}`, { rate: 1.0 });
      onCountChange?.(next);
    }
  };

  const handleRemove = () => {
    if (count > 0) {
      const next = count - 1;
      setCount(next);
      if (next > 0) speechService.speak(`${next}`, { rate: 1.0 });
      onCountChange?.(next);
    }
  };

  const handleReset = () => {
    setCount(initialCount);
    onCountChange?.(initialCount);
  };

  const handleItemClick = (index: number) => {
    setActiveItemIndex(index);
    speechService.speak(`Item ${index + 1}`, { rate: 1.0 });
  };

  const items = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-emerald-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-sm">{emoji}</span>
            {label}
          </h4>
          <p className="text-xs text-slate-500">
            {readOnly ? 'Count the items on the screen carefully.' : 'Tap counters or use the buttons to add/remove items!'}
          </p>
        </div>

        {/* Counter controls */}
        {!readOnly && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 p-1.5 rounded-xl">
            <button
              onClick={handleRemove}
              disabled={count <= 0}
              className="w-8 h-8 rounded-lg bg-white text-emerald-700 font-bold border border-emerald-300 flex items-center justify-center hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
              title="Remove one item"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 font-bold text-emerald-900 text-lg min-w-10 text-center">
              {count}
            </span>
            <button
              onClick={handleAdd}
              disabled={count >= maxCount}
              className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center hover:bg-emerald-700 disabled:opacity-40 cursor-pointer shadow-xs"
              title="Add one item"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-emerald-100/50 rounded-lg"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        )}

        {readOnly && (
          <div className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-xl text-sm">
            Total: {count} {itemType}s
          </div>
        )}
      </div>

      {/* Visual Counters Mat */}
      <div className="bg-emerald-50/50 border-2 border-dashed border-emerald-300 rounded-xl p-4 min-h-36 flex flex-wrap items-center justify-center gap-3">
        {count === 0 ? (
          <div className="text-slate-400 text-sm italic flex items-center gap-2">
            <span>Empty mat. Click</span>
            <span className="font-bold text-emerald-600 bg-white px-2 py-0.5 rounded-md border border-emerald-200">+</span>
            <span>to put objects in the basket!</span>
          </div>
        ) : (
          items.map((num) => (
            <button
              key={num}
              onClick={() => handleItemClick(num - 1)}
              className={`group relative flex flex-col items-center justify-center p-2 rounded-2xl bg-white border-2 transition-all cursor-pointer shadow-xs hover:scale-110 active:scale-95 ${
                activeItemIndex === num - 1 ? 'border-amber-500 ring-2 ring-amber-300 bg-amber-50' : 'border-emerald-200 hover:border-emerald-400'
              }`}
            >
              <span className="text-3xl filter drop-shadow-sm select-none">{emoji}</span>
              <span className="text-[11px] font-bold text-emerald-700 mt-1 bg-emerald-100 px-1.5 py-0.5 rounded-full">
                {num}
              </span>
            </button>
          ))
        )}
      </div>

      {/* Target status / guidance */}
      {targetCount !== undefined && (
        <div className="mt-3 p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-600">
            Target to collect: <strong className="text-slate-900">{targetCount}</strong>
          </span>
          <span className={`font-bold px-2 py-0.5 rounded-md ${count === targetCount ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
            {count === targetCount ? '🎉 Perfect Match!' : `${Math.abs(targetCount - count)} ${count < targetCount ? 'more needed' : 'too many'}`}
          </span>
        </div>
      )}
    </div>
  );
};
