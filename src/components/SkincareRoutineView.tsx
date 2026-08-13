import React, { useState } from 'react';
import { Sun, Moon, Calendar, CheckCircle, XCircle, Sparkles, Lightbulb, ShieldCheck, Tag } from 'lucide-react';
import { RoutineStep, FacialAnalysisResult } from '../types';

interface SkincareRoutineViewProps {
  routine: FacialAnalysisResult['skincareRoutine'];
}

export const SkincareRoutineView: React.FC<SkincareRoutineViewProps> = ({ routine }) => {
  const [activeTab, setActiveTab] = useState<'morning' | 'evening' | 'weekly'>('morning');

  const { morning, evening, weekly, keyDoAndDonts } = routine;

  const currentSteps: RoutineStep[] = activeTab === 'morning' ? morning : activeTab === 'evening' ? evening : weekly;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
      {/* Title & Routine Navigation Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider">
              Clinical Regimen
            </span>
            <span className="text-xs text-slate-500">Step-by-Step Formulated Care</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
            Your Targeted Skincare Routine
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl text-xs font-bold self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('morning')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
              activeTab === 'morning'
                ? 'bg-white text-amber-600 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Morning (AM)</span>
          </button>

          <button
            onClick={() => setActiveTab('evening')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
              activeTab === 'evening'
                ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Moon className="w-4 h-4 text-indigo-500" />
            <span>Evening (PM)</span>
          </button>

          <button
            onClick={() => setActiveTab('weekly')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all ${
              activeTab === 'weekly'
                ? 'bg-white text-emerald-600 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4 text-emerald-500" />
            <span>Weekly Special</span>
          </button>
        </div>
      </div>

      {/* Routine Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {currentSteps.map((step) => (
          <div
            key={step.stepNumber}
            className="bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-3.5 transition-all shadow-2xs relative overflow-hidden"
          >
            {/* Step Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-sm shadow-2xs flex-shrink-0">
                  {step.stepNumber}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{step.title}</h3>
                  <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider bg-emerald-100 px-2 py-0.5 rounded-md inline-block mt-0.5">
                    {step.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Recommended Ingredients */}
            {step.recommendedIngredients.length > 0 && (
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Key Active Ingredients
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {step.recommendedIngredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3 text-emerald-600" />
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions */}
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              {step.instructions}
            </p>

            {/* Pro Tip */}
            {step.proTip && (
              <div className="bg-amber-50/80 border border-amber-200/60 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
                <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block text-amber-950">Derm Pro Tip:</strong>
                  <span>{step.proTip}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* KEY DO'S AND DON'TS */}
      <div className="pt-6 border-t border-slate-100">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Skin Barrier Do's & Don'ts for Your Face</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* DO's */}
          <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span>Recommended Practices (DO)</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {keyDoAndDonts.dos.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* DON'TS */}
          <div className="bg-rose-50/60 border border-rose-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-rose-900 font-extrabold text-sm">
              <XCircle className="w-5 h-5 text-rose-600" />
              <span>Things to Avoid (DON'T)</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {keyDoAndDonts.donts.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
