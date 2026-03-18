export interface NutritionData {
  name: string;
  calories: number;
  carbs: number;
  protein: number;
  fiber: number;
  sugar: number;
  fat: number;
  density: number; // g/cm3
}

export interface AnalysisResult {
  id: string;
  name: string;
  confidence: number;
  texture: 'Smooth' | 'Rough' | 'Wrinkled';
  moisture: 'High' | 'Medium' | 'Low';
  estimatedVolume: number; // cm3
  estimatedWeight: number; // g
  nutrients: {
    calories: number;
    carbs: number;
    protein: number;
    fiber: number;
  };
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}
