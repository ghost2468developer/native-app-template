
import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { commonStyles, colors } from '../../styles/commonStyles';
import { useRecipes } from '../../hooks/useRecipes';
import IngredientList from '../../components/IngredientList';
import CookingSteps from '../../components/CookingSteps';
import Icon from '../../components/Icon';
import Button from '../../components/Button';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { recipes, saveRecipe, unsaveRecipe, isRecipeSaved } = useRecipes();
  const [showIngredients, setShowIngredients] = useState(true);

  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <SafeAreaView style={commonStyles.container}>
        <View style={[commonStyles.container, commonStyles.center]}>
          <Text style={commonStyles.text}>Recipe not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
            <Text style={[commonStyles.text, { color: colors.primary }]}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleSave = () => {
    if (isRecipeSaved(recipe.id)) {
      unsaveRecipe(recipe.id);
    } else {
      saveRecipe(recipe.id);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this recipe: ${recipe.title}\n\n${recipe.description}`,
        title: recipe.title,
      });
    } catch (error) {
      console.log('Error sharing recipe:', error);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return colors.success;
      case 'Medium': return colors.warning;
      case 'Hard': return colors.error;
      default: return colors.textMuted;
    }
  };

  return (
    <SafeAreaView style={commonStyles.wrapper}>
      <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={handleSave} style={styles.actionButton}>
              <Icon 
                name={isRecipeSaved(recipe.id) ? "heart" : "heart-outline"} 
                size={24} 
                color={isRecipeSaved(recipe.id) ? colors.error : colors.text} 
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShare} style={styles.actionButton}>
              <Icon name="share-outline" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Recipe Image */}
        <Image source={{ uri: recipe.image }} style={styles.image} />

        {/* Recipe Info */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.title}>{recipe.title}</Text>
          <Text style={[commonStyles.textLight, { marginBottom: 16 }]}>
            {recipe.description}
          </Text>

          {/* Metadata */}
          <View style={styles.metadata}>
            <View style={styles.metaItem}>
              <Icon name="time-outline" size={20} color={colors.primary} />
              <Text style={styles.metaText}>{recipe.cookTime} min</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="people-outline" size={20} color={colors.primary} />
              <Text style={styles.metaText}>{recipe.servings} servings</Text>
            </View>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(recipe.difficulty) }]}>
              <Text style={styles.difficultyText}>{recipe.difficulty}</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tags}>
            {recipe.tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={commonStyles.divider} />

        {/* Toggle Buttons */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, showIngredients && styles.activeToggle]}
            onPress={() => setShowIngredients(true)}
          >
            <Text style={[styles.toggleText, showIngredients && styles.activeToggleText]}>
              Ingredients
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, !showIngredients && styles.activeToggle]}
            onPress={() => setShowIngredients(false)}
          >
            <Text style={[styles.toggleText, !showIngredients && styles.activeToggleText]}>
              Instructions
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={commonStyles.section}>
          {showIngredients ? (
            <IngredientList ingredients={recipe.ingredients} />
          ) : (
            <CookingSteps steps={recipe.steps} />
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundAlt,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundAlt,
  },
  image: {
    width: '100%',
    height: 250,
    backgroundColor: colors.border,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    ...commonStyles.text,
    fontWeight: '500',
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginLeft: 'auto',
  },
  difficultyText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    ...commonStyles.textMuted,
    fontSize: 14,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: colors.border,
    borderRadius: 12,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeToggle: {
    backgroundColor: colors.backgroundAlt,
  },
  toggleText: {
    ...commonStyles.text,
    fontWeight: '500',
    color: colors.textMuted,
  },
  activeToggleText: {
    color: colors.text,
    fontWeight: '600',
  },
});
