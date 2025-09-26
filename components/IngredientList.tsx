
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ingredient } from '../types/Recipe';
import { colors, commonStyles } from '../styles/commonStyles';

interface IngredientListProps {
  ingredients: Ingredient[];
}

export default function IngredientList({ ingredients }: IngredientListProps) {
  return (
    <View style={styles.container}>
      <Text style={commonStyles.subtitle}>Ingredients</Text>
      {ingredients.map((ingredient) => (
        <View key={ingredient.id} style={styles.ingredientItem}>
          <View style={styles.bullet} />
          <Text style={styles.ingredientText}>
            <Text style={styles.amount}>{ingredient.amount} {ingredient.unit}</Text>
            {ingredient.unit && ' '}
            <Text style={styles.name}>{ingredient.name}</Text>
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingLeft: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 9,
    marginRight: 12,
  },
  ingredientText: {
    ...commonStyles.text,
    flex: 1,
  },
  amount: {
    fontWeight: '600',
    color: colors.primary,
  },
  name: {
    color: colors.text,
  },
});
