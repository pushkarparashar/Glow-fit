import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Droplet, Flame, Sun, Moon, Utensils, Save, Sparkles, Award } from 'lucide-react';
import { DailyLogItem } from '../types';

export const DailyTracker: React.FC = () => {
  const getTodayString = () => new Date().toISOString().split('T')[0];

  const [todayLog, setTodayLog] = useState<DailyLogItem>(() => {
    const today = getTodayString();
    const saved = localStorage.getItem(`glowfit_log_${today}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      id: today,
      date: today,
      morningRoutineCompleted: false,
      eveningRoutineCompleted: false,
      waterGlasses: 0,
      skinDietFollowed: false,
      notes: '',
    };
  });

  const [streakCount, setStreakCount] = useState<number>(() => {
    const saved = localStorage.getItem('glowfit_streak');
    return saved ? parseInt(saved, 10) : 3;
  });

  const [isSavedNotice, setIsSavedNotice] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(`glowfit_log_${todayLog.date}`, JSON.stringify(todayLog));
  }, [todayLog]);

  const addWaterGlass = () => {
    if (todayLog.waterGlasses < 12) {
      setTodayLog((prev) => ({ ...prev, waterGlasses: prev.waterGlasses + 1 }));
    }
  };

  const removeWaterGlass = () => {
    if (todayLog.waterGlasses > 0) {
      setTodayLog((prev) => ({ ...prev, waterGlasses: prev.waterGlasses - 1 }));
    }
  };

  const toggleMorning = () => {
    setTodayLog((prev) => ({ ...prev, morningRoutineCompleted: !prev.morningRoutineCompleted }));
  };

  const toggleEvening = () => {
    setTodayLog((prev) => ({ ...prev, eveningRoutineCompleted: !prev.eveningRoutineCompleted }));
  };

  const toggleDiet = () => {
    setTodayLog((prev) => ({ ...prev, skinDietFollowed: !prev.skinDietFollowed }));
  };

  const saveDailyLog = () => {
    localStorage.setItem(`glowfit_log_${todayLog.date}`, JSON.stringify(todayLog));
    // Calculate completion score
    let score = 0;
    if (todayLog.morningRoutineCompleted) score++;
    if (todayLog.eveningRoutineCompleted) score++;
    if (todayLog.waterGlasses >= 6) score++;
    if (todayLog.skinDietFollowed) score++;

    if (score >= 3) {
      const newStreak = streakCount + 1;
      setStreakCount(newStreak);
      localStorage.setItem('glowfit_streak', newStreak.toString());
    }

    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8 max-w-4xl mx-auto">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Habit Tracker & Glow Log
            </span>
            <span className="text-xs text-slate-500">{todayLog.date}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-emerald-600" />
            <span>Daily Routine Compliance</span>
          </h2>
        </div>

        {/* Streak Counter Badge */}
        <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-2xl shadow-sm self-start sm:self-auto">
          <Flame className="w-5 h-5 text-amber-200 animate-bounce" />
          <div>
            <span className="text-[10px] text-amber-100 font-bold uppercase block leading-none">Active Streak</span>
            <span className="text-base font-black">{streakCount} Days Glow Streak!</span>
          </div>
        </div>
      </div>

      {/* CHECKLIST CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Morning Skincare */}
        <div
          onClick={toggleMorning}
          className={`p-5 rounded-2xl border cursor-pointer transition-all ${
            todayLog.morningRoutineCompleted
              ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-500/20'
              : 'bg-slate-50 border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Morning Routine</h3>
                <span className="text-xs text-slate-500">Cleanser, Serum, Sunscreen</span>
              </div>
            </div>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                todayLog.morningRoutineCompleted
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {todayLog.morningRoutineCompleted && <CheckCircle2 className="w-4 h-4" />}
            </div>
          </div>
        </div>

        {/* Evening Skincare */}
        <div
          onClick={toggleEvening}
          className={`p-5 rounded-2xl border cursor-pointer transition-all ${
            todayLog.eveningRoutineCompleted
              ? 'bg-indigo-50/80 border-indigo-300 ring-2 ring-indigo-500/20'
              : 'bg-slate-50 border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Evening Routine</h3>
                <span className="text-xs text-slate-500">Double Cleanse & Barrier Repair</span>
              </div>
            </div>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                todayLog.eveningRoutineCompleted
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {todayLog.eveningRoutineCompleted && <CheckCircle2 className="w-4 h-4" />}
            </div>
          </div>
        </div>

        {/* Skin-Glow Diet Adherence */}
        <div
          onClick={toggleDiet}
          className={`p-5 rounded-2xl border cursor-pointer transition-all ${
            todayLog.skinDietFollowed
              ? 'bg-emerald-50/80 border-emerald-300 ring-2 ring-emerald-500/20'
              : 'bg-slate-50 border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Skin Diet Goal Followed</h3>
                <span className="text-xs text-slate-500">Superfoods & Low Inflammatory Foods</span>
              </div>
            </div>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                todayLog.skinDietFollowed
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {todayLog.skinDietFollowed && <CheckCircle2 className="w-4 h-4" />}
            </div>
          </div>
        </div>

        {/* Water Glasses Counter */}
        <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Droplet className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Water Intake Tracker</h3>
                <span className="text-xs text-slate-500">Target: 8 Glasses / Day</span>
              </div>
            </div>
            <span className="text-sm font-black text-blue-900 bg-blue-100 px-2.5 py-1 rounded-lg">
              {todayLog.waterGlasses} / 8 Glasses
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex gap-1 overflow-x-auto">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-6 h-8 rounded-md flex items-center justify-center border transition-all ${
                    idx < todayLog.waterGlasses
                      ? 'bg-blue-500 border-blue-600 text-white'
                      : 'bg-white border-slate-200 text-slate-300'
                  }`}
                >
                  <Droplet className="w-3.5 h-3.5 fill-current" />
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={removeWaterGlass}
                className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center"
              >
                -
              </button>
              <button
                onClick={addWaterGlass}
                className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-500 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DAILY PROGRESS NOTES */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-800 block">Daily Skin Observation / Reflection Notes</label>
        <textarea
          value={todayLog.notes || ''}
          onChange={(e) => setTodayLog({ ...todayLog, notes: e.target.value })}
          placeholder="e.g. Skin felt less oily today after green tea and niacinamide. No new breakouts on chin."
          rows={3}
          className="w-full p-3 rounded-2xl border border-slate-200 text-xs bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* SAVE LOG ACTION */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-5">
        {isSavedNotice ? (
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
            <Award className="w-4 h-4" /> Daily Log Saved! Streak updated.
          </span>
        ) : (
          <span className="text-xs text-slate-400">Updates stored locally in your browser.</span>
        )}

        <button
          onClick={saveDailyLog}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" />
          <span>Save Today's Progress</span>
        </button>
      </div>
    </div>
  );
};
