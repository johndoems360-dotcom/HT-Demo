import type { Habit } from '../types/habit';
import { todayISO } from '../lib/date';

const startDate = todayISO();

export const defaultHabits: Habit[] = [
  { id: 'learning-english', name: 'Learning English', category: 'Learning', startDate },
  { id: 'exercise', name: 'Exercise', category: 'Fitness', startDate },
  { id: 'career-growth', name: 'Career Growth', category: 'Career', startDate },
  { id: 'health-focus', name: 'Health Conscious Routine', category: 'Health', startDate },
];

export const defaultWaterGoalLiters = 3;
