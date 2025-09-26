
import { useState, useEffect } from 'react';
import { Recipe, SavedRecipe } from '../types/Recipe';
import { sampleRecipes } from '../data/recipes';

export const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading recipes
    setTimeout(() => {
      setRecipes(sampleRecipes);
      setLoading(false);
    }, 500);
  }, []);

  const saveRecipe = (recipeId: string) => {
    console.log('Saving recipe:', recipeId);
    const newSavedRecipe: SavedRecipe = {
      recipeId,
      savedAt: new Date(),
    };
    setSavedRecipes(prev => [...prev, newSavedRecipe]);
    
    // Update the recipe's saved status
    setRecipes(prev => prev.map(recipe => 
      recipe.id === recipeId ? { ...recipe, isSaved: true } : recipe
    ));
  };

  const unsaveRecipe = (recipeId: string) => {
    console.log('Unsaving recipe:', recipeId);
    setSavedRecipes(prev => prev.filter(saved => saved.recipeId !== recipeId));
    
    // Update the recipe's saved status
    setRecipes(prev => prev.map(recipe => 
      recipe.id === recipeId ? { ...recipe, isSaved: false } : recipe
    ));
  };

  const isRecipeSaved = (recipeId: string) => {
    return savedRecipes.some(saved => saved.recipeId === recipeId);
  };

  const getSavedRecipes = () => {
    return recipes.filter(recipe => isRecipeSaved(recipe.id));
  };

  return {
    recipes,
    savedRecipes,
    loading,
    saveRecipe,
    unsaveRecipe,
    isRecipeSaved,
    getSavedRecipes,
  };
};
