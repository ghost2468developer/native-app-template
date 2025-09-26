
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Recipe } from '../types/Recipe';
import { colors, commonStyles } from '../styles/commonStyles';
import Icon from './Icon';

interface RecipeCardProps {
  recipe: Recipe;
  onPress: () => void;
  onSave?: () => void;
  isSaved?: boolean;
}

export default function RecipeCard({ recipe, onPress, onSave, isSaved }: RecipeCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return colors.success;
      case 'Medium': return colors.warning;
      case 'Hard': return colors.error;
      default: return colors.textMuted;
    }
  };

  return (
    <TouchableOpacity style={commonStyles.recipeCard} onPress={onPress}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      
      <View style={styles.content}>
        <View style={commonStyles.spaceBetween}>
          <Text style={styles.title} numberOfLines={2}>{recipe.title}</Text>
          {onSave && (
            <TouchableOpacity onPress={onSave} style={styles.saveButton}>
              <Icon 
                name={isSaved ? "heart" : "heart-outline"} 
                size={24} 
                color={isSaved ? colors.error : colors.textMuted} 
              />
            </TouchableOpacity>
          )}
        </View>
        
        <Text style={styles.description} numberOfLines={2}>
          {recipe.description}
        </Text>
        
        <View style={styles.metadata}>
          <View style={commonStyles.row}>
            <Icon name="time-outline" size={16} color={colors.textMuted} />
            <Text style={styles.metaText}>{recipe.cookTime} min</Text>
          </View>
          
          <View style={commonStyles.row}>
            <Icon name="people-outline" size={16} color={colors.textMuted} />
            <Text style={styles.metaText}>{recipe.servings} servings</Text>
          </View>
          
          <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(recipe.difficulty) }]}>
            <Text style={styles.difficultyText}>{recipe.difficulty}</Text>
          </View>
        </View>
        
        <View style={styles.tags}>
          {recipe.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 200,
    backgroundColor: colors.border,
  },
  content: {
    padding: 16,
  },
  title: {
    ...commonStyles.subtitle,
    flex: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  description: {
    ...commonStyles.textLight,
    marginBottom: 12,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 16,
  },
  metaText: {
    ...commonStyles.textMuted,
    marginLeft: 4,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 'auto',
  },
  difficultyText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors.border,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    ...commonStyles.textMuted,
    fontSize: 12,
  },
  saveButton: {
    padding: 4,
  },
});
