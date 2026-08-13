/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FaceScanner } from './components/FaceScanner';
import { FacialSummaryCard } from './components/FacialSummaryCard';
import { SkincareRoutineView } from './components/SkincareRoutineView';
import { DietPlanView } from './components/DietPlanView';
import { FacialContourView } from './components/FacialContourView';
import { DailyTracker } from './components/DailyTracker';
import { IngredientAnalyzer } from './components/IngredientAnalyzer';
import { AIChatAdvisor } from './components/AIChatAdvisor';
import { HistoryDrawer } from './components/HistoryDrawer';
import { FacialAnalysisResult, FacialAnalysisInput, SavedAnalysisLog } from './types';
import { Sparkles, Compass, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'analyze' | 'plan' | 'tracker' | 'contour' | 'ingredients' | 'chat'>('analyze');
  const [analysisResult, setAnalysisResult] = useState<FacialAnalysisResult | null>(null);
  const [analysisInput, setAnalysisInput] = useState<FacialAnalysisInput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Saved Logs History
  const [savedLogs, setSavedLogs] = useState<SavedAnalysisLog[]>(() => {
    const saved = localStorage.getItem('glowfit_saved_logs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved logs', e);
      }
    }
    return [];
  });

  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('glowfit_saved_logs', JSON.stringify(savedLogs));
  }, [savedLogs]);

  const handleAnalyzeFace = async (input: FacialAnalysisInput) => {
    setIsLoading(true);
    setError(null);
    setAnalysisInput(input);

    try {
      const response = await fetch('/api/analyze-face', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to complete facial and diet analysis.');
      }

      const result: FacialAnalysisResult = data.result;
      setAnalysisResult(result);

      // Save into logs
      const newLog: SavedAnalysisLog = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
        imageUrl: input.imageBase64,
        result,
        questionnaire: input.questionnaire,
      };

      setSavedLogs((prev) => [newLog, ...prev.slice(0, 9)]);
      setActiveTab('plan');
    } catch (err: any) {
      console.error('Error analyzing face:', err);
      setError(err?.message || 'An unexpected error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectLog = (log: SavedAnalysisLog) => {
    setAnalysisResult(log.result);
    setActiveTab('plan');
  };

  const handleDeleteLog = (id: string) => {
    setSavedLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 font-sans selection:bg-emerald-100 selection:text-emerald-900 flex flex-col">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasAnalysis={!!analysisResult}
        historyCount={savedLogs.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'analyze' && (
          <FaceScanner
            onAnalyze={handleAnalyzeFace}
            isLoading={isLoading}
            error={error}
          />
        )}

        {activeTab === 'plan' && (
          <div className="space-y-8">
            {analysisResult ? (
              <>
                <FacialSummaryCard
                  summary={analysisResult.facialSummary}
                  faceContouringInsight={analysisResult.faceContouringAndMassage.faceShapeInsight}
                  onPrint={handlePrint}
                />
                <SkincareRoutineView routine={analysisResult.skincareRoutine} />
                <DietPlanView dietPlan={analysisResult.dietPlan} />
              </>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-4 max-w-xl mx-auto">
                <Compass className="w-12 h-12 text-emerald-500 mx-auto animate-spin" />
                <h3 className="text-xl font-bold text-slate-900">No Active Routine Formulation</h3>
                <p className="text-xs text-slate-500">
                  Please perform a facial photo scan or complete the questionnaire in the Face Scanner tab to create your personalized plan.
                </p>
                <button
                  onClick={() => setActiveTab('analyze')}
                  className="px-6 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs hover:bg-emerald-700"
                >
                  Go to Face Scanner
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'tracker' && <DailyTracker />}

        {activeTab === 'contour' && (
          <FacialContourView
            contourData={analysisResult?.faceContouringAndMassage}
          />
        )}

        {activeTab === 'ingredients' && <IngredientAnalyzer />}

        {activeTab === 'chat' && <AIChatAdvisor context={analysisResult} />}
      </main>

      {/* Saved Profiles Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        savedLogs={savedLogs}
        onSelectLog={handleSelectLog}
        onDeleteLog={handleDeleteLog}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-6 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <div className="flex items-center justify-center gap-1.5 text-slate-700 font-semibold">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>GlowFit AI • Holistic Facial Dermatology & Gut-Skin Dietology</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Recommendations are AI-assisted for educational wellness guidance. Always patch test new products and consult a certified dermatologist for medical skin conditions.
          </p>
        </div>
      </footer>
    </div>
  );
}
