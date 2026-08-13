import React, { useState } from 'react';
import { Search, Sparkles, RefreshCw, ShieldCheck, AlertCircle, Info, BookOpen } from 'lucide-react';

export const IngredientAnalyzer: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [resultText, setResultText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const POPULAR_SEARCHES = [
    'Niacinamide + Salicylic Acid',
    'Retinol and Vitamin C timing',
    'Spearmint Tea for hormonal breakouts',
    'Dairy and Whey Protein acne triggers',
    'Hyaluronic Acid on damp skin',
    'Centella Asiatica (Cica) for redness',
    'Matcha Green Tea EGCG benefits',
  ];

  const handleSearch = async (searchTerm?: string) => {
    const term = searchTerm || query;
    if (!term.trim()) return;

    setIsLoading(true);
    setError(null);
    setResultText(null);

    try {
      const response = await fetch('/api/ingredient-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemQuery: term }),
      });

      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to inspect ingredient.');
      }

      setResultText(data.text);
    } catch (err: any) {
      console.error('Ingredient check error:', err);
      setError(err?.message || 'Error conducting ingredient check.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider">
            Ingredient & Food Safety Engine
          </span>
          <span className="text-xs text-slate-500">Clinical Compatibility</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mt-2 flex items-center gap-2">
          <Search className="w-6 h-6 text-teal-600" />
          <span>Skincare & Diet Ingredient Checker</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Type any active ingredient, cosmetic component, or food item to inspect skin benefits, safety precautions, and active combinations.
        </p>
      </div>

      {/* Search Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Salicylic Acid + Niacinamide OR Dairy triggers"
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="px-8 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-bold text-xs rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 flex-shrink-0"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Analyze Ingredient</span>
            </>
          )}
        </button>
      </form>

      {/* Popular Suggestions Pills */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-500 block">Popular Clinical Enquiries:</span>
        <div className="flex flex-wrap gap-2">
          {POPULAR_SEARCHES.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuery(item);
                handleSearch(item);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 text-xs font-medium border border-slate-200/80 transition-colors flex items-center gap-1"
            >
              <BookOpen className="w-3 h-3 text-teal-600" />
              <span>{item}</span>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Analysis Result Box */}
      {resultText && (
        <div className="bg-gradient-to-br from-teal-50/50 via-white to-emerald-50/40 rounded-2xl border border-teal-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-teal-100 pb-3">
            <ShieldCheck className="w-5 h-5 text-teal-600" />
            <h3 className="font-extrabold text-slate-900 text-base">Ingredient & Food Compatibility Report</h3>
          </div>
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2 whitespace-pre-line font-normal">
            {resultText}
          </div>
        </div>
      )}
    </div>
  );
};
