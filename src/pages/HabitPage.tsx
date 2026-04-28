import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HabitCard } from '../components/HabitCard';
import { StreakCalendar } from '../components/StreakCalendar';
import { buildPeriodSummary } from '../lib/summaries';
import { calculateCurrentStreak, calculateLongestStreak } from '../lib/streaks';
import { todayISO } from '../lib/date';
import type { AppState } from '../lib/storage';
import type { SummaryPeriod } from '../types/progress';

interface HabitPageProps {
  state: AppState;
  onToggleHabit: (habitId: string) => void;
}

const periodLabels: Record<SummaryPeriod, string> = {
  week: 'Weekly',
  month: 'Monthly',
  year: 'Yearly',
};

export const HabitPage = ({ state, onToggleHabit }: HabitPageProps) => {
  const { habitId } = useParams<{ habitId: string }>();
  const [period, setPeriod] = useState<SummaryPeriod>('week');
  const today = todayISO();

  const habit = state.habits.find((item) => item.id === habitId);

  const periodSummary = useMemo(() => {
    if (!habit) {
      return null;
    }

    const summary = buildPeriodSummary(period, state.habits, state.entries, state.waterEntries, state.waterGoalLiters);
    return summary.habits.find((item) => item.habitId === habit.id) ?? null;
  }, [habit, period, state.entries, state.habits, state.waterEntries, state.waterGoalLiters]);

  if (!habit) {
    return (
      <section className="rounded-2xl bg-white p-6 shadow-card">
        <p className="text-slate-700">Habit not found.</p>
        <Link to="/" className="mt-3 inline-flex rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
          Back to Summary
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="rounded-2xl bg-white p-5 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-slate-900">{habit.name} Page</h2>
          <Link to="/" className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white">
            Back to Summary
          </Link>
        </div>
        <HabitCard
          habit={habit}
          completedToday={Boolean(state.entries[today]?.[habit.id])}
          currentStreak={calculateCurrentStreak(habit.id, state.entries, today)}
          longestStreak={calculateLongestStreak(habit.id, state.entries)}
          onToggle={onToggleHabit}
        />
      </section>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-900">Habit Summary</h3>
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {(Object.keys(periodLabels) as SummaryPeriod[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPeriod(item)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  period === item ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {periodLabels[item]}
              </button>
            ))}
          </div>
        </div>

        {periodSummary ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-slate-100 p-3">
              <p className="text-xs uppercase text-slate-500">Completion</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{periodSummary.completionRate}%</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-3">
              <p className="text-xs uppercase text-slate-500">Done</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{periodSummary.completedDays}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-3">
              <p className="text-xs uppercase text-slate-500">Missed</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{periodSummary.missedDays}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-3">
              <p className="text-xs uppercase text-slate-500">Best streak</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{periodSummary.longestStreak}</p>
            </div>
          </div>
        ) : null}
      </section>

      <div className="mt-6">
        <StreakCalendar habits={[habit]} entries={state.entries} />
      </div>
    </>
  );
};
