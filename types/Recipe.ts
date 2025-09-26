
export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: Ingredient[];
  steps: CookingStep[];
  tags: string[];
  isSaved?: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
}

export interface CookingStep {
  id: string;
  stepNumber: number;
  instruction: string;
  duration?: number;
}

export interface SavedRecipe {
  recipeId: string;
  savedAt: Date;
}
