import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CORE_FEATURES, MVP_VS_FULL } from '../data/blueprintData';

export function FeaturesSection() {
  const [phaseFilter, setPhaseFilter] = useState<'ALL' | 'MVP' | 'V2'>('ALL');

  const filteredFeatures = CORE_FEATURES.filter((feat) =>
    phaseFilter === 'ALL' ? true : feat.phase === phaseFilter
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Core Features & MVP Scope
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-[65ch]">
            Har feature ko User Goal → Mechanism → Measurable Benefit ke framework mein define kiya hai. Zero fluff, seedha engineering spec.
          </p>
        </div>

        {/* Segmented filter control */}
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start shrink-0">
          {(['ALL', 'MVP', 'V2'] as const).map((phase) => {
            const active = phaseFilter === phase;
            const label = phase === 'ALL' ? 'All Features' : phase === 'MVP' ? 'MVP (Day 1–30)' : 'V2 (Month 3–6)';
            return (
              <button
                key={phase}
                type="button"
                onClick={() => setPhaseFilter(phase)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feature List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFeatures.map((feat) => (
          <article
            key={feat.number}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-slate-900">
                  {feat.number}. {feat.title}
                </h2>
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                  {feat.phase === 'MVP' ? 'Day 1–30 MVP' : 'Month 3–6 V2'}
                </span>
              </div>

              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="text-xs font-medium text-slate-500 block">User Goal</span>
                  <p className="text-slate-800">{feat.goal}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-500 block">Automation Mechanism</span>
                  <p className="text-slate-600 leading-relaxed">{feat.mechanism}</p>
                </div>
              </div>
            </div>

            <p className="text-xs font-medium text-emerald-800 pt-3 border-t border-slate-100">
              Outcome: {feat.benefit}
            </p>
          </article>
        ))}
      </div>

      {/* Side-by-side MVP vs Full Version */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            MVP vs Full Version (Execution Boundary)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Day 30 tak sirf wahi ship karo jo users se pehla ₹1 kamaane aur validate karne mein help kare.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Phase 1: First 30 Days (MVP)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Lean scope · 1–2 devs · Validate activation & first payouts
              </p>
            </div>
            <ul className="space-y-2.5">
              {MVP_VS_FULL.mvp.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Phase 2: Month 3–6 (Full Scale Platform)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Compounding moats · Global payouts · B2B white-label
              </p>
            </div>
            <ul className="space-y-2.5">
              {MVP_VS_FULL.full.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
