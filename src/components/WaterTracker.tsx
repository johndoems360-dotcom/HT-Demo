interface WaterTrackerProps {
  todayLiters: number;
  goalLiters: number;
  onAddWater: (liters: number) => void;
  onSetGoal: (goalLiters: number) => void;
}

export const WaterTracker = ({ todayLiters, goalLiters, onAddWater, onSetGoal }: WaterTrackerProps) => {
  const safeGoal = goalLiters > 0 ? goalLiters : 0.5;
  const progress = Math.min(100, Math.round((todayLiters / safeGoal) * 100));

  return (
    <section className="rounded-2xl bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Water Intake</h2>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Goal (L)
          <input
            type="number"
            min={0.5}
            step={0.1}
            value={goalLiters}
            onChange={(event) => onSetGoal(Math.max(0.5, Number(event.target.value) || 0.5))}
            className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-slate-800"
          />
        </label>
      </div>

      <p className="mt-3 text-sm text-slate-600">
        Today: <span className="font-semibold text-slate-900">{todayLiters.toFixed(2)} L</span> / {goalLiters.toFixed(2)} L
      </p>

      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-cyan-500 transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {[0.25, 0.5, 1].map((liters) => (
          <button
            key={liters}
            type="button"
            onClick={() => onAddWater(liters)}
            className="rounded-lg bg-cyan-100 px-3 py-2 text-sm font-medium text-cyan-700 hover:bg-cyan-200"
          >
            +{liters} L
          </button>
        ))}
      </div>
    </section>
  );
};
