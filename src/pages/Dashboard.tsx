import { useEffect, useMemo, useState } from 'react';
import { HabitCard } from '../components/HabitCard';
import { QuoteBanner } from '../components/QuoteBanner';
import { SummaryPanels } from '../components/SummaryPanels';
import { StreakCalendar } from '../components/StreakCalendar';
import { WaterTracker } from '../components/WaterTracker';
import { buildPeriodSummary } from '../lib/summaries';
import { getQuoteByDate } from '../lib/quotes';
import { calculateCurrentStreak, calculateLongestStreak } from '../lib/streaks';
import { loadState, resetState, saveState } from '../lib/storage';
import { todayISO } from '../lib/date';
import type { SummaryPeriod } from '../types/progress';

export const Dashboard = () => {
  const [state, setState] = useState(() => loadState());
  const [activePeriod, setActivePeriod] = useState<SummaryPeriod>('week');

  const today = todayISO();
  const quote = getQuoteByDate(today);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const todayEntries = state.entries[today] ?? {};
  const todayWater = state.waterEntries[today] ?? 0;

  const summary = useMemo(() => {
    return buildPeriodSummary(activePeriod, state.habits, state.entries, state.waterEntries, state.waterGoalLiters);
  }, [activePeriod, state.entries, state.habits, state.waterEntries, state.waterGoalLiters]);

  const toggleHabit = (habitId: string) => {
    setState((previous) => {
      const currentForToday = previous.entries[today] ?? {};
      return {
        ...previous,
        entries: {
          ...previous.entries,
          [today]: {
            ...currentForToday,
            [habitId]: !currentForToday[habitId],
          },
        },
      };
    });
  };

  const addWater = (liters: number) => {
    setState((previous) => ({
      ...previous,
      waterEntries: {
        ...previous.waterEntries,
        [today]: Number(((previous.waterEntries[today] ?? 0) + liters).toFixed(2)),
      },
    }));
  };

  const setWaterGoal = (goalLiters: number) => {
    setState((previous) => ({
      ...previous,
      waterGoalLiters: Number(goalLiters.toFixed(2)),
    }));
  };

  const handleResetEverything = () => {
    const confirmed = window.confirm('Reset everything? This will clear all habits progress, streaks, and water history.');
    if (!confirmed) {
      return;
    }

    setState(resetState());
    setActivePeriod('week');
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl p-4 pb-10 sm:p-6 lg:p-8">
      <header className="mb-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Habit Tracker</p>
          <button
            type="button"
            onClick={handleResetEverything}
            className="rounded-lg border border-rose-300/60 bg-rose-500/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-rose-100 hover:bg-rose-500/30"
          >
            Reset Everything
          </button>
        </div>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Build consistency every day</h1>
        <p className="mt-2 max-w-2xl text-slate-200">
          Track your main habits, protect your streak, stay hydrated, and review your weekly, monthly, and yearly growth.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <QuoteBanner quote={quote} />
        <WaterTracker
          todayLiters={todayWater}
          goalLiters={state.waterGoalLiters}
          onAddWater={addWater}
          onSetGoal={setWaterGoal}
        />
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-xl font-semibold text-white">Today&apos;s Habits</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {state.habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              completedToday={Boolean(todayEntries[habit.id])}
              currentStreak={calculateCurrentStreak(habit.id, state.entries, today)}
              longestStreak={calculateLongestStreak(habit.id, state.entries)}
              onToggle={toggleHabit}
            />
          ))}
        </div>
      </section>

      <div className="mt-6">
        <StreakCalendar habits={state.habits} entries={state.entries} />
      </div>

      <div className="mt-6">
        <SummaryPanels activePeriod={activePeriod} onChangePeriod={setActivePeriod} summary={summary} />
      </div>
    </main>
  );
};
