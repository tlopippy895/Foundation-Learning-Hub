import { useState, useEffect } from 'react';
import { Pupil } from '../types';
import { fetchPupils } from '../services/api';

export function usePupil() {
  const [pupils, setPupils] = useState<Pupil[]>([]);
  const [activePupil, setActivePupil] = useState<Pupil | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchPupils().then((data) => {
      setPupils(data);
      if (data.length > 0) {
        setActivePupil(data[0]);
      }
      setLoading(false);
    });
  }, []);

  const selectPupil = (pupil: Pupil) => {
    setActivePupil(pupil);
  };

  return {
    pupils,
    activePupil,
    setActivePupil,
    selectPupil,
    loading,
  };
}
