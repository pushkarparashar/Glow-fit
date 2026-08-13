import React from 'react';
import { History, X, Trash2, Calendar, Sparkles, ChevronRight } from 'lucide-react';
import { SavedAnalysisLog } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedLogs: SavedAnalysisLog[];
  onSelectLog: (log: SavedAnalysisLog) => void;
  onDeleteLog: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  savedLogs,
  onSelectLog,
  onDeleteLog,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 space-y-6 overflow-y-auto animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-slate-900 text-lg">Saved Facial Diagnostics</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Logs List */}
        {savedLogs.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-2">
            <Sparkles className="w-10 h-10 text-emerald-300" />
            <p className="text-sm font-semibold text-slate-700">No Saved Plans Yet</p>
            <p className="text-xs">Run a facial scan or questionnaire to save your personalized diet & skincare routines here.</p>
          </div>
        ) : (
          <div className="flex-1 space-y-4">
            {savedLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-300 bg-slate-50/60 hover:bg-emerald-50/40 transition-all space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{log.timestamp}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteLog(log.id);
                    }}
                    className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                    title="Delete log"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  {log.imageUrl ? (
                    <img
                      src={log.imageUrl}
                      alt="Scan thumbnail"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                      Scan
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-extrabold text-slate-900 block truncate">
                      {log.result.dietPlan.dietStrategyName}
                    </span>
                    <p className="text-[11px] text-slate-500 capitalize">
                      Skin: {log.result.facialSummary.detectedSkinType} • Shape: {log.result.facialSummary.detectedFaceShape}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onSelectLog(log);
                    onClose();
                  }}
                  className="w-full py-2 bg-white hover:bg-emerald-600 hover:text-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1 shadow-2xs"
                >
                  <span>View Diagnostic & Routine</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
