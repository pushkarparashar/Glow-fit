import React from 'react';
import { Utensils, Sparkles, AlertTriangle, Droplets, Leaf, Apple, Fish, Coffee, ShieldAlert } from 'lucide-react';
import { SuperFood, FacialAnalysisResult } from '../types';

interface DietPlanViewProps {
  dietPlan: FacialAnalysisResult['dietPlan'];
}

export const DietPlanView: React.FC<DietPlanViewProps> = ({ dietPlan }) => {
  const {
    dietStrategyName,
    overview,
    superfoods,
    foodsToAvoid,
    hydrationAdvice,
    mealPlanSample,
  } = dietPlan;

  const getSuperfoodIcon = (category: SuperFood['iconCategory']) => {
    switch (category) {
      case 'berry':
      case 'citrus':
        return <Apple className="w-5 h-5 text-rose-500" />;
      case 'greens':
        return <Leaf className="w-5 h-5 text-emerald-500" />;
      case 'fish':
        return <Fish className="w-5 h-5 text-blue-500" />;
      case 'tea':
      case 'water':
        return <Coffee className="w-5 h-5 text-amber-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-teal-500" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
      {/* Header Banner */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Gut-Skin Axis Nutrition
          </span>
          <span className="text-xs text-slate-500">Formulated for Facial Luminosity</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mt-2 flex items-center gap-2">
          <Utensils className="w-6 h-6 text-emerald-600" />
          <span>{dietStrategyName}</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          {overview}
        </p>
      </div>

      {/* SUPERFOODS GRID */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <Leaf className="w-5 h-5 text-emerald-600" />
          <span>Top Face-Glowing Superfoods</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {superfoods.map((food, idx) => (
            <div
              key={idx}
              className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 space-y-2 hover:shadow-2xs transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200/60 shadow-2xs flex items-center justify-center flex-shrink-0">
                  {getSuperfoodIcon(food.iconCategory)}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">{food.name}</h4>
                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {food.nutrients.map((n, i) => (
                      <span key={i} className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">{food.benefits}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SAMPLE DAILY MEAL PLAN */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/80 pb-4">
          <h3 className="text-lg font-extrabold flex items-center gap-2 text-emerald-300">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>Targeted 1-Day Sample Meal Plan</span>
          </h3>
          <span className="text-xs text-slate-400 font-medium">Balanced for Sebum & Collagen</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 space-y-1.5">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">Breakfast</span>
            <p className="text-xs text-slate-200 font-medium leading-relaxed">{mealPlanSample.breakfast}</p>
          </div>

          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 space-y-1.5">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">Lunch</span>
            <p className="text-xs text-slate-200 font-medium leading-relaxed">{mealPlanSample.lunch}</p>
          </div>

          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 space-y-1.5">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">Dinner</span>
            <p className="text-xs text-slate-200 font-medium leading-relaxed">{mealPlanSample.dinner}</p>
          </div>
        </div>

        {/* Snacks & Elixir */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-700/80">
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-300 block">Skin-Booster Snacks:</span>
            <div className="flex flex-wrap gap-2">
              {mealPlanSample.snacks.map((snack, idx) => (
                <span key={idx} className="bg-slate-800 text-slate-200 px-3 py-1 rounded-lg text-xs font-medium border border-slate-700">
                  • {snack}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-500/30 space-y-1.5">
            <span className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Signature Skin Glow Elixir Recipe
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">{mealPlanSample.skinElixirRecipe}</p>
          </div>
        </div>
      </div>

      {/* FOODS TO LIMIT & HYDRATION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Foods to Avoid */}
        <div className="bg-rose-50/60 border border-rose-200 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-rose-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            <span>Foods to Limit / Avoid (Trigger Flare-ups)</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {foodsToAvoid.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-600 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hydration Guidance */}
        <div className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-blue-900 flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-600" />
            <span>Hydration & Herbal Infusions</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {hydrationAdvice}
          </p>
        </div>
      </div>
    </div>
  );
};
