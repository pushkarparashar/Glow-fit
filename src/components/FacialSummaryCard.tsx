import React from 'react';
import { Sparkles, Shield, Flame, Activity, CheckCircle2, User, HeartHandshake } from 'lucide-react';
import { FacialAnalysisResult } from '../types';

interface FacialSummaryCardProps {
  summary: FacialAnalysisResult['facialSummary'];
  faceContouringInsight?: string;
  onPrint?: () => void;
}

export const FacialSummaryCard: React.FC<FacialSummaryCardProps> = ({ summary, faceContouringInsight, onPrint }) => {
  const {
    detectedSkinType,
    detectedFaceShape,
    skinToneUndertone,
    primaryConcernsIdentified,
    barrierHealthScore,
    glowIndex,
    overallAnalysisText,
  } = summary;

  // Score colors
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 5) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  return (
    <div className="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/40 rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-sm space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-100/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider">
              Diagnostic Overview
            </span>
            <span className="text-xs text-slate-500 font-medium">Verified AI Formulation</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
            Your Facial & Skin Barrier Profile
          </h2>
        </div>

        {onPrint && (
          <button
            onClick={onPrint}
            className="self-start sm:self-auto px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-2xs transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" /> Export / Print Plan
          </button>
        )}
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Skin Barrier Health Score */}
        <div className={`p-4 rounded-2xl border ${getScoreColor(barrierHealthScore)} flex items-center gap-3`}>
          <div className="w-12 h-12 rounded-xl bg-white shadow-2xs flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold block">Skin Barrier Health</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black">{barrierHealthScore}</span>
              <span className="text-xs font-medium text-slate-400">/10</span>
            </div>
          </div>
        </div>

        {/* Glow Index */}
        <div className={`p-4 rounded-2xl border ${getScoreColor(glowIndex)} flex items-center gap-3`}>
          <div className="w-12 h-12 rounded-xl bg-white shadow-2xs flex items-center justify-center flex-shrink-0">
            <Flame className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold block">Glow Index</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black">{glowIndex}</span>
              <span className="text-xs font-medium text-slate-400">/10</span>
            </div>
          </div>
        </div>

        {/* Skin Type Badge */}
        <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0 text-teal-700">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Skin Type</span>
            <span className="text-sm font-bold text-slate-900 capitalize">{detectedSkinType}</span>
          </div>
        </div>

        {/* Face Shape Badge */}
        <div className="p-4 rounded-2xl border border-slate-200 bg-white flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0 text-rose-600">
            <User className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block">Face Geometry</span>
            <span className="text-sm font-bold text-slate-900 capitalize">{detectedFaceShape}</span>
          </div>
        </div>
      </div>

      {/* DETAILED SUMMARY TEXT */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <HeartHandshake className="w-4 h-4 text-emerald-600" />
          <span>Dermatological & Nutritional Assessment</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {overallAnalysisText}
        </p>

        {faceContouringInsight && (
          <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs text-teal-800">
            <Sparkles className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
            <span><strong>Facial Structure Insight:</strong> {faceContouringInsight}</span>
          </div>
        )}
      </div>

      {/* CONCERNS & UNDERTONES BADGES */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-emerald-100">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Primary Concerns Identified:</span>
          <div className="flex flex-wrap gap-1.5">
            {primaryConcernsIdentified.map((concern, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-emerald-100/80 text-emerald-900 text-xs font-semibold flex items-center gap-1"
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                {concern}
              </span>
            ))}
          </div>
        </div>

        {skinToneUndertone && (
          <div className="text-xs text-slate-600 font-medium">
            <span className="text-slate-400">Undertone / Tone:</span>{' '}
            <strong className="text-slate-800">{skinToneUndertone}</strong>
          </div>
        )}
      </div>
    </div>
  );
};
