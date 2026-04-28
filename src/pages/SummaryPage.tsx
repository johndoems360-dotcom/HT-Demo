import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HabitCard } from '../components/HabitCard';
import { QuoteBanner } from '../components/QuoteBanner';
import { SummaryPanels } from '../components/SummaryPanels';
import { StreakCalendar } from '../components/StreakCalendar';
import { WaterTracker } from '../components/WaterTracker';
import { buildPeriodSummary } from '../lib/summaries';
import { getQuoteByDate } from '../lib/quotes';
import { calculateCurrentStreak, calculateLongestStreak } from '../lib/streaks';
import { todayISO } from '../lib/date';
import type { AppState } from '../lib/storage';
import type { SummaryPeriod } from '../types/progress';

interface SummaryPageProps {
  state: AppState;
  onToggleHabit: (habitId: string) => void;
  onAddWater: (liters: number) => void;
  onSetWaterGoal: (goalLiters: number) => void;
}

export const SummaryPage = ({ state, onToggleHabit, onAddWater, onSetWaterGoal }: SummaryPageProps) => {
  const [activePeriod, setActivePeriod] = useState<SummaryPeriod>('week');

  const today = todayISO();
  const quote = getQuoteByDate(today);
  const todayEntries = state.entries[today] ?? {};
  const todayWater = state.waterEntries[today] ?? 0;

  const summary = useMemo(() => {
    return buildPeriodSummary(activePeriod, state.habits, state.entries, state.waterEntries, state.waterGoalLiters);
  }, [activePeriod, state.entries, state.habits, state.waterEntries, state.waterGoalLiters]);

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <QuoteBanner quote={quote} />
        <WaterTracker
          todayLiters={todayWater}
          goalLiters={state.waterGoalLiters}
          onAddWater={onAddWater}
          onSetGoal={onSetWaterGoal}
        />
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-xl font-semibold text-white">Today&apos;s Habits</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {state.habits.map((habit) => (
            <div key={habit.id}>
              <HabitCard
                habit={habit}
                completedToday={Boolean(todayEntries[habit.id])}
                currentStreak={calculateCurrentStreak(habit.id, state.entries, today)}
                longestStreak={calculateLongestStreak(habit.id, state.entries)}
                onToggle={onToggleHabit}
              />
              <Link
                to={`/habit/${habit.id}`}
                className="mt-2 inline-flex rounded-lg bg-slate-900/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-100 hover:bg-slate-900/70"
              >
                Open Habit Page
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6">
        <StreakCalendar habits={state.habits} entries={state.entries} />
      </div>

      <div className="mt-6">
        <SummaryPanels activePeriod={activePeriod} onChangePeriod={setActivePeriod} summary={summary} />
      </div>
    </>
  );
};
