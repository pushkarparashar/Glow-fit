import React, { useState, useEffect } from 'react';
import { Activity, Sparkles, Play, Pause, RotateCcw, Check, Compass, Shield, ArrowRight } from 'lucide-react';
import { FaceMassageTechnique, FacialAnalysisResult } from '../types';

interface FacialContourViewProps {
  contourData?: FacialAnalysisResult['faceContouringAndMassage'];
}

const DEFAULT_TECHNIQUES: FaceMassageTechnique[] = [
  {
    name: 'Jawline Definition & Lymphatic Sweep',
    targetArea: 'Jawline & Neck',
    benefits: 'Sculpts jawline, drains fluid retention, prevents double chin puffiness',
    recommendedTool: 'Gua Sha',
    steps: [
      'Apply 3-4 drops of non-comedogenic facial oil (e.g. Squalane or Rosehip) evenly on neck and jaw.',
      'Place the notched curve of the Gua Sha tool flat against your jawline at the center of your chin.',
      'Glide firmly upwards along the jawbone toward the earlobe.',
      'Wiggle gently at the earlobe to stimulate lymphatic drainage, then sweep down the side of the neck. Repeat 5x per side.',
    ],
  },
  {
    name: 'Cheekbone Lifting & Smile Line Softening',
    targetArea: 'Mid-Face & Cheekbones',
    benefits: 'Lifts sagging cheeks, enhances natural cheekbone high-points, relaxes facial muscle tension',
    recommendedTool: 'Gua Sha',
    steps: [
      'Place the long flat side of the Gua Sha tool next to your nose.',
      'Sweep outward and upward across your cheekbone towards your temple with light to medium pressure.',
      'Hold at the hairline for 2 seconds with a micro-massage pulse.',
      'Repeat 5-8 times on both sides of the face.',
    ],
  },
  {
    name: 'Under-Eye Depuffing & Micro-Circulation',
    targetArea: 'Under-Eye & Orbital Bone',
    benefits: 'Reduces morning eye bag puffiness, lightens dark circles from fluid stagnation',
    recommendedTool: 'Ice Roller',
    steps: [
      'Ensure tool is cold (chilled in fridge for 10 mins).',
      'Start from the inner corner under the eye and gently roll outward toward the temple.',
      'Use ultra-light featherweight pressure (never pull thin under-eye skin).',
      'Sweep 5 times under each eye.',
    ],
  },
  {
    name: 'Forehead Smoothing & Tension Relief',
    targetArea: 'Forehead & Brow Line',
    benefits: 'Relieves stress tension around eyebrows, smooths horizontal expression lines',
    recommendedTool: 'Fingertips',
    steps: [
      'Place index and middle finger pads right above your brow bone.',
      'Gently sweep upward toward your hairline in vertical strokes.',
      'Work from the center of the forehead outward to the temples.',
      'Perform small circular motions at the temples to soothe headache tension.',
    ],
  },
];

export const FacialContourView: React.FC<FacialContourViewProps> = ({ contourData }) => {
  const techniques = contourData?.techniques && contourData.techniques.length > 0 ? contourData.techniques : DEFAULT_TECHNIQUES;
  const insight = contourData?.faceShapeInsight || 'Targeted facial massage enhances blood flow, promotes collagen synthesis, and sweeps away extracellular fluid retention for immediate cheekbone and jawline clarity.';

  // Massage Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(180); // 3 minutes
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(180);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
              Facial Ergonomics & Sculpting
            </span>
            <span className="text-xs text-slate-500">Lymphatic Drainage Guide</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2 flex items-center gap-2">
            <Activity className="w-6 h-6 text-rose-600" />
            <span>Facial Massage & Gua Sha Contouring</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed max-w-2xl">
            {insight}
          </p>
        </div>

        {/* 3-Minute Routine Follow-along Timer */}
        <div className="bg-gradient-to-tr from-slate-900 to-rose-950 text-white p-4 sm:p-5 rounded-2xl border border-slate-800 flex items-center gap-4 shadow-md flex-shrink-0">
          <div className="text-center">
            <span className="text-[10px] text-rose-300 font-bold uppercase tracking-widest block">Massage Timer</span>
            <span className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white">{formatTime(timerSeconds)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTimer}
              className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-colors shadow-2xs"
              title={isTimerRunning ? 'Pause' : 'Start'}
            >
              {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <button
              onClick={resetTimer}
              className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* TECHNIQUES LIST */}
      <div className="space-y-6">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <Compass className="w-5 h-5 text-rose-600" />
          <span>Step-by-Step Massage Techniques</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techniques.map((tech, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-5 space-y-4 transition-all relative ${
                activeStepIndex === idx
                  ? 'bg-rose-50/50 border-rose-300 ring-2 ring-rose-500/20 shadow-xs'
                  : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md">
                    Target: {tech.targetArea}
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-base mt-1">{tech.name}</h4>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 flex-shrink-0">
                  🛠️ {tech.recommendedTool}
                </span>
              </div>

              <p className="text-xs text-slate-600 font-medium">
                💡 <strong>Benefits:</strong> {tech.benefits}
              </p>

              {/* Step Sequence */}
              <div className="space-y-2 pt-2 border-t border-slate-200/60">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Stroke Steps:</span>
                <ol className="space-y-2">
                  {tech.steps.map((stepStr, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center text-[10px] flex-shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <span className="leading-relaxed">{stepStr}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Select Active Practice Button */}
              <button
                onClick={() => setActiveStepIndex(idx)}
                className={`w-full py-2 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                  activeStepIndex === idx
                    ? 'bg-rose-600 text-white'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {activeStepIndex === idx ? (
                  <>
                    <Check className="w-4 h-4" /> Practicing Now
                  </>
                ) : (
                  <>
                    <span>Practice This Technique</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Safety & Oil Prep Advice */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2 text-xs text-emerald-900">
        <h4 className="font-extrabold text-sm flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-600" /> Facial Massage Safety Guidelines
        </h4>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li>Always apply facial oil or moisturizer before gliding tools to prevent friction micro-tears.</li>
          <li>Hold Gua Sha stone at a shallow 15-degree angle (almost flat against the skin).</li>
          <li>Never use Gua Sha directly over active cystic acne or open skin wounds.</li>
        </ul>
      </div>
    </div>
  );
};
