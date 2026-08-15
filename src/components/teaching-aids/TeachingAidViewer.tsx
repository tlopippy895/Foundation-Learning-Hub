import React from 'react';
import { TeachingAidConfig } from '../../types';
import { NumberChartAid } from './NumberChartAid';
import { CountersAid } from './CountersAid';
import { PlaceValueAid } from './PlaceValueAid';
import { NumberLineAid } from './NumberLineAid';
import { PhonicsWordAid } from './PhonicsWordAid';
import { SentenceBuilderAid } from './SentenceBuilderAid';
import { StoryBookAid } from './StoryBookAid';

interface TeachingAidViewerProps {
  aidConfig?: TeachingAidConfig;
  onAction?: (data: any) => void;
}

export const TeachingAidViewer: React.FC<TeachingAidViewerProps> = ({ aidConfig, onAction }) => {
  if (!aidConfig) return null;

  switch (aidConfig.type) {
    case 'number_chart':
      return (
        <NumberChartAid
          maxNumber={aidConfig.interactiveData?.maxNumber || 50}
          highlightMultiples={aidConfig.interactiveData?.highlightMultiples || 1}
          onSelectNumber={(num) => onAction?.({ selectedNumber: num })}
        />
      );

    case 'counters':
      return (
        <CountersAid
          itemType={aidConfig.interactiveData?.itemType || 'orange'}
          initialCount={aidConfig.interactiveData?.initialCount || 6}
          maxCount={aidConfig.interactiveData?.maxCount || 20}
          targetCount={aidConfig.interactiveData?.targetCount}
          readOnly={aidConfig.interactiveData?.readOnly || false}
          label={aidConfig.title}
          onCountChange={(count) => onAction?.({ count })}
        />
      );

    case 'place_value':
      return (
        <PlaceValueAid
          initialTens={aidConfig.interactiveData?.tens ?? 2}
          initialUnits={aidConfig.interactiveData?.units ?? 4}
          interactive={aidConfig.interactiveData?.interactive !== false}
        />
      );

    case 'number_line':
      return (
        <NumberLineAid
          start={aidConfig.interactiveData?.start ?? 0}
          end={aidConfig.interactiveData?.end ?? 20}
          step={aidConfig.interactiveData?.step ?? 1}
          highlightNumbers={aidConfig.interactiveData?.numbers || []}
        />
      );

    case 'phonics_cards':
      return (
        <PhonicsWordAid
          letters={aidConfig.interactiveData?.letters}
        />
      );

    case 'word_family':
      return (
        <PhonicsWordAid
          familyWords={aidConfig.interactiveData?.familyWords}
        />
      );

    case 'sentence_builder':
      return (
        <SentenceBuilderAid
          actors={aidConfig.interactiveData?.actors}
          actions={aidConfig.interactiveData?.actions}
          objects={aidConfig.interactiveData?.objects}
        />
      );

    case 'story_reader':
      return (
        <StoryBookAid
          title={aidConfig.interactiveData?.title || aidConfig.title}
          paragraphs={aidConfig.interactiveData?.paragraphs}
          illustrationUrl={aidConfig.interactiveData?.illustrationUrl}
        />
      );

    default:
      return (
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center text-slate-500 text-sm">
          Teaching Aid: {aidConfig.title} ({aidConfig.description})
        </div>
      );
  }
};
