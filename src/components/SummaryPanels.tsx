import type { SummaryPeriod } from '../types/progress';
import type { PeriodSummary } from '../lib/summaries';

interface SummaryPanelsProps {
  activePeriod: SummaryPeriod;
  onChangePeriod: (period: SummaryPeriod) => void;
  summary: PeriodSummary;
}

const periodLabel: Record<SummaryPeriod, string> = {
  week: 'Weekly',
  month: 'Monthly',
  year: 'Yearly',
};

export const SummaryPanels = ({ activePeriod, onChangePeriod, summary }: SummaryPanelsProps) => {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Progress Summary</h2>
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {(Object.keys(periodLabel) as SummaryPeriod[]).map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => onChangePeriod(period)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                activePeriod === period ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {periodLabel[period]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase text-slate-500">Total completions</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{summary.totalCompletions}</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase text-slate-500">Missed days</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{summary.totalMissedDays}</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase text-slate-500">Avg water</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {summary.waterAverage.toFixed(2)}L <span className="text-sm font-medium text-slate-500">/ {summary.waterGoal.toFixed(1)}L</span>
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {summary.habits.map((habit) => (
          <div key={habit.habitId} className="rounded-xl border border-slate-200 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-slate-900">{habit.habitName}</p>
              <p className="text-sm font-medium text-slate-600">{habit.completionRate}% completion</p>
            </div>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600">
              <p>Done: {habit.completedDays}</p>
              <p>Missed: {habit.missedDays}</p>
              <p>Current streak: {habit.currentStreak}</p>
              <p>Best streak: {habit.longestStreak}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
