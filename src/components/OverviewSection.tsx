import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BRAND_INFO,
  COMPETITORS,
  USER_JOURNEY,
} from '../data/blueprintData';

interface OverviewSectionProps {
  onNavigate: (tab: string) => void;
}

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  const [heroError, setHeroError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  return (
    <div className="space-y-10">
      {/* Split Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8">
          <div className="space-y-5">
            <p className="text-xs font-medium text-emerald-800 tracking-wide">
              India + Global Passive Income Platform · Product Blueprint
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-[1.15] [text-wrap:balance]">
              {BRAND_INFO.tagline}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-[58ch]">
              {BRAND_INFO.oneLinePitch}
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('monetization')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Revenue Model</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ai-studio')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Test Live AI Engine</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden min-h-[280px] relative">
          {!heroError ? (
            <img
              src={BRAND_INFO.heroImage}
              alt="LinkMint passive-income analytics dashboard on laptop and mobile"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 to-emerald-950 text-white">
              <p className="text-2xl font-semibold tracking-tight">{BRAND_INFO.name}</p>
              <p className="text-sm text-emerald-200 mt-1">{BRAND_INFO.taglineEn}</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6">
            <p className="text-xs font-medium text-emerald-200">
              Model Summary · Hybrid SaaS + Affiliate + Marketplace
            </p>
            <p className="text-sm text-white mt-0.5">
              10–15 min/day user effort · Background SEO & WhatsApp auto-queue
            </p>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">User Daily Effort</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-2">
            10–15 min
          </p>
          <p className="text-xs text-slate-500 mt-1">1-tap approve & share AI deal queue</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Revenue Streams</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-2">
            6 Layers
          </p>
          <p className="text-xs text-slate-500 mt-1">SaaS · Affiliate · Fee · B2B · Ads · IAP</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">1L Users Monthly Est.</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-emerald-800 mt-2">
            ₹93L – ₹2.15Cr
          </p>
          <p className="text-xs text-slate-500 mt-1">Conservative to optimistic blended MRR</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">MVP Build Time</p>
          <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-2">
            30 Days
          </p>
          <p className="text-xs text-slate-500 mt-1">Web storefront + AI writer + UPI payouts</p>
        </div>
      </div>

      {/* Why LinkMint Wins / Competitor Matrix */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              01. Competition Se Alag Kyun Hai
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Existing tools ek hi kaam karte hain; LinkMint link-in-bio, smart affiliate routing, AI copy aur digital products ko ek automated loop mein jodta hai.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-3 px-4">Platform</th>
                <th className="py-3 px-4">SEO Storefront</th>
                <th className="py-3 px-4">Auto Affiliate</th>
                <th className="py-3 px-4">Digital Products</th>
                <th className="py-3 px-4">AI Broadcast</th>
                <th className="py-3 px-4">India Payout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMPETITORS.map((row) => {
                const isUs = row.platform === 'LinkMint';
                return (
                  <tr
                    key={row.platform}
                    className={isUs ? 'bg-emerald-50/70 font-medium text-slate-900' : 'hover:bg-slate-50 text-slate-700'}
                  >
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        {isUs && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                        <span>{row.platform}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.storefront}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.autoAffiliate}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.digitalProducts}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.aiBroadcast}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{row.indiaPayout}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* User Journey */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            02. End-to-End User Journey
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Naye user ka acquisition se lekar recurring Pro retention aur payouts tak ka exact flow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {USER_JOURNEY.map((step) => (
            <div
              key={step.stage}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-emerald-800">{step.stage}</p>
                <p className="text-xs text-slate-500">{step.channel}</p>
                <p className="text-sm text-slate-800 leading-relaxed">{step.action}</p>
                <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
                  Trigger: {step.conversionTrigger}
                </p>
              </div>
              <p className="text-xs font-mono tabular-nums font-medium text-slate-900 pt-2 border-t border-slate-200">
                {step.metric}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Deliverables Quick Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          {!avatarError ? (
            <img
              src={BRAND_INFO.founderAvatar}
              alt="Product architect portrait"
              referrerPolicy="no-referrer"
              onError={() => setAvatarError(true)}
              className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-200"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center shrink-0">
              LM
            </div>
          )}
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-slate-900">
              Bottom-Line Recommendation (No Theory, Pure Execution)
            </h3>
            <p className="text-sm text-slate-600 max-w-[68ch]">
              Pehle 30 din mein Play Store ya heavy automation pe time mat lagao. Fast SEO web storefront + Gemini AI WhatsApp deal writer + Smart Amazon/Flipkart link router + Razorpay ₹199 Pro plan launch karo. Jab 100 real users active clicks laayein, tab Flutter app aur Digital Marketplace add karo.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="px-4 py-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Open 90-Day Roadmap
        </button>
      </section>
    </div>
  );
}
