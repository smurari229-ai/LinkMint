import {
  GROWTH_CHANNELS,
  RISK_MATRIX,
  TECH_STACK,
} from '../data/blueprintData';

export function ArchitectureSection() {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Tech Stack, Growth Channels & Risk Matrix
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-[70ch]">
          Production-ready architecture jo ₹2,000/mo se start hoke 1 lakh+ users tak bina rewrite ke scale ho sake, plus India-specific legal aur platform compliance guardrails.
        </p>
      </div>

      {/* Tech Stack */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            01. Recommended Tech Stack
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Mobile (Flutter) + SEO Web Storefronts (Next.js) + SQL financial ledger (PostgreSQL).
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-4">Layer</th>
                <th className="py-3 px-4">Recommended Choice</th>
                <th className="py-3 px-4">Why This Stack</th>
                <th className="py-3 px-4 text-right">Start Cost</th>
                <th className="py-3 px-4">Scale Path</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {TECH_STACK.map((row) => (
                <tr key={row.layer} className="hover:bg-slate-50 align-top">
                  <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                    {row.layer}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-emerald-800 text-xs">
                    {row.choice}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 max-w-[280px] leading-relaxed">
                    {row.why}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-slate-800 whitespace-nowrap">
                    {row.monthlyCostStart}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                    {row.scaleUpgrade}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Growth & Marketing Strategy */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            02. Growth & Marketing Channels (India-First Playbook)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Cold ads ke bajay community seeding, Reels + DM automation, aur programmatic SEO pe focus karo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GROWTH_CHANNELS.map((ch) => (
            <div
              key={ch.channel}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">{ch.channel}</h3>
                  <span className="text-xs font-mono tabular-nums text-emerald-800 shrink-0">
                    {ch.cacEstimate}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{ch.strategy}</p>
                <p className="text-xs text-slate-800 leading-relaxed pt-2 border-t border-slate-100">
                  India Tactic: {ch.indiaTactic}
                </p>
              </div>
              <p className="text-xs text-slate-500">Effort level: {ch.effort}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Risk & Compliance Matrix */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            03. Potential Risks & India Compliance Solutions
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Play Store rejections, TDS/GST surprises, aur ASCI penalties se bachne ke liye Day 1 guardrails.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-4">Risk Area</th>
                <th className="py-3 px-4">Impact</th>
                <th className="py-3 px-4">What Can Go Wrong</th>
                <th className="py-3 px-4">Practical Solution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {RISK_MATRIX.map((item) => (
                <tr key={item.category} className="hover:bg-slate-50 align-top">
                  <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                    {item.category}
                  </td>
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <span className={item.severity === 'High' ? 'text-amber-700' : 'text-slate-600'}>
                      {item.severity}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-700 max-w-[260px] leading-relaxed">
                    {item.risk}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-700 max-w-[340px] leading-relaxed">
                    {item.solution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
