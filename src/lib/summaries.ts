import type { Habit } from '../types/habit';
import type { HabitEntries, SummaryPeriod, WaterEntries } from '../types/progress';
import { calculateCurrentStreak, calculateLongestStreak } from './streaks';
import { eachDayBetween, startOfMonth, startOfWeek, startOfYear, todayISO } from './date';

export interface HabitSummary {
  habitId: string;
  habitName: string;
  completionRate: number;
  completedDays: number;
  missedDays: number;
  currentStreak: number;
  longestStreak: number;
}

export interface PeriodSummary {
  totalCompletions: number;
  totalMissedDays: number;
  waterAverage: number;
  waterGoal: number;
  habits: HabitSummary[];
}

const getPeriodRange = (period: SummaryPeriod, today: string) => {
  switch (period) {
    case 'week':
      return { start: startOfWeek(today), end: today };
    case 'month':
      return { start: startOfMonth(today), end: today };
    case 'year':
      return { start: startOfYear(today), end: today };
    default:
      return { start: today, end: today };
  }
};

const countHabitDays = (
  habit: Habit,
  entries: HabitEntries,
  start: string,
  end: string
) => {
  const periodStart = habit.startDate > start ? habit.startDate : start;
  if (periodStart > end) {
    return { totalDays: 0, completedDays: 0 };
  }

  const days = eachDayBetween(periodStart, end);
  const completedDays = days.filter((date) => Boolean(entries[date]?.[habit.id])).length;
  return { totalDays: days.length, completedDays };
};

export const buildPeriodSummary = (
  period: SummaryPeriod,
  habits: Habit[],
  entries: HabitEntries,
  waterEntries: WaterEntries,
  waterGoal: number
): PeriodSummary => {
  const today = todayISO();
  const { start, end } = getPeriodRange(period, today);
  const periodDays = eachDayBetween(start, end);

  const totalCompletions = habits.reduce((total, habit) => {
    const { completedDays } = countHabitDays(habit, entries, start, end);
    return total + completedDays;
  }, 0);

  const totalMissedDays = habits.reduce((total, habit) => {
    const { totalDays, completedDays } = countHabitDays(habit, entries, start, end);
    return total + (totalDays - completedDays);
  }, 0);

  const totalWater = periodDays.reduce((sum, date) => sum + (waterEntries[date] ?? 0), 0);
  const waterAverage = periodDays.length ? Number((totalWater / periodDays.length).toFixed(2)) : 0;

  return {
    totalCompletions,
    totalMissedDays,
    waterAverage,
    waterGoal,
    habits: habits.map((habit) => {
      const { totalDays, completedDays } = countHabitDays(habit, entries, start, end);
      return {
        habitId: habit.id,
        habitName: habit.name,
        completionRate: totalDays ? Math.round((completedDays / totalDays) * 100) : 0,
        completedDays,
        missedDays: totalDays - completedDays,
        currentStreak: calculateCurrentStreak(habit.id, entries, end),
        longestStreak: calculateLongestStreak(habit.id, entries),
      };
    }),
  };
};
