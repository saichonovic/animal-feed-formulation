// Bird Types
export type BirdType = 'layers' | 'meat' | 'dual';
export type IngredientCategory = 'energy' | 'protein' | 'mineral' | 'additive';

// Growth Stage
export interface GrowthStage {
  id: string;
  birdType: BirdType;
  name: string;
  nameSwahili: string;
  slug: string;
  ageStartWeeks: number;
  ageEndWeeks: number | null;
  proteinMin: number;
  proteinMax: number;
  energyMin: number;
  energyMax: number;
  calciumMin: number;
  calciumMax: number;
  phosphorusMin: number;
  fiberMax: number;
  feedIntakeGramsPerDay: number;
}

// Ingredient
export interface Ingredient {
  id: string;
  name: string;
  nameSwahili: string;
  category: IngredientCategory;
  dcpPercent: number;
  meKcalKg: number;
  calciumPercent: number;
  phosphorusPercent: number;
  fiberPercent: number;
  fatPercent: number;
  maxInclusionPercent: number | null;
  minInclusionPercent: number | null;
  notForStages: string[];
  warnings: string[];
  defaultPriceKes: number | null;
}

// Formulation Request
export interface SelectedIngredient {
  ingredientId: string;
  pricePerKg: number;
}

export interface FormulationRequest {
  birdType: BirdType;
  growthStageSlug: string;
  targetBatchKg: number;
  selectedIngredients: SelectedIngredient[];
}

// Formulation Result
export interface FormulationIngredient {
  id: string;
  name: string;
  nameSwahili: string;
  quantityKg: number;      // ACTUAL KG - not percentage!
  percentage: number;       // For reference only
  costKes: number;
  warnings: string[];
}

export interface NutrientResult {
  achieved: number;
  target: { min: number; max: number };
  met: boolean;
}

export interface FormulationResult {
  success: boolean;
  batchSizeKg: number;
  birdType: BirdType;
  stageName: string;
  nutrients: {
    protein: NutrientResult;
    energy: NutrientResult;
    calcium: NutrientResult;
  };
  overallScore: number;
  ingredients: FormulationIngredient[];
  totalCostKes: number;
  costPerKg: number;
  estimatedSavingsKes: number;
  warnings: string[];
  mixingInstructions: string[];
  createdAt: string;
}

// Saved Formulation
export interface SavedFormulation extends FormulationResult {
  id: string;
  name: string;
  savedAt: string;
}
