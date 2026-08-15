import React, { useState } from 'react';
import { Plus, Minus, Layers, Volume2 } from 'lucide-react';
import { speechService } from '../../services/speech';

interface PlaceValueAidProps {
  initialTens?: number;
  initialUnits?: number;
  interactive?: boolean;
}

export const PlaceValueAid: React.FC<PlaceValueAidProps> = ({
  initialTens = 2,
  initialUnits = 4,
  interactive = true,
}) => {
  const [tens, setTens] = useState<number>(initialTens);
  const [units, setUnits] = useState<number>(initialUnits);

  const totalValue = tens * 10 + units;

  const handleSpeak = () => {
    speechService.speak(
      `${totalValue}. That is ${tens} Tens, which is ${tens * 10}, and ${units} Units, which is ${units}.`,
      { rate: 0.9 }
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-indigo-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg text-sm">🏛️</span>
            Place Value Explorer (Tens & Units)
          </h4>
          <p className="text-xs text-slate-500">1 Bundle of Ten = 10 sticks. Single cubes = Units.</p>
        </div>

        <button
          onClick={handleSpeak}
          className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold px-3 py-1.5 rounded-xl text-xs border border-indigo-200 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> Listen to Teacher
        </button>
      </div>

      {/* Main Place Value Display Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tens Column (T) */}
        <div className="bg-blue-50/80 border-2 border-blue-200 rounded-2xl p-4 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3">
            <span className="font-extrabold text-blue-900 text-base flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">T</span>
              TENS (Bundles of 10)
            </span>
            <span className="text-xs font-bold text-blue-700 bg-blue-200/70 px-2 py-0.5 rounded-md">
              Value: {tens * 10}
            </span>
          </div>

          {/* Tens Visual Bundles (Rods) */}
          <div className="flex flex-wrap items-end justify-center gap-2.5 min-h-32 p-2 bg-white rounded-xl border border-blue-100 w-full mb-3">
            {tens === 0 ? (
              <span className="text-xs text-slate-400 italic">0 Tens</span>
            ) : (
              Array.from({ length: tens }, (_, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  {/* Rod of 10 blocks */}
                  <div className="flex flex-col w-7 bg-blue-500 rounded-md border border-blue-700 overflow-hidden shadow-xs">
                    {Array.from({ length: 10 }, (_, bIdx) => (
                      <div key={bIdx} className="h-2.5 border-b border-blue-400/80 text-[8px] text-center text-blue-100"></div>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-blue-700 mt-1">10</span>
                </div>
              ))
            )}
          </div>

          {interactive && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTens(Math.max(0, tens - 1))}
                disabled={tens <= 0}
                className="w-8 h-8 rounded-lg bg-white border border-blue-300 text-blue-700 font-bold flex items-center justify-center hover:bg-blue-100 disabled:opacity-40"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-xl font-black text-blue-900">{tens}</span>
              <button
                onClick={() => setTens(Math.min(9, tens + 1))}
                disabled={tens >= 9}
                className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center hover:bg-blue-700 disabled:opacity-40 shadow-xs"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Units Column (U) */}
        <div className="bg-amber-50/80 border-2 border-amber-200 rounded-2xl p-4 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3">
            <span className="font-extrabold text-amber-900 text-base flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs">U</span>
              UNITS (Single Ones)
            </span>
            <span className="text-xs font-bold text-amber-700 bg-amber-200/70 px-2 py-0.5 rounded-md">
              Value: {units}
            </span>
          </div>

          {/* Units Visual Cubes */}
          <div className="flex flex-wrap items-center justify-center gap-2 min-h-32 p-2 bg-white rounded-xl border border-amber-100 w-full mb-3">
            {units === 0 ? (
              <span className="text-xs text-slate-400 italic">0 Units</span>
            ) : (
              Array.from({ length: units }, (_, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 bg-amber-400 border-2 border-amber-600 rounded-md flex items-center justify-center text-[10px] font-bold text-amber-900 shadow-xs"
                >
                  1
                </div>
              ))
            )}
          </div>

          {interactive && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setUnits(Math.max(0, units - 1))}
                disabled={units <= 0}
                className="w-8 h-8 rounded-lg bg-white border border-amber-300 text-amber-700 font-bold flex items-center justify-center hover:bg-amber-100 disabled:opacity-40"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-xl font-black text-amber-900">{units}</span>
              <button
                onClick={() => setUnits(Math.min(9, units + 1))}
                disabled={units >= 9}
                className="w-8 h-8 rounded-lg bg-amber-500 text-white font-bold flex items-center justify-center hover:bg-amber-600 disabled:opacity-40 shadow-xs"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Number Card Output */}
      <div className="mt-4 p-4 bg-indigo-900 text-white rounded-2xl flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-xs text-indigo-300 uppercase font-semibold">Number</div>
            <div className="text-3xl font-black text-amber-300 tracking-wider">{totalValue}</div>
          </div>
          <div className="h-8 w-px bg-indigo-700"></div>
          <div className="text-sm">
            <span className="font-bold text-blue-300">{tens} Tens ({tens * 10})</span> +{' '}
            <span className="font-bold text-amber-300">{units} Units ({units})</span>
          </div>
        </div>

        <div className="text-xs text-indigo-200 bg-indigo-800/80 px-3 py-1.5 rounded-xl border border-indigo-700 font-mono">
          T: {tens} | U: {units}
        </div>
      </div>
    </div>
  );
};
