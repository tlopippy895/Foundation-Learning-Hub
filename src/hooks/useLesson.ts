import { useState, useEffect } from 'react';
import { Lesson } from '../types';
import { fetchLessons } from '../services/api';

export function useLesson(lessonId?: string) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchLessons().then((data) => {
      setLessons(data);
      if (lessonId) {
        const found = data.find((l) => l.id === lessonId);
        if (found) setCurrentLesson(found);
      }
      setLoading(false);
    });
  }, [lessonId]);

  return {
    lessons,
    currentLesson,
    setCurrentLesson,
    loading,
  };
}
