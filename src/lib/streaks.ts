import { addDays, parseISODate, toISODate } from './date';
import type { HabitEntries, ISODate } from '../types/progress';

export const calculateCurrentStreak = (habitId: string, entries: HabitEntries, today: ISODate): number => {
  let streak = 0;
  let cursor = parseISODate(today);

  while (true) {
    const dateKey = toISODate(cursor);
    if (entries[dateKey]?.[habitId]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }

    return streak;
  }
};

export const calculateLongestStreak = (habitId: string, entries: HabitEntries): number => {
  const doneDates = Object.keys(entries)
    .filter((date) => entries[date]?.[habitId])
    .sort();

  let longest = 0;
  let current = 0;
  let previousDate: string | null = null;

  for (const date of doneDates) {
    if (previousDate && addDays(previousDate, 1) === date) {
      current += 1;
    } else {
      current = 1;
    }

    previousDate = date;
    longest = Math.max(longest, current);
  }

  return longest;
};
