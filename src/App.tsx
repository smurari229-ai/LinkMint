import { useState } from 'react';
import {
  CalendarCheck,
  Compass,
  Cpu,
  Layers,
  Menu,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { BRAND_INFO } from './data/blueprintData';
import { OverviewSection } from './components/OverviewSection';
import { MonetizationSection } from './components/MonetizationSection';
import { FeaturesSection } from './components/FeaturesSection';
import { AiStudioSection } from './components/AiStudioSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { RoadmapSection } from './components/RoadmapSection';

type NavTab =
  | 'overview'
  | 'monetization'
  | 'features'
  | 'ai-studio'
  | 'architecture'
  | 'roadmap';

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  breadcrumb: string;
  icon: typeof Compass;
}> = [
  { id: 'overview', label: 'Concept & Pitch', breadcrumb: 'Concept & Pitch', icon: Compass },
  {
    id: 'monetization',
    label: 'Monetization',
    breadcrumb: 'Monetization & Simulator',
    icon: TrendingUp,
  },
  { id: 'features', label: 'Features & MVP', breadcrumb: 'Features & MVP Scope', icon: Layers },
  { id: 'ai-studio', label: 'AI Deal Engine', breadcrumb: 'Live AI Deal Engine', icon: Sparkles },
  {
    id: 'architecture',
    label: 'Stack & Risks',
    breadcrumb: 'Tech Stack, Growth & Risks',
    icon: Cpu,
  },
  { id: 'roadmap', label: '90-Day Roadmap', breadcrumb: '90-Day Launch Roadmap', icon: CalendarCheck },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  const handleSelectTab = (id: string) => {
    const valid = NAV_ITEMS.find((n) => n.id === id);
    if (valid) {
      setActiveTab(valid.id);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[248px] shrink-0 bg-white border-r border-slate-200 sticky top-0 h-screen">
        <div className="h-16 px-6 flex items-center border-b border-slate-200">
          <button
            type="button"
            onClick={() => handleSelectTab('overview')}
            className="text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap cursor-pointer"
          >
            {BRAND_INFO.name}
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-emerald-50 text-emerald-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-800' : 'text-slate-400'}`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 text-xs text-slate-500 space-y-1">
          <p className="font-medium text-slate-700">India + Global Blueprint</p>
          <p>Hinglish practical product spec</p>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/35"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[260px] max-w-[80vw] bg-white h-full border-r border-slate-200 flex flex-col">
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
              <span className="text-lg font-semibold text-slate-900">{BRAND_INFO.name}</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <span className="text-slate-500 hidden sm:inline">LinkMint Blueprint</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="font-medium text-slate-900 truncate">{currentNav.breadcrumb}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectTab('ai-studio')}
              className="px-4 py-2 text-xs font-medium text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Try AI Engine
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
          {activeTab === 'overview' && <OverviewSection onNavigate={handleSelectTab} />}
          {activeTab === 'monetization' && <MonetizationSection />}
          {activeTab === 'features' && <FeaturesSection />}
          {activeTab === 'ai-studio' && <AiStudioSection />}
          {activeTab === 'architecture' && <ArchitectureSection />}
          {activeTab === 'roadmap' && <RoadmapSection />}
        </main>

        <footer className="border-t border-slate-200 bg-white px-4 sm:px-8 py-5">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>LinkMint — Automated Passive-Income Storefront Blueprint</span>
            <span>All projections are realistic estimates; verify GST/TDS compliance with a CA.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
