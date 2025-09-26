
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../styles/commonStyles';
import { useRecipes } from '../hooks/useRecipes';
import RecipeCard from '../components/RecipeCard';
import BottomTabBar from '../components/BottomTabBar';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('home');
  const { recipes, loading, saveRecipe, unsaveRecipe, isRecipeSaved, getSavedRecipes } = useRecipes();
  const router = useRouter();

  const handleRecipePress = (recipeId: string) => {
    console.log('Opening recipe:', recipeId);
    router.push(`/recipe/${recipeId}`);
  };

  const handleSaveRecipe = (recipeId: string) => {
    if (isRecipeSaved(recipeId)) {
      unsaveRecipe(recipeId);
    } else {
      saveRecipe(recipeId);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={[commonStyles.container, commonStyles.center]}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[commonStyles.text, { marginTop: 16 }]}>Loading recipes...</Text>
        </View>
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
            <View style={commonStyles.section}>
              <Text style={commonStyles.title}>Discover Recipes</Text>
              <Text style={commonStyles.textLight}>Find your next favorite meal</Text>
            </View>
            
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onPress={() => handleRecipePress(recipe.id)}
                onSave={() => handleSaveRecipe(recipe.id)}
                isSaved={isRecipeSaved(recipe.id)}
              />
            ))}
            
            <View style={{ height: 100 }} />
          </ScrollView>
        );

      case 'saved':
        const savedRecipes = getSavedRecipes();
        return (
          <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
            <View style={commonStyles.section}>
              <Text style={commonStyles.title}>Saved Recipes</Text>
              <Text style={commonStyles.textLight}>
                {savedRecipes.length} recipe{savedRecipes.length !== 1 ? 's' : ''} saved
              </Text>
            </View>
            
            {savedRecipes.length === 0 ? (
              <View style={[commonStyles.center, { paddingVertical: 60 }]}>
                <Text style={commonStyles.textLight}>No saved recipes yet</Text>
                <Text style={[commonStyles.textMuted, { marginTop: 8 }]}>
                  Save recipes by tapping the heart icon
                </Text>
              </View>
            ) : (
              savedRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onPress={() => handleRecipePress(recipe.id)}
                  onSave={() => handleSaveRecipe(recipe.id)}
                  isSaved={true}
                />
              ))
            )}
            
            <View style={{ height: 100 }} />
          </ScrollView>
        );

      case 'profile':
        return (
          <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
            <View style={commonStyles.section}>
              <Text style={commonStyles.title}>Profile</Text>
              <Text style={commonStyles.textLight}>Manage your recipe preferences</Text>
            </View>
            
            <View style={[commonStyles.card, { marginHorizontal: 20 }]}>
              <Text style={commonStyles.subtitle}>Recipe Stats</Text>
              <View style={styles.statRow}>
                <Text style={commonStyles.text}>Total Recipes</Text>
                <Text style={[commonStyles.text, { fontWeight: '600' }]}>{recipes.length}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={commonStyles.text}>Saved Recipes</Text>
                <Text style={[commonStyles.text, { fontWeight: '600' }]}>{getSavedRecipes().length}</Text>
              </View>
            </View>
            
            <View style={[commonStyles.card, { marginHorizontal: 20 }]}>
              <Text style={commonStyles.subtitle}>About</Text>
              <Text style={commonStyles.textLight}>
                Discover, save, and share your favorite recipes. Cook delicious meals with step-by-step instructions and ingredient lists.
              </Text>
            </View>
            
            <View style={{ height: 100 }} />
          </ScrollView>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={commonStyles.wrapper}>
      <View style={commonStyles.container}>
        {renderContent()}
        <BottomTabBar activeTab={activeTab} onTabPress={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
});
