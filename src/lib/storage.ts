import { defaultHabits, defaultWaterGoalLiters } from '../data/defaultHabits';
import type { Habit } from '../types/habit';
import type { HabitEntries, WaterEntries } from '../types/progress';

const STORAGE_KEY = 'habit-tracker-state';

export interface AppState {
  habits: Habit[];
  entries: HabitEntries;
  waterEntries: WaterEntries;
  waterGoalLiters: number;
}

const createDefaultState = (): AppState => ({
  habits: defaultHabits.map((habit) => ({ ...habit })),
  entries: {},
  waterEntries: {},
  waterGoalLiters: defaultWaterGoalLiters,
});

export const resetState = (): AppState => createDefaultState();

export const saveState = (state: AppState): void => {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): AppState => {
  if (typeof window === 'undefined') {
    return createDefaultState();
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return createDefaultState();
    }

    const parsed = JSON.parse(stored) as Partial<AppState>;

    return {
      habits: Array.isArray(parsed.habits) ? parsed.habits : createDefaultState().habits,
      entries: parsed.entries ?? {},
      waterEntries: parsed.waterEntries ?? {},
      waterGoalLiters: typeof parsed.waterGoalLiters === 'number' ? parsed.waterGoalLiters : defaultWaterGoalLiters,
    };
  } catch {
    return createDefaultState();
  }
};
