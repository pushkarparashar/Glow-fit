import React from 'react';
import { Sparkles, CalendarCheck, Activity, Search, MessageSquare, Compass, History, Camera } from 'lucide-react';

interface HeaderProps {
  activeTab: 'analyze' | 'plan' | 'tracker' | 'contour' | 'ingredients' | 'chat';
  setActiveTab: (tab: 'analyze' | 'plan' | 'tracker' | 'contour' | 'ingredients' | 'chat') => void;
  hasAnalysis: boolean;
  historyCount: number;
  onOpenHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasAnalysis,
  historyCount,
  onOpenHistory,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('analyze')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-rose-400 flex items-center justify-center text-white shadow-md shadow-emerald-200">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">GlowFit</span>
                <span className="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider bg-emerald-100 text-emerald-800 rounded-full">
                  Face AI
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">Dermatology & Skin-Diet Analysis</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl text-sm font-medium">
            <button
              onClick={() => setActiveTab('analyze')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'analyze'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Face Scanner</span>
            </button>

            <button
              onClick={() => setActiveTab('plan')}
              disabled={!hasAnalysis}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                !hasAnalysis
                  ? 'opacity-40 cursor-not-allowed text-slate-400'
                  : activeTab === 'plan'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>My Routine & Diet</span>
            </button>

            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'tracker'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Daily Log</span>
            </button>

            <button
              onClick={() => setActiveTab('contour')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'contour'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Gua Sha & Contour</span>
            </button>

            <button
              onClick={() => setActiveTab('ingredients')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'ingredients'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Ingredient Checker</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'chat'
                  ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>AI Advisor</span>
            </button>
          </nav>

          {/* Right Action: History Drawer Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenHistory}
              className="relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/60 rounded-xl transition-colors"
            >
              <History className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">Saved Plans</span>
              {historyCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold bg-emerald-600 text-white rounded-full">
                  {historyCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden items-center justify-between overflow-x-auto py-2 gap-2 border-t border-slate-100 scrollbar-none">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`flex-shrink-0 px-3 py-1 text-xs rounded-full ${
              activeTab === 'analyze' ? 'bg-emerald-600 text-white font-semibold' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Scanner
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            disabled={!hasAnalysis}
            className={`flex-shrink-0 px-3 py-1 text-xs rounded-full ${
              !hasAnalysis
                ? 'opacity-40 text-slate-400 bg-slate-100'
                : activeTab === 'plan'
                ? 'bg-emerald-600 text-white font-semibold'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            My Routine
          </button>
          <button
            onClick={() => setActiveTab('tracker')}
            className={`flex-shrink-0 px-3 py-1 text-xs rounded-full ${
              activeTab === 'tracker' ? 'bg-emerald-600 text-white font-semibold' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Daily Log
          </button>
          <button
            onClick={() => setActiveTab('contour')}
            className={`flex-shrink-0 px-3 py-1 text-xs rounded-full ${
              activeTab === 'contour' ? 'bg-emerald-600 text-white font-semibold' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Gua Sha
          </button>
          <button
            onClick={() => setActiveTab('ingredients')}
            className={`flex-shrink-0 px-3 py-1 text-xs rounded-full ${
              activeTab === 'ingredients' ? 'bg-emerald-600 text-white font-semibold' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Ingredients
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-shrink-0 px-3 py-1 text-xs rounded-full ${
              activeTab === 'chat' ? 'bg-emerald-600 text-white font-semibold' : 'bg-slate-100 text-slate-700'
            }`}
          >
            AI Advisor
          </button>
        </div>
      </div>
    </header>
  );
};
