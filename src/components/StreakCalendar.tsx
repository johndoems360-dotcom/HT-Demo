import { useMemo, useState } from 'react';
import type { Habit } from '../types/habit';
import type { HabitEntries, ISODate } from '../types/progress';
import { toISODate, todayISO } from '../lib/date';
import { calculateCurrentStreak, calculateLongestStreak } from '../lib/streaks';

interface StreakCalendarProps {
  habits: Habit[];
  entries: HabitEntries;
}

type DayStatus = 'done' | 'missed' | 'upcoming' | 'inactive';

const weekdayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const toMonthStart = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

const monthTitle = (date: Date): string => {
  return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
};

const getDayStatus = (
  habitId: string,
  habitStartDate: ISODate,
  entries: HabitEntries,
  dayIsoDate: ISODate,
  today: ISODate
): DayStatus => {
  if (dayIsoDate < habitStartDate) {
    return 'inactive';
  }

  if (entries[dayIsoDate]?.[habitId]) {
    return 'done';
  }

  if (dayIsoDate >= today) {
    return 'upcoming';
  }

  return 'missed';
};

export const StreakCalendar = ({ habits, entries }: StreakCalendarProps) => {
  const [selectedHabitId, setSelectedHabitId] = useState(habits[0]?.id ?? '');
  const [monthCursor, setMonthCursor] = useState<Date>(() => toMonthStart(new Date()));

  const selectedHabit = habits.find((habit) => habit.id === selectedHabitId) ?? habits[0];
  const today = todayISO();

  const currentStreak = selectedHabit
    ? calculateCurrentStreak(selectedHabit.id, entries, today)
    : 0;
  const bestStreak = selectedHabit
    ? calculateLongestStreak(selectedHabit.id, entries)
    : 0;

  const calendarDays = useMemo(() => {
    if (!selectedHabit) {
      return [] as Array<{ key: string; label: string; status: DayStatus; isToday: boolean }>;
    }

    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const weekStartsOnMonday = ((firstDay.getDay() + 6) % 7);
    const blanks = Array.from({ length: weekStartsOnMonday }, (_, index) => ({
      key: `blank-${index}`,
      label: '',
      status: 'inactive' as const,
      isToday: false,
    }));

    const days = Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      const date = new Date(year, month, day);
      const isoDate = toISODate(date);
      const status = getDayStatus(selectedHabit.id, selectedHabit.startDate, entries, isoDate, today);

      return {
        key: isoDate,
        label: `${day}`,
        status,
        isToday: isoDate === today,
      };
    });

    return [...blanks, ...days];
  }, [entries, monthCursor, selectedHabit, today]);

  const shiftMonth = (offset: number) => {
    setMonthCursor((previous) => toMonthStart(new Date(previous.getFullYear(), previous.getMonth() + offset, 1)));
  };

  return (
    <section className="rounded-2xl bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Streak Calendar</h2>
        <select
          value={selectedHabit?.id ?? ''}
          onChange={(event) => setSelectedHabitId(event.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800"
        >
          {habits.map((habit) => (
            <option key={habit.id} value={habit.id}>
              {habit.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
        >
          Prev
        </button>
        <p className="text-sm font-semibold text-slate-800">{monthTitle(monthCursor)}</p>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200"
        >
          Next
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1">
        {weekdayLabels.map((label) => (
          <p key={label} className="py-1 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
            {label}
          </p>
        ))}

        {calendarDays.map((day) => {
          const statusClass =
            day.status === 'done'
              ? 'bg-emerald-500 text-white'
              : day.status === 'missed'
                ? 'bg-rose-200 text-rose-700'
                : day.status === 'upcoming'
                  ? 'bg-slate-100 text-slate-600'
                  : 'bg-transparent text-slate-300';

          return (
            <div
              key={day.key}
              className={`aspect-square rounded-lg border text-sm font-medium ${
                day.label ? 'border-slate-200' : 'border-transparent'
              } ${statusClass} ${day.isToday ? 'ring-2 ring-indigo-400 ring-offset-1' : ''} flex items-center justify-center`}
            >
              {day.label}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-emerald-500" />Done</span>
        <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-rose-200" />Missed</span>
        <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-slate-100" />Upcoming</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">Current streak</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{currentStreak} days</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">Best streak</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{bestStreak} days</p>
        </div>
      </div>
    </section>
  );
};
