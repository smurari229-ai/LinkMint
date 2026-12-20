import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  PROJECTION_PRESETS,
  REVENUE_STREAMS,
  formatInr,
  formatUsdFromInr,
} from '../data/blueprintData';

export function MonetizationSection() {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [simUsers, setSimUsers] = useState<number>(10000);
  const [proConvPct, setProConvPct] = useState<number>(5.0);
  const [proPriceInr, setProPriceInr] = useState<number>(229);
  const [affiliatePerUserInr, setAffiliatePerUserInr] = useState<number>(36);
  const [marketplacePerUserInr, setMarketplacePerUserInr] = useState<number>(20);
  const [whitelabelClients, setWhitelabelClients] = useState<number>(15);
  const [adsIapPerUserInr, setAdsIapPerUserInr] = useState<number>(10);

  const fmt = (inrVal: number) =>
    currency === 'INR' ? formatInr(inrVal) : formatUsdFromInr(inrVal);

  const liveBreakdown = useMemo(() => {
    const proRev = simUsers * (proConvPct / 100) * proPriceInr;
    const affiliateRev = simUsers * affiliatePerUserInr;
    const marketplaceRev = simUsers * marketplacePerUserInr;
    const whitelabelRev = whitelabelClients * 5999;
    const adsIapRev = simUsers * adsIapPerUserInr;
    const total = proRev + affiliateRev + marketplaceRev + whitelabelRev + adsIapRev;

    return {
      total,
      annualRunRate: total * 12,
      arpu: simUsers > 0 ? total / simUsers : 0,
      rows: [
        { name: 'Pro SaaS', value: proRev, color: '#065F46' },
        { name: 'Affiliate Share', value: affiliateRev, color: '#047857' },
        { name: 'Marketplace Fee', value: marketplaceRev, color: '#0F766E' },
        { name: 'White-Label B2B', value: whitelabelRev, color: '#334155' },
        { name: 'Smart Ads + IAP', value: adsIapRev, color: '#64748B' },
      ],
    };
  }, [
    simUsers,
    proConvPct,
    proPriceInr,
    affiliatePerUserInr,
    marketplacePerUserInr,
    whitelabelClients,
    adsIapPerUserInr,
  ]);

  const projectionChartData = useMemo(() => {
    return PROJECTION_PRESETS.map((p) => {
      const conservative =
        p.users * p.proConvConservative * p.proArpuInr +
        p.users * p.affiliatePerUserConservative +
        p.users * p.marketplaceFeeConservative +
        p.whitelabelClientsConservative * p.whitelabelArpuInr +
        p.users * p.adsIapConservative;

      const optimistic =
        p.users * p.proConvOptimistic * p.proArpuInr +
        p.users * p.affiliatePerUserOptimistic +
        p.users * p.marketplaceFeeOptimistic +
        p.whitelabelClientsOptimistic * p.whitelabelArpuInr +
        p.users * p.adsIapOptimistic;

      return {
        tierLabel: p.tierLabel,
        users: p.users,
        conservative,
        optimistic,
        conservativeLakh: Number((conservative / 100000).toFixed(2)),
        optimisticLakh: Number((optimistic / 100000).toFixed(2)),
      };
    });
  }, []);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Monetization Model & Live Revenue Simulator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-[70ch]">
            6 layered revenue streams taaki sirf subscriptions ya ads pe dependency na rahe. Sliders ghuma ke apna custom monthly aur annual revenue model test karo.
          </p>
        </div>
        <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg self-start shrink-0">
          {(['INR', 'USD'] as const).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => setCurrency(curr)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                currency === curr
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      {/* Live Simulator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Interactive Unit Economics Controls
            </h2>
            <button
              type="button"
              onClick={() => {
                setSimUsers(10000);
                setProConvPct(5.0);
                setProPriceInr(229);
                setAffiliatePerUserInr(36);
                setMarketplacePerUserInr(20);
                setWhitelabelClients(15);
                setAdsIapPerUserInr(10);
              }}
              className="text-xs font-medium text-emerald-800 hover:text-emerald-900 cursor-pointer whitespace-nowrap"
            >
              Reset Defaults
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            <label className="space-y-2 block">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">Active Users</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {simUsers.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={150000}
                step={500}
                value={simUsers}
                onChange={(e) => setSimUsers(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>

            <label className="space-y-2 block">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">Free → Pro Conversion</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {proConvPct.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={proConvPct}
                onChange={(e) => setProConvPct(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>

            <label className="space-y-2 block">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">Blended Pro ARPU (India+Global)</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {fmt(proPriceInr)}/mo
                </span>
              </div>
              <input
                type="range"
                min={99}
                max={699}
                step={10}
                value={proPriceInr}
                onChange={(e) => setProPriceInr(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>

            <label className="space-y-2 block">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">Platform Affiliate Share / User</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {fmt(affiliatePerUserInr)}/mo
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={120}
                step={1}
                value={affiliatePerUserInr}
                onChange={(e) => setAffiliatePerUserInr(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>

            <label className="space-y-2 block">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">Marketplace Fee / User</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {fmt(marketplacePerUserInr)}/mo
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={80}
                step={2}
                value={marketplacePerUserInr}
                onChange={(e) => setMarketplacePerUserInr(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>

            <label className="space-y-2 block">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">White-Label Agencies (₹5,999/mo)</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {whitelabelClients}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                step={1}
                value={whitelabelClients}
                onChange={(e) => setWhitelabelClients(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>

            <label className="space-y-2 block sm:col-span-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700">Smart Native Ads + IAP / User</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {fmt(adsIapPerUserInr)}/mo
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={1}
                value={adsIapPerUserInr}
                onChange={(e) => setAdsIapPerUserInr(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Estimated Monthly Revenue (MRR)</p>
            <p className="text-3xl font-semibold font-mono tabular-nums text-emerald-800 mt-1">
              {fmt(liveBreakdown.total)}
            </p>
            <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
              ARR: {fmt(liveBreakdown.annualRunRate)} · Blended ARPU: {fmt(liveBreakdown.arpu)}/user
            </p>
          </div>

          <div className="h-[190px] w-full my-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={liveBreakdown.rows}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={2}
                >
                  {liveBreakdown.rows.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => fmt(Number(value ?? 0))}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3">
            {liveBreakdown.rows.map((row) => {
              const pct = liveBreakdown.total > 0 ? (row.value / liveBreakdown.total) * 100 : 0;
              return (
                <div key={row.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: row.color }}
                    />
                    <span>{row.name}</span>
                  </span>
                  <span className="font-mono tabular-nums text-slate-900 font-medium">
                    {fmt(row.value)} ({pct.toFixed(0)}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 Revenue Streams Table */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            01. Target Revenue Mix Breakdown (100% Portfolio)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Har revenue stream ka recommended % contribution, India vs Global pricing, aur exponential scaling mechanism.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-4">Revenue Stream</th>
                <th className="py-3 px-4 text-right">Target Share</th>
                <th className="py-3 px-4">India Pricing</th>
                <th className="py-3 px-4">Global Pricing</th>
                <th className="py-3 px-4">How It Scales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {REVENUE_STREAMS.map((stream) => (
                <tr key={stream.id} className="hover:bg-slate-50 align-top">
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-900">{stream.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{stream.type}</p>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-emerald-800 whitespace-nowrap">
                    {stream.sharePct}%
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 text-xs">{stream.indiaPricing}</td>
                  <td className="py-3.5 px-4 text-slate-700 text-xs">{stream.globalPricing}</td>
                  <td className="py-3.5 px-4 text-slate-600 text-xs max-w-[300px] leading-relaxed">
                    {stream.scalingNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Realistic Revenue Projections (1K / 10K / 1L) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            02. Realistic Revenue Projection (Conservative vs Optimistic)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Numbers realistic conversion rates (3.5%–9.5% Pro, ₹18–₹88/user platform affiliate share) par based hain — bina exaggerated claims ke.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
            <p className="text-xs font-medium text-slate-500 mb-4">
              Monthly Revenue Scale (INR Lakhs)
            </p>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectionChartData} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="tierLabel" tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#475569' }}
                    tickFormatter={(v) => `₹${v}L`}
                  />
                  <Tooltip
                    formatter={(val) => `₹${val} Lakhs / mo`}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    dataKey="conservativeLakh"
                    name="Conservative"
                    fill="#64748B"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="optimisticLakh"
                    name="Optimistic"
                    fill="#065F46"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-x-auto flex flex-col justify-center">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-3 px-4">Active Users</th>
                  <th className="py-3 px-4 text-right">Conservative / mo</th>
                  <th className="py-3 px-4 text-right">Optimistic / mo</th>
                  <th className="py-3 px-4 text-right">Annual (Cons.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {projectionChartData.map((row) => (
                  <tr key={row.tierLabel} className="hover:bg-slate-50">
                    <td className="py-4 px-4 font-medium text-slate-900 whitespace-nowrap">
                      {row.tierLabel}
                    </td>
                    <td className="py-4 px-4 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {fmt(row.conservative)}
                    </td>
                    <td className="py-4 px-4 text-right font-mono tabular-nums font-semibold text-emerald-800 whitespace-nowrap">
                      {fmt(row.optimistic)}
                    </td>
                    <td className="py-4 px-4 text-right font-mono tabular-nums text-slate-600 whitespace-nowrap">
                      {fmt(row.conservative * 12)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-slate-500 px-4 py-3 border-t border-slate-100">
              Note: Server + AI + Payment Gateway costs roughly 14–18% of revenue at 10K+ users, leaving ~70%+ gross contribution margin before marketing spend.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
