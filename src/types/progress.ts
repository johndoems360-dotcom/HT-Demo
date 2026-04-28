export type ISODate = string;

export type DailyHabitCompletion = Record<string, boolean>;

export type HabitEntries = Record<ISODate, DailyHabitCompletion>;

export type WaterEntries = Record<ISODate, number>;

export type SummaryPeriod = 'week' | 'month' | 'year';
