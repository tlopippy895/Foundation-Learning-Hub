import React, { useState } from 'react';
import { Plus, Minus, RotateCcw, Volume2, Sparkles, Image as ImageIcon } from 'lucide-react';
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
  const [usePhotoCounters, setUsePhotoCounters] = useState<boolean>(true);

  const getItemData = (type: string) => {
    switch (type.toLowerCase()) {
      case 'orange':
        return {
          emoji: '🍊',
          photoUrl: '/images/teaching-aids/oranges.jpg',
          name: 'Sweet Nigerian Oranges',
          origin: 'Bodija Market',
        };
      case 'bread':
      case 'agege':
        return {
          emoji: '🥖',
          photoUrl: '/images/teaching-aids/agege-bread.jpg',
          name: 'Fresh Agege Bread',
          origin: 'Local Bakery',
        };
      case 'naira':
      case 'money':
      case 'coin':
        return {
          emoji: '💵',
          photoUrl: '/images/teaching-aids/naira-notes.jpg',
          name: 'Nigerian Naira Currency',
          origin: 'Central Bank of Nigeria',
        };
      case 'sticks':
      case 'counting_sticks':
        return {
          emoji: '🥢',
          photoUrl: '/images/teaching-aids/counting-sticks.jpg',
          name: 'Wooden Counting Sticks',
          origin: 'NERDC Primary Aid',
        };
      case 'mango':
        return {
          emoji: '🥭',
          photoUrl: '/images/teaching-aids/mangoes.jpg',
          name: 'Nigerian Ripe Mangoes',
          origin: 'Local Orchard',
        };
      default:
        return {
          emoji: '🍊',
          photoUrl: '/images/teaching-aids/oranges.jpg',
          name: 'Sweet Market Oranges',
          origin: 'Nigerian Market',
        };
    }
  };

  const itemMeta = getItemData(itemType);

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
    <div className="bg-white rounded-2xl p-5 border-2 border-emerald-200 shadow-sm space-y-3">
      {/* Real Nigerian Object Header Card */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FDFCF0] p-3 rounded-2xl border border-amber-200">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl overflow-hidden shadow-xs border-2 border-amber-300 shrink-0 bg-amber-100">
            <img
              src={itemMeta.photoUrl}
              alt={itemMeta.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                {itemMeta.origin}
              </span>
              <span className="text-xs font-bold text-gray-500">• {label}</span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-[#1A202C]">
              {itemMeta.name}
            </h4>
            <p className="text-[11px] text-gray-500">
              {readOnly ? 'Count the items on the screen carefully.' : 'Add or remove items on the counting mat!'}
            </p>
          </div>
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
              className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-emerald-100/50 rounded-lg cursor-pointer"
              title="Reset count"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        )}

        {readOnly && (
          <div className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-xl text-sm">
            Total: {count} items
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
              className={`group relative flex flex-col items-center justify-center p-2 rounded-2xl bg-white border-2 transition-all cursor-pointer shadow-xs hover:scale-105 active:scale-95 ${
                activeItemIndex === num - 1 ? 'border-amber-500 ring-2 ring-amber-300 bg-amber-50' : 'border-emerald-200 hover:border-emerald-400'
              }`}
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-xs border border-amber-200 mb-1 flex items-center justify-center bg-amber-50">
                <img
                  src={itemMeta.photoUrl}
                  alt={itemMeta.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[11px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                #{num}
              </span>
            </button>
          ))
        )}
      </div>

      {/* Target status / guidance */}
      {targetCount !== undefined && (
        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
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
