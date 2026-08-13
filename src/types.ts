export type SkinType = 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';
export type FaceShape = 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'unknown';
export type SkinConcern = 
  | 'acne' 
  | 'hyperpigmentation' 
  | 'wrinkles' 
  | 'redness' 
  | 'dark_circles' 
  | 'dullness' 
  | 'large_pores' 
  | 'dehydration' 
  | 'puffiness';

export type DietPreference = 'balanced' | 'vegetarian' | 'vegan' | 'keto' | 'mediterranean' | 'dairy_free' | 'gluten_free';

export interface QuestionnaireData {
  skinType?: SkinType | string;
  primaryConcerns: SkinConcern[] | string[];
  faceShape?: FaceShape | string;
  ageGroup?: string;
  dietPreference?: DietPreference | string;
  waterIntakeLiters?: number;
  sleepHours?: number;
  climate?: string;
  additionalNotes?: string;
}

export interface FacialAnalysisInput {
  imageBase64?: string;
  mimeType?: string;
  questionnaire: QuestionnaireData;
}

export interface RoutineStep {
  stepNumber: number;
  title: string;
  category: 'cleanser' | 'toner' | 'serum' | 'moisturizer' | 'sunscreen' | 'exfoliant' | 'mask' | 'treatment';
  recommendedIngredients: string[];
  instructions: string;
  proTip: string;
  timeOfDay: 'morning' | 'evening' | 'weekly';
}

export interface SuperFood {
  name: string;
  benefits: string;
  nutrients: string[];
  iconCategory: 'berry' | 'greens' | 'fish' | 'nuts' | 'citrus' | 'avocado' | 'water' | 'tea' | 'general';
}

export interface MealPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string[];
  skinElixirRecipe: string;
}

export interface FaceMassageTechnique {
  name: string;
  targetArea: string;
  benefits: string;
  steps: string[];
  recommendedTool: 'Gua Sha' | 'Jade Roller' | 'Fingertips' | 'Ice Roller';
}

export interface FacialAnalysisResult {
  facialSummary: {
    detectedSkinType: string;
    detectedFaceShape: string;
    skinToneUndertone: string;
    primaryConcernsIdentified: string[];
    barrierHealthScore: number; // 1-10
    glowIndex: number; // 1-10
    overallAnalysisText: string;
  };
  skincareRoutine: {
    morning: RoutineStep[];
    evening: RoutineStep[];
    weekly: RoutineStep[];
    keyDoAndDonts: {
      dos: string[];
      donts: string[];
    };
  };
  dietPlan: {
    dietStrategyName: string;
    overview: string;
    superfoods: SuperFood[];
    foodsToAvoid: string[];
    hydrationAdvice: string;
    mealPlanSample: MealPlan;
  };
  faceContouringAndMassage: {
    faceShapeInsight: string;
    techniques: FaceMassageTechnique[];
  };
}

export interface SavedAnalysisLog {
  id: string;
  timestamp: string;
  imageUrl?: string;
  result: FacialAnalysisResult;
  questionnaire: QuestionnaireData;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface DailyLogItem {
  id: string;
  date: string; // YYYY-MM-DD
  morningRoutineCompleted: boolean;
  eveningRoutineCompleted: boolean;
  waterGlasses: number; // e.g. 8
  skinDietFollowed: boolean;
  notes?: string;
}
