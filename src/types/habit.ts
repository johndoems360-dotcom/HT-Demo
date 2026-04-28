export type HabitCategory = 'Learning' | 'Fitness' | 'Career' | 'Health';

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  startDate: string;
}
