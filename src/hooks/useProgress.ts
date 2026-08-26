import { useState, useEffect } from 'react';
import { PupilProgress } from '../types';
import { fetchPupilProgress } from '../services/api';

export function useProgress(pupilId?: string) {
  const [progress, setProgress] = useState<PupilProgress[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchPupilProgress().then((data) => {
      if (pupilId) {
        setProgress(data.filter((p) => p.pupilId === pupilId));
      } else {
        setProgress(data);
      }
      setLoading(false);
    });
  }, [pupilId]);

  return {
    progress,
    setProgress,
    loading,
  };
}
