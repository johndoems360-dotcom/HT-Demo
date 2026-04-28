import type { Habit } from '../types/habit';

interface HabitCardProps {
  habit: Habit;
  completedToday: boolean;
  currentStreak: number;
  longestStreak: number;
  onToggle: (habitId: string) => void;
}

const categoryTone: Record<Habit['category'], string> = {
  Learning: 'bg-indigo-100 text-indigo-700',
  Fitness: 'bg-emerald-100 text-emerald-700',
  Career: 'bg-amber-100 text-amber-700',
  Health: 'bg-cyan-100 text-cyan-700',
};

export const HabitCard = ({
  habit,
  completedToday,
  currentStreak,
  longestStreak,
  onToggle,
}: HabitCardProps) => {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${categoryTone[habit.category]}`}>
            {habit.category}
          </span>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">{habit.name}</h3>
        </div>
        <button
          type="button"
          onClick={() => onToggle(habit.id)}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            completedToday
              ? 'bg-emerald-600 text-white hover:bg-emerald-500'
              : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
          }`}
        >
          {completedToday ? 'Done ✓' : 'Mark Done'}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">Current streak</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{currentStreak} days</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">Longest streak</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{longestStreak} days</p>
        </div>
      </div>
    </article>
  );
};
