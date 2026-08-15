import React, { useState } from 'react';
import { Volume2, Sparkles, Music } from 'lucide-react';
import { speechService } from '../../services/speech';

interface LetterData {
  letter: string;
  sound: string;
  word: string;
  icon: string;
}

interface PhonicsWordAidProps {
  letters?: LetterData[];
  activeFamily?: string;
  familyWords?: { word: string; image: string; meaning: string }[];
}

export const PhonicsWordAid: React.FC<PhonicsWordAidProps> = ({
  letters = [
    { letter: 'A a', sound: '/æ/', word: 'Apple / Ant', icon: '🍎' },
    { letter: 'B b', sound: '/b/', word: 'Ball / Bag', icon: '⚽' },
    { letter: 'C c', sound: '/k/', word: 'Cat / Cup', icon: '🐱' },
    { letter: 'D d', sound: '/d/', word: 'Dog / Drum', icon: '🥁' },
    { letter: 'E e', sound: '/e/', word: 'Egg / Elephant', icon: '🥚' },
    { letter: 'F f', sound: '/f/', word: 'Fish / Fan', icon: '🐟' },
    { letter: 'M m', sound: '/m/', word: 'Mango / Mat', icon: '🥭' },
    { letter: 'P p', sound: '/p/', word: 'Pan / Pen', icon: '🍳' },
    { letter: 'S s', sound: '/s/', word: 'Sun / Shoe', icon: '☀️' },
    { letter: 'T t', sound: '/t/', word: 'Tree / Table', icon: '🌳' },
  ],
  familyWords = [
    { word: 'CAT', image: '🐱', meaning: 'A friendly pet' },
    { word: 'MAT', image: '🧶', meaning: 'A woven mat on the floor' },
    { word: 'HAT', image: '👒', meaning: 'Worn on the head for sun' },
    { word: 'BAT', image: '🏏', meaning: 'Wooden cricket bat' },
    { word: 'RAT', image: '🐀', meaning: 'A quick little animal' },
  ],
}) => {
  const [selectedLetter, setSelectedLetter] = useState<LetterData | null>(letters[0] || null);
  const [selectedWord, setSelectedWord] = useState<{ word: string; image: string; meaning: string } | null>(
    familyWords[0] || null
  );

  const handlePlayLetter = (item: LetterData) => {
    setSelectedLetter(item);
    speechService.speak(`Letter ${item.letter}. The sound is ${item.sound}, like in ${item.word}`, {
      pitch: 1.1,
      rate: 0.9,
    });
  };

  const handlePlayWord = (w: { word: string; image: string; meaning: string }) => {
    setSelectedWord(w);
    // Spell out then blend
    const lettersSpelled = w.word.split('').join('... ');
    speechService.speak(`${lettersSpelled}... makes ${w.word}. ${w.meaning}`, {
      pitch: 1.1,
      rate: 0.9,
    });
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-pink-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-pink-100 text-pink-700 rounded-lg text-sm">🔤</span>
            Phonics Sound Board & Word Blending
          </h4>
          <p className="text-xs text-slate-500">Tap letters and words to hear clear sounds and rhymes.</p>
        </div>
      </div>

      {/* Phonics Sound Cards Grid */}
      <div className="mb-6">
        <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Letter Sounds Explorer</h5>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {letters.map((item, idx) => {
            const isSelected = selectedLetter?.letter === item.letter;
            return (
              <button
                key={idx}
                onClick={() => handlePlayLetter(item)}
                className={`p-3 rounded-2xl border-2 transition-all flex flex-col items-center justify-center cursor-pointer shadow-xs hover:scale-105 ${
                  isSelected
                    ? 'bg-pink-50 border-pink-500 ring-2 ring-pink-300'
                    : 'bg-slate-50 border-slate-200 hover:border-pink-300 hover:bg-pink-50/50'
                }`}
              >
                <span className="text-2xl mb-1">{item.icon}</span>
                <span className="text-lg font-black text-slate-900">{item.letter}</span>
                <span className="text-xs font-bold text-pink-600 bg-pink-100/80 px-2 py-0.5 rounded-full mt-1">
                  {item.sound}
                </span>
                <span className="text-[10px] text-slate-500 mt-1 truncate max-w-full">{item.word}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Word Family Blending Section */}
      <div className="border-t border-slate-100 pt-4">
        <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
          <span>Three-Letter Word Cards (CVC Blends)</span>
          <span className="text-pink-600 lowercase font-medium">click to blend sounds</span>
        </h5>

        <div className="flex flex-wrap gap-2.5">
          {familyWords.map((w, idx) => {
            const isSelected = selectedWord?.word === w.word;
            return (
              <button
                key={idx}
                onClick={() => handlePlayWord(w)}
                className={`px-4 py-2.5 rounded-2xl border-2 transition-all flex items-center gap-3 cursor-pointer shadow-xs hover:scale-105 ${
                  isSelected
                    ? 'bg-amber-100 border-amber-500 text-amber-950 font-black ring-2 ring-amber-300'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-amber-300 hover:bg-amber-50'
                }`}
              >
                <span className="text-2xl">{w.image}</span>
                <div className="text-left">
                  <div className="text-base font-extrabold tracking-wider">{w.word}</div>
                  <div className="text-[10px] text-slate-500">{w.meaning}</div>
                </div>
                <Volume2 className="w-4 h-4 text-slate-400 ml-1" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
