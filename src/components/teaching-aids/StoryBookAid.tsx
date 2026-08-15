import React, { useState } from 'react';
import { Volume2, BookOpen, ChevronRight, Sparkles } from 'lucide-react';
import { speechService } from '../../services/speech';

interface StoryBookAidProps {
  title?: string;
  paragraphs?: string[];
  illustrationUrl?: string;
}

export const StoryBookAid: React.FC<StoryBookAidProps> = ({
  title = 'Chidi and the Sweet Mango Tree',
  paragraphs = [
    'Chidi is a happy boy in Primary 1.',
    'He has a big green tree in his compound.',
    'The tree has sweet, yellow mangoes.',
    'Chidi shares the sweet mangoes with his sister Amaka.',
  ],
  illustrationUrl = 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
}) => {
  const [activeLine, setActiveLine] = useState<number>(0);

  const handleReadLine = (index: number) => {
    setActiveLine(index);
    speechService.speak(paragraphs[index], { rate: 0.88, pitch: 1.1 });
  };

  const handleReadAll = () => {
    const fullStory = paragraphs.join(' ');
    speechService.speak(fullStory, { rate: 0.88, pitch: 1.1 });
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-amber-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg text-sm">📖</span>
            {title}
          </h4>
          <p className="text-xs text-slate-500">Tap each sentence to read along with the teacher.</p>
        </div>

        <button
          onClick={handleReadAll}
          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs shadow-xs cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> Read Whole Story
        </button>
      </div>

      {/* Storybook Display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
        {/* Story Illustration */}
        <div className="md:col-span-2 overflow-hidden rounded-xl border-2 border-amber-200 shadow-xs relative group aspect-4/3">
          <img
            src={illustrationUrl}
            alt="Story illustration"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-2 text-white text-[11px] font-medium">
            🌳 Chidi compound with ripe sweet mangoes
          </div>
        </div>

        {/* Story Sentences Line by Line */}
        <div className="md:col-span-3 flex flex-col gap-2.5">
          {paragraphs.map((line, idx) => {
            const isCurrent = activeLine === idx;
            return (
              <button
                key={idx}
                onClick={() => handleReadLine(idx)}
                className={`p-3 rounded-xl text-left border-2 transition-all cursor-pointer flex items-center justify-between ${
                  isCurrent
                    ? 'bg-white border-amber-500 ring-2 ring-amber-300 shadow-sm'
                    : 'bg-white/80 border-slate-200 hover:border-amber-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                      isCurrent ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className={`text-sm sm:text-base font-semibold ${isCurrent ? 'text-amber-950 font-bold' : 'text-slate-700'}`}>
                    {line}
                  </span>
                </div>
                <Volume2 className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-amber-600' : 'text-slate-300'}`} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
