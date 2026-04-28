import { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { loadState, resetState, saveState } from './lib/storage';
import { SummaryPage } from './pages/SummaryPage';
import { HabitPage } from './pages/HabitPage';

const App = () => {
  const [state, setState] = useState(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleToggleHabit = (habitId: string) => {
    const today = new Date();
    const year = today.getFullYear();
    const month = `${today.getMonth() + 1}`.padStart(2, '0');
    const day = `${today.getDate()}`.padStart(2, '0');
    const todayIso = `${year}-${month}-${day}`;

    setState((previous) => {
      const currentForToday = previous.entries[todayIso] ?? {};

      return {
        ...previous,
        entries: {
          ...previous.entries,
          [todayIso]: {
            ...currentForToday,
            [habitId]: !currentForToday[habitId],
          },
        },
      };
    });
  };

  const handleAddWater = (liters: number) => {
    const today = new Date();
    const year = today.getFullYear();
    const month = `${today.getMonth() + 1}`.padStart(2, '0');
    const day = `${today.getDate()}`.padStart(2, '0');
    const todayIso = `${year}-${month}-${day}`;

    setState((previous) => ({
      ...previous,
      waterEntries: {
        ...previous.waterEntries,
        [todayIso]: Number(((previous.waterEntries[todayIso] ?? 0) + liters).toFixed(2)),
      },
    }));
  };

  const handleSetWaterGoal = (goalLiters: number) => {
    const safeGoal = Math.max(0.5, goalLiters);
    setState((previous) => ({
      ...previous,
      waterGoalLiters: Number(safeGoal.toFixed(2)),
    }));
  };

  const handleResetEverything = () => {
    const confirmed = window.confirm('Reset everything? This will clear all habits progress, streaks, and water history.');
    if (!confirmed) {
      return;
    }

    setState(resetState());
  };

  return (
    <BrowserRouter>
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
            First page is combined summary. Each habit has its own separate page.
          </p>

          <nav className="mt-4 flex flex-wrap gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  isActive ? 'bg-white text-slate-900' : 'bg-slate-900/45 text-slate-100 hover:bg-slate-900/65'
                }`
              }
            >
              Summary
            </NavLink>
            {state.habits.map((habit) => (
              <NavLink
                key={habit.id}
                to={`/habit/${habit.id}`}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-semibold ${
                    isActive ? 'bg-white text-slate-900' : 'bg-slate-900/45 text-slate-100 hover:bg-slate-900/65'
                  }`
                }
              >
                {habit.name}
              </NavLink>
            ))}
          </nav>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <SummaryPage
                state={state}
                onToggleHabit={handleToggleHabit}
                onAddWater={handleAddWater}
                onSetWaterGoal={handleSetWaterGoal}
              />
            }
          />
          <Route path="/habit/:habitId" element={<HabitPage state={state} onToggleHabit={handleToggleHabit} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default App;
