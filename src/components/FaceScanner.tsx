import React, { useState, useRef, useCallback } from 'react';
import { Camera, Upload, X, RefreshCw, Sparkles, Check, Info, Droplet, Moon, Sun, AlertCircle } from 'lucide-react';
import { QuestionnaireData, SkinType, FaceShape, SkinConcern, DietPreference } from '../types';

interface FaceScannerProps {
  onAnalyze: (data: { imageBase64?: string; mimeType?: string; questionnaire: QuestionnaireData }) => void;
  isLoading: boolean;
  error?: string | null;
}

const SKIN_TYPES: { id: SkinType; label: string; desc: string }[] = [
  { id: 'oily', label: 'Oily', desc: 'Shiny finish, enlarged pores, acne prone' },
  { id: 'dry', label: 'Dry', desc: 'Tight feel, flaky patches, dull tone' },
  { id: 'combination', label: 'Combination', desc: 'Oily T-zone (forehead/nose), normal/dry cheeks' },
  { id: 'normal', label: 'Normal', desc: 'Balanced hydration, smooth texture' },
  { id: 'sensitive', label: 'Sensitive', desc: 'Prone to redness, burning, or reactive flare-ups' },
];

const SKIN_CONCERNS: { id: SkinConcern; label: string; icon: string }[] = [
  { id: 'acne', label: 'Acne & Breakouts', icon: '🔴' },
  { id: 'hyperpigmentation', label: 'Dark Spots & Pigmentation', icon: '🟤' },
  { id: 'wrinkles', label: 'Fine Lines & Wrinkles', icon: '👵' },
  { id: 'redness', label: 'Redness & Rosacea', icon: '🌸' },
  { id: 'dark_circles', label: 'Under-Eye Dark Circles', icon: '👁️' },
  { id: 'dullness', label: 'Dullness & Uneven Tone', icon: '✨' },
  { id: 'large_pores', label: 'Large / Clogged Pores', icon: '🔍' },
  { id: 'dehydration', label: 'Dehydration / Tightness', icon: '💧' },
  { id: 'puffiness', label: 'Morning Facial Puffiness', icon: '☁️' },
];

const FACE_SHAPES: { id: FaceShape; label: string; desc: string }[] = [
  { id: 'unknown', label: 'Auto-Detect', desc: 'Let AI detect face shape from photo' },
  { id: 'oval', label: 'Oval', desc: 'Balanced proportions, slightly wider cheekbones' },
  { id: 'round', label: 'Round', desc: 'Equal width & length, soft rounded jawline' },
  { id: 'square', label: 'Square', desc: 'Strong angular jawline & broad forehead' },
  { id: 'heart', label: 'Heart', desc: 'Wider forehead tapering down to a pointed chin' },
  { id: 'diamond', label: 'Diamond', desc: 'High prominent cheekbones, narrow chin & forehead' },
];

const DIET_PREFERENCES: { id: DietPreference; label: string }[] = [
  { id: 'balanced', label: 'Balanced Whole Food' },
  { id: 'mediterranean', label: 'Mediterranean (Glow Diet)' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Plant-Based / Vegan' },
  { id: 'dairy_free', label: 'Dairy Free (Anti-Acne)' },
  { id: 'gluten_free', label: 'Gluten Free' },
  { id: 'keto', label: 'Low Carb / Keto' },
];

export const FaceScanner: React.FC<FaceScannerProps> = ({ onAnalyze, isLoading, error }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string>('image/jpeg');
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Questionnaire State
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType | ''>('');
  const [selectedConcerns, setSelectedConcerns] = useState<SkinConcern[]>([]);
  const [selectedFaceShape, setSelectedFaceShape] = useState<FaceShape>('unknown');
  const [selectedDiet, setSelectedDiet] = useState<DietPreference>('balanced');
  const [ageGroup, setAgeGroup] = useState<string>('20-30');
  const [waterIntake, setWaterIntake] = useState<number>(2.5);
  const [sleepHours, setSleepHours] = useState<number>(7.5);
  const [climate, setClimate] = useState<string>('Humid / Urban');
  const [additionalNotes, setAdditionalNotes] = useState<string>('');

  // Start Camera Stream
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('Unable to access camera. Please allow camera permissions or upload a photo instead.');
    }
  };

  // Stop Camera Stream
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  }, []);

  // Capture Photo from Camera
  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setImagePreview(dataUrl);
      setImageMimeType('image/jpeg');
      stopCamera();
    }
  };

  // Handle File Drag & Drop or Click Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file (JPEG, PNG, WEBP).');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImagePreview(result);
        setImageMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearPhoto = () => {
    setImagePreview(null);
    stopCamera();
  };

  const toggleConcern = (concern: SkinConcern) => {
    if (selectedConcerns.includes(concern)) {
      setSelectedConcerns(selectedConcerns.filter((c) => c !== concern));
    } else {
      setSelectedConcerns([...selectedConcerns, concern]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze({
      imageBase64: imagePreview || undefined,
      mimeType: imageMimeType,
      questionnaire: {
        skinType: selectedSkinType,
        primaryConcerns: selectedConcerns,
        faceShape: selectedFaceShape,
        ageGroup,
        dietPreference: selectedDiet,
        waterIntakeLiters: waterIntake,
        sleepHours,
        climate,
        additionalNotes,
      },
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Intro Banner */}
      <div className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Multimodal AI Dermatologist & Clinical Dietitian</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Discover Your Ideal Diet & Skincare for Your Unique Face
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
          Scan your facial skin or complete your profile below. Our AI evaluates skin barrier health, facial structure, and nutrition goals to construct your personalized daily routine.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Analysis Notice</p>
            <p className="text-rose-700">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* SECTION 1: FACIAL PHOTO SCANNER */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Camera className="w-5 h-5 text-emerald-600" />
                <span>1. Facial Photo Assessment</span>
                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                  Recommended for Best Precision
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Take a selfie or upload a well-lit photo of your un-makeup face for AI texture & face shape diagnosis.
              </p>
            </div>
            {imagePreview && (
              <button
                type="button"
                onClick={clearPhoto}
                className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 font-medium transition-colors"
              >
                <X className="w-4 h-4" /> Clear Photo
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Left: Photo / Camera Canvas */}
            <div className="relative min-h-[280px] sm:min-h-[320px] rounded-2xl bg-slate-900 overflow-hidden flex flex-col items-center justify-center border-2 border-dashed border-slate-300">
              {imagePreview ? (
                <div className="relative w-full h-full min-h-[280px] flex items-center justify-center bg-black">
                  <img src={imagePreview} alt="Facial preview" className="max-h-[320px] w-auto object-contain" />
                  <button
                    type="button"
                    onClick={clearPhoto}
                    className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-xs text-emerald-300 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Photo Attached
                  </div>
                </div>
              ) : isCameraActive ? (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-[280px] object-cover" />
                  {/* Facial Guide Overlay */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-48 h-64 rounded-full border-2 border-dashed border-emerald-400/80 bg-emerald-500/10 flex items-center justify-center">
                      <span className="text-[10px] text-emerald-200 uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded-full">
                        Align Face Here
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-3 flex items-center gap-3 z-10">
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-semibold text-xs shadow-lg flex items-center gap-1.5"
                    >
                      <Camera className="w-4 h-4" /> Snap Photo
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-800/80 flex items-center justify-center text-emerald-400 mx-auto">
                    <Camera className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Capture or Upload Face Image</p>
                    <p className="text-xs text-slate-400 mt-1">
                      No photo? No problem! You can proceed with the questionnaire below.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={startCamera}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <Camera className="w-4 h-4" /> Open Camera
                    </button>
                    <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors">
                      <Upload className="w-4 h-4 text-emerald-400" /> Upload File
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Facial Scan Guidance Tips */}
            <div className="bg-emerald-50/60 rounded-xl p-5 border border-emerald-100 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-emerald-600" /> What AI Analyzes In Your Facial Photo:
              </h3>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Skin Texture & Sebum:</strong> Identifies T-zone shine, dry tightness, or clogged pores.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Skin Tone & Undertone:</strong> Detects hyperpigmentation, erythema (redness), or under-eye dark circles.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Face Shape Geometry:</strong> Determines whether your face structure is oval, round, square, heart, or diamond for targeted facial Gua Sha contouring.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Gut-Skin Axis Indicators:</strong> Cross-references visible skin inflammation with dietary triggers.</span>
                </li>
              </ul>
              {cameraError && <p className="text-xs text-rose-600 font-medium pt-1">{cameraError}</p>}
            </div>
          </div>
        </div>

        {/* SECTION 2: SKIN & DIET QUESTIONNAIRE */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-8">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>2. Skin Profile & Lifestyle Questionnaire</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Refine your analysis by selecting your skin characteristics, concerns, and dietary habits.
            </p>
          </div>

          {/* Skin Type Selection */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>Primary Skin Type</span>
              <span className="text-xs text-slate-400 font-normal">Select one</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SKIN_TYPES.map((type) => (
                <button
                  type="button"
                  key={type.id}
                  onClick={() => setSelectedSkinType(type.id)}
                  className={`p-3.5 rounded-xl text-left border transition-all ${
                    selectedSkinType === type.id
                      ? 'border-emerald-600 bg-emerald-50/80 text-emerald-900 ring-2 ring-emerald-500/20 font-semibold'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{type.label}</span>
                    {selectedSkinType === type.id && <Check className="w-4 h-4 text-emerald-600" />}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{type.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Skin Concerns Multi-Select */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>Main Skin Concerns</span>
              <span className="text-xs text-slate-400 font-normal">Select all that apply</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2.5">
              {SKIN_CONCERNS.map((concern) => {
                const isSelected = selectedConcerns.includes(concern.id);
                return (
                  <button
                    type="button"
                    key={concern.id}
                    onClick={() => toggleConcern(concern.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span>{concern.icon}</span>
                    <span className="truncate">{concern.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Face Shape Selection */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>Face Shape (For Contour & Massage Routine)</span>
              <span className="text-xs text-emerald-700 font-semibold">Custom Gua Sha Guidance</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {FACE_SHAPES.map((shape) => (
                <button
                  type="button"
                  key={shape.id}
                  onClick={() => setSelectedFaceShape(shape.id)}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    selectedFaceShape === shape.id
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold ring-2 ring-emerald-500/20'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs block">{shape.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Diet Preferences & Age Group */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-900">Dietary Style Preference</label>
              <select
                value={selectedDiet}
                onChange={(e) => setSelectedDiet(e.target.value as DietPreference)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {DIET_PREFERENCES.map((diet) => (
                  <option key={diet.id} value={diet.id}>
                    {diet.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-900">Age Bracket</label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Under 20">Under 20 (Teen skin balance)</option>
                <option value="20-30">20 - 30 (Prevention & glow)</option>
                <option value="30-40">30 - 40 (Collagen & elasticity)</option>
                <option value="40-50">40 - 50 (Barrier renewal & hydration)</option>
                <option value="50+">50+ (Firming & deep moisture)</option>
              </select>
            </div>
          </div>

          {/* Lifestyle Sliders: Water Intake & Sleep */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-1.5">
                  <Droplet className="w-4 h-4 text-blue-500" /> Daily Water Intake
                </span>
                <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">{waterIntake} Liters</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="5.0"
                step="0.5"
                value={waterIntake}
                onChange={(e) => setWaterIntake(parseFloat(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">Crucial for skin plumpness and flushing metabolic toxins.</p>
            </div>

            <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-1.5">
                  <Moon className="w-4 h-4 text-indigo-500" /> Average Sleep Duration
                </span>
                <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">{sleepHours} Hours</span>
              </div>
              <input
                type="range"
                min="4.0"
                max="10.0"
                step="0.5"
                value={sleepHours}
                onChange={(e) => setSleepHours(parseFloat(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">Nightly cellular repair & cortisol stress regulation.</p>
            </div>
          </div>

          {/* Climate & Additional Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-800">Your Primary Climate</label>
              <select
                value={climate}
                onChange={(e) => setClimate(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-slate-800 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Humid / Tropical">Humid / Tropical</option>
                <option value="Dry / Arid">Dry / Arid (Requires heavy barrier creams)</option>
                <option value="Cold / Winter Heavy">Cold / Winter Heavy</option>
                <option value="Temperate / Seasonal Change">Temperate / Seasonal</option>
                <option value="Urban Pollution Heavy">Urban High-Pollution Environment</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-800">Specific Goals or Allergies (Optional)</label>
              <input
                type="text"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="e.g. Sensitive to Fragrance, Vegan, Want jawline sculpting"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-slate-800 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="text-center pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full sm:w-auto px-10 py-4 rounded-2xl text-white font-extrabold text-base shadow-xl transition-all flex items-center justify-center gap-3 mx-auto ${
              isLoading
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-600 shadow-emerald-200 hover:shadow-emerald-300 transform hover:-translate-y-0.5'
            }`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-white" />
                <span>AI Analyzing Facial Profile & Formulating Diet...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                <span>Generate My Diet & Skincare Routine</span>
              </>
            )}
          </button>
          <p className="text-xs text-slate-400 mt-2">
            Powered by Gemini 3.6 Flash • Multimodal Skin & Diet Analysis
          </p>
        </div>
      </form>
    </div>
  );
};
