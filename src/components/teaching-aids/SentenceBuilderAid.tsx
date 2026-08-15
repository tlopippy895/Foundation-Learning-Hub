import React, { useState } from 'react';
import { Volume2, CheckCircle2, Sparkles, RefreshCw } from 'lucide-react';
import { speechService } from '../../services/speech';

interface SentenceBuilderAidProps {
  sentenceParts?: string[];
  actors?: string[];
  actions?: string[];
  objects?: string[];
}

export const SentenceBuilderAid: React.FC<SentenceBuilderAidProps> = ({
  actors = ['The boy', 'Amina', 'The cat', 'Mummy', 'Bayo'],
  actions = ['eats', 'reads', 'plays with', 'drinks', 'sees'],
  objects = ['a sweet mango.', 'a big book.', 'a red ball.', 'cold water.', 'the shining sun.'],
}) => {
  const [selectedActor, setSelectedActor] = useState<string>(actors[0]);
  const [selectedAction, setSelectedAction] = useState<string>(actions[0]);
  const [selectedObject, setSelectedObject] = useState<string>(objects[0]);

  const fullSentence = `${selectedActor} ${selectedAction} ${selectedObject}`;

  const handleSpeakSentence = () => {
    speechService.speak(fullSentence, { rate: 0.9, pitch: 1.1 });
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-violet-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-violet-100 text-violet-700 rounded-lg text-sm">🧩</span>
            Sentence Puzzle Builder
          </h4>
          <p className="text-xs text-slate-500">Pick WHO, ACTION, and WHAT to build complete English sentences.</p>
        </div>

        <button
          onClick={handleSpeakSentence}
          className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs shadow-xs cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> Read Sentence
        </button>
      </div>

      {/* Completed Sentence Train Banner */}
      <div className="bg-gradient-to-r from-violet-900 via-indigo-900 to-purple-900 text-white p-5 rounded-2xl mb-6 shadow-md">
        <div className="text-xs text-violet-300 font-semibold mb-1 uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Your Complete Sentence
        </div>
        <div className="text-xl sm:text-2xl font-black text-amber-300 tracking-wide flex flex-wrap items-center gap-2">
          <span className="bg-violet-800/80 px-2.5 py-1 rounded-lg border border-violet-700">{selectedActor}</span>
          <span className="bg-indigo-800/80 px-2.5 py-1 rounded-lg border border-indigo-700">{selectedAction}</span>
          <span className="bg-purple-800/80 px-2.5 py-1 rounded-lg border border-purple-700">{selectedObject}</span>
        </div>

        {/* Sentence Rules Badge */}
        <div className="mt-3 pt-3 border-t border-violet-800/80 flex flex-wrap items-center gap-4 text-xs text-violet-200">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" /> Starts with Capital Letter: "<strong>{selectedActor[0]}</strong>"
          </span>
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" /> Ends with Full Stop (.)
          </span>
        </div>
      </div>

      {/* Puzzle Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Step 1: Who */}
        <div className="bg-violet-50/70 p-3 rounded-xl border border-violet-200">
          <span className="block text-xs font-bold text-violet-900 uppercase tracking-wider mb-2">
            1. WHO (Subject)
          </span>
          <div className="flex flex-col gap-1.5">
            {actors.map((actor) => (
              <button
                key={actor}
                onClick={() => setSelectedActor(actor)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-left transition-all ${
                  selectedActor === actor
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-violet-100 border border-slate-200'
                }`}
              >
                {actor}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Action */}
        <div className="bg-indigo-50/70 p-3 rounded-xl border border-indigo-200">
          <span className="block text-xs font-bold text-indigo-900 uppercase tracking-wider mb-2">
            2. ACTION (Verb)
          </span>
          <div className="flex flex-col gap-1.5">
            {actions.map((act) => (
              <button
                key={act}
                onClick={() => setSelectedAction(act)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-left transition-all ${
                  selectedAction === act
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-indigo-100 border border-slate-200'
                }`}
              >
                {act}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: What / Object */}
        <div className="bg-purple-50/70 p-3 rounded-xl border border-purple-200">
          <span className="block text-xs font-bold text-purple-900 uppercase tracking-wider mb-2">
            3. WHAT (Object)
          </span>
          <div className="flex flex-col gap-1.5">
            {objects.map((obj) => (
              <button
                key={obj}
                onClick={() => setSelectedObject(obj)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-left transition-all ${
                  selectedObject === obj
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-purple-100 border border-slate-200'
                }`}
              >
                {obj}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
