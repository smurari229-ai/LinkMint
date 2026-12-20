import { useEffect, useState } from 'react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import { INITIAL_ROADMAP, type RoadmapMilestone } from '../data/blueprintData';

const CHECKED_KEY = 'linkmint_roadmap_checked_v1';
const CUSTOM_KEY = 'linkmint_roadmap_custom_v1';

export function RoadmapSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [customItems, setCustomItems] = useState<RoadmapMilestone[]>([]);
  const [newWindow, setNewWindow] = useState('Day 91–105');
  const [newTitle, setNewTitle] = useState('');
  const [newDeliverable, setNewDeliverable] = useState('');

  useEffect(() => {
    try {
      const c = localStorage.getItem(CHECKED_KEY);
      if (c) setCheckedIds(JSON.parse(c));
      const items = localStorage.getItem(CUSTOM_KEY);
      if (items) setCustomItems(JSON.parse(items));
    } catch {
      // Ignore invalid localStorage
    }
  }, []);

  const allItems = [...INITIAL_ROADMAP, ...customItems];
  const completedCount = allItems.filter((item) => checkedIds.includes(item.id)).length;
  const pct = allItems.length > 0 ? Math.round((completedCount / allItems.length) * 100) : 0;

  const toggleItem = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((x) => x !== id)
      : [...checkedIds, id];
    setCheckedIds(next);
    try {
      localStorage.setItem(CHECKED_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item: RoadmapMilestone = {
      id: `custom_${Date.now()}`,
      window: newWindow.trim() || 'Custom',
      phase: 'Custom',
      title: newTitle.trim(),
      deliverable: newDeliverable.trim() || 'Execution task added by founder.',
      kpi: 'Target pending',
    };
    const next = [...customItems, item];
    setCustomItems(next);
    setNewTitle('');
    setNewDeliverable('');
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const handleReset = () => {
    setCheckedIds([]);
    setCustomItems([]);
    try {
      localStorage.removeItem(CHECKED_KEY);
      localStorage.removeItem(CUSTOM_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            90-Day Launch Roadmap
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-[65ch]">
            Zero-to-5,000-user step-by-step execution tracker. Checkboxes aapke browser mein automatically save hote hain.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer self-start shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Progress</span>
        </button>
      </div>

      {/* Progress Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-900">Launch Checklist Completion</span>
          <span className="font-mono tabular-nums font-semibold text-emerald-800">
            {completedCount} / {allItems.length} ({pct}%)
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-800 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Milestone List */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {allItems.map((m) => {
          const isDone = checkedIds.includes(m.id);
          return (
            <div
              key={m.id}
              onClick={() => toggleItem(m.id)}
              role="checkbox"
              aria-checked={isDone}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleItem(m.id);
                }
              }}
              className={`p-5 flex flex-col sm:flex-row sm:items-start gap-4 cursor-pointer transition-colors ${
                isDone ? 'bg-slate-50/70' : 'hover:bg-slate-50'
              }`}
            >
              <div
                className={`w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  isDone
                    ? 'bg-emerald-800 border-emerald-800 text-white'
                    : 'bg-white border-slate-300'
                }`}
              >
                {isDone && <Check className="w-3.5 h-3.5" />}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                  <span className="font-mono tabular-nums font-medium text-emerald-800">
                    {m.window}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{m.phase}</span>
                </div>
                <h3
                  className={`text-sm font-semibold ${
                    isDone ? 'line-through text-slate-500' : 'text-slate-900'
                  }`}
                >
                  {m.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.deliverable}</p>
              </div>

              <div className="sm:text-right shrink-0">
                <p className="text-xs text-slate-500">Target KPI</p>
                <p className="text-xs font-mono tabular-nums font-medium text-slate-900 mt-0.5">
                  {m.kpi}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Task */}
      <form
        onSubmit={handleAdd}
        className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
      >
        <h2 className="text-sm font-semibold text-slate-900">Add Custom Launch Task</h2>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            value={newWindow}
            onChange={(e) => setNewWindow(e.target.value)}
            placeholder="Day 91–105"
            className="sm:col-span-2 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          />
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Milestone title (e.g. Launch Flutter Android beta)"
            className="sm:col-span-4 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          />
          <input
            type="text"
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
            placeholder="Deliverable details"
            className="sm:col-span-4 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          />
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </form>
    </div>
  );
}
