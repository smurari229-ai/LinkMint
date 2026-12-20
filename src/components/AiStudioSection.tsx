import { useEffect, useState } from 'react';
import { Check, Copy, Loader2, Trash2 } from 'lucide-react';

interface NetworkRec {
  network: string;
  region: string;
  commissionRange: string;
  whyItFits: string;
}

interface GeneratedKit {
  campaignTitle: string;
  whatsappPost: string;
  reelHook: string;
  recommendedNetworks: NetworkRec[];
  digitalProduct: {
    title: string;
    suggestedPriceInr: string;
    suggestedPriceUsd: string;
    modules: string[];
  };
  dailyRoutineMinutes: string;
  estimatedMonthlyClicks: string;
  complianceNote: string;
}

interface SavedKitEntry {
  id: string;
  createdAt: string;
  niche: string;
  market: string;
  kit: GeneratedKit;
}

const STORAGE_KEY = 'linkmint_saved_ai_kits_v1';

const QUICK_NICHES = [
  'Budget Tech & Gaming Gear',
  'UPSC & Competitive Exam Notes',
  'Skincare & Grooming Under ₹500',
  'Home Office & WFH Desk Setup',
];

export function AiStudioSection() {
  const [niche, setNiche] = useState('Budget Tech & Gaming Gear');
  const [audience, setAudience] = useState('College students & young gamers in Tier 1–2 India');
  const [market, setMarket] = useState<'india' | 'global' | 'hybrid'>('hybrid');
  const [language, setLanguage] = useState<'hinglish' | 'english'>('hinglish');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentKit, setCurrentKit] = useState<GeneratedKit | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [savedKits, setSavedKits] = useState<SavedKitEntry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedKitEntry[];
        if (Array.isArray(parsed)) {
          setSavedKits(parsed);
        }
      }
    } catch {
      // Ignore malformed localStorage
    }
  }, []);

  const persistSaved = (next: SavedKitEntry[]) => {
    setSavedKits(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(0, 10)));
    } catch {
      // Ignore quota errors
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche.trim()) {
      setError('Kripya ek niche ya product category enter karo.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate-kit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, audience, market, language }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      const generated = data.kit as GeneratedKit;
      setCurrentKit(generated);

      const newEntry: SavedKitEntry = {
        id: `${Date.now()}`,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
        }),
        niche: niche.trim(),
        market,
        kit: generated,
      };
      persistSaved([newEntry, ...savedKits]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Campaign kit generate nahi ho paya. Dobara try karo.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, fieldId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldId);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored inside restricted clipboards
    }
  };

  const handleDeleteSaved = (id: string) => {
    persistSaved(savedKits.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Live AI Campaign & Digital-Product Engine
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-[70ch]">
          Ye LinkMint ka real working AI feature hai. Koi bhi niche chuno aur live Gemini backend se ready-to-share WhatsApp deal post, Reel hook, affiliate networks, aur ₹199 PDF product outline generate karo.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Controls */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="space-y-2">
            <label htmlFor="ai-niche" className="text-xs font-medium text-slate-700 block">
              Niche / Category
            </label>
            <input
              id="ai-niche"
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. Budget Tech, Home Decor, Fitness"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_NICHES.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setNiche(preset)}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="ai-audience" className="text-xs font-medium text-slate-700 block">
              Target Audience
            </label>
            <input
              id="ai-audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g. Homemakers, freelancers, college students"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-700 block">Target Market</span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                {(['india', 'global', 'hybrid'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMarket(m)}
                    className={`py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                      market === m
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-700 block">Copy Language</span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                {(['hinglish', 'english'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                      language === lang
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? 'Generating Kit...' : 'Generate Campaign Kit'}</span>
          </button>

          {/* Saved History */}
          {savedKits.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <p className="text-xs font-medium text-slate-500">Saved Kits ({savedKits.length})</p>
              <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
                {savedKits.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setCurrentKit(entry.kit)}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <p className="text-xs font-medium text-slate-900 truncate">
                        {entry.niche}
                      </p>
                      <p className="text-xs text-slate-500">
                        {entry.market.toUpperCase()} · {entry.createdAt}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(entry.id)}
                      aria-label="Delete saved kit"
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Output Panel */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 min-h-[420px]">
          {loading ? (
            <div className="space-y-5 animate-pulse">
              <div className="h-6 bg-slate-200 rounded w-2/3" />
              <div className="h-4 bg-slate-100 rounded w-1/3" />
              <div className="h-28 bg-slate-100 rounded-lg" />
              <div className="h-20 bg-slate-100 rounded-lg" />
              <div className="h-32 bg-slate-100 rounded-lg" />
            </div>
          ) : !currentKit ? (
            <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center px-6">
              <p className="text-base font-semibold text-slate-900">
                Ready to test LinkMint automation
              </p>
              <p className="text-sm text-slate-500 mt-1.5 max-w-[46ch]">
                Left side se apni niche select karo aur &ldquo;Generate Campaign Kit&rdquo; dabao. Real Gemini API aapko ready WhatsApp broadcast, affiliate links, aur ₹199 PDF product outline bana ke degi.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    {currentKit.campaignTitle}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                    Daily effort: {currentKit.dailyRoutineMinutes} · Est. clicks: {currentKit.estimatedMonthlyClicks}
                  </p>
                </div>
              </div>

              {/* WhatsApp Post */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-medium text-slate-500">
                    WhatsApp / Telegram Auto-Broadcast Draft
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopy(currentKit.whatsappPost, 'wa')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:text-emerald-900 cursor-pointer"
                  >
                    {copiedField === 'wa' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Post</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed">
                  {currentKit.whatsappPost}
                </pre>
              </div>

              {/* Reel Hook */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-medium text-slate-500">
                    3-Second Reel / YouTube Short Hook
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopy(currentKit.reelHook, 'reel')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:text-emerald-900 cursor-pointer"
                  >
                    {copiedField === 'reel' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Hook</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm font-medium text-slate-900 bg-emerald-50/70 border border-emerald-200/70 rounded-lg p-3.5">
                  &ldquo;{currentKit.reelHook}&rdquo;
                </p>
              </div>

              {/* Networks Table */}
              <div className="space-y-2">
                <h3 className="text-xs font-medium text-slate-500">
                  Recommended Affiliate Networks
                </h3>
                <div className="border border-slate-200 rounded-lg overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <th className="py-2 px-3">Network</th>
                        <th className="py-2 px-3">Region</th>
                        <th className="py-2 px-3 text-right">Commission</th>
                        <th className="py-2 px-3">Fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {currentKit.recommendedNetworks.map((net) => (
                        <tr key={net.network}>
                          <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap">
                            {net.network}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                            {net.region}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-emerald-800 whitespace-nowrap">
                            {net.commissionRange}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">{net.whyItFits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Digital Product */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Suggested Digital Mini-Product
                    </p>
                    <h4 className="text-sm font-semibold text-slate-900 mt-0.5">
                      {currentKit.digitalProduct.title}
                    </h4>
                  </div>
                  <p className="text-xs font-mono tabular-nums font-semibold text-emerald-800 whitespace-nowrap">
                    {currentKit.digitalProduct.suggestedPriceInr} · {currentKit.digitalProduct.suggestedPriceUsd}
                  </p>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                  {currentKit.digitalProduct.modules.map((mod) => (
                    <li key={mod}>{mod}</li>
                  ))}
                </ul>
              </div>

              {/* Compliance Note */}
              <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
                Compliance reminder: {currentKit.complianceNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
