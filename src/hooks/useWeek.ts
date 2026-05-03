'use client';

import { useState, useCallback } from 'react';
import { getWeekId, getWeekLabelFromId, getPrevWeekId, getNextWeekId, getMondayFromWeekId } from '@/lib/weekUtils';
import { DAY_LABELS } from '@/lib/constants';

export function useWeek() {
  const [weekId, setWeekId] = useState(() => getWeekId(new Date()));

  const weekLabel = getWeekLabelFromId(weekId);
  const monday = getMondayFromWeekId(weekId);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return { label: DAY_LABELS[i], date: d, dayIndex: i };
  });

  const currentWeekId = getWeekId(new Date());
  const isCurrentWeek = weekId === currentWeekId;

  const goToPrevWeek = useCallback(() => setWeekId((id) => getPrevWeekId(id)), []);
  const goToNextWeek = useCallback(() => setWeekId((id) => getNextWeekId(id)), []);
  const goToCurrentWeek = useCallback(() => setWeekId(currentWeekId), [currentWeekId]);

  return { weekId, weekLabel, days, isCurrentWeek, goToPrevWeek, goToNextWeek, goToCurrentWeek };
}
