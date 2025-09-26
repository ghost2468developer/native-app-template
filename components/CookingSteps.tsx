
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CookingStep } from '../types/Recipe';
import { colors, commonStyles } from '../styles/commonStyles';
import Icon from './Icon';

interface CookingStepsProps {
  steps: CookingStep[];
}

export default function CookingSteps({ steps }: CookingStepsProps) {
  return (
    <View style={styles.container}>
      <Text style={commonStyles.subtitle}>Instructions</Text>
      {steps.map((step) => (
        <View key={step.id} style={styles.stepItem}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>{step.stepNumber}</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepText}>{step.instruction}</Text>
            {step.duration && (
              <View style={styles.duration}>
                <Icon name="time-outline" size={14} color={colors.textMuted} />
                <Text style={styles.durationText}>{step.duration} min</Text>
              </View>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingLeft: 8,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    marginTop: 2,
  },
  stepNumberText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  stepContent: {
    flex: 1,
  },
  stepText: {
    ...commonStyles.text,
    marginBottom: 8,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    ...commonStyles.textMuted,
    marginLeft: 4,
    fontSize: 12,
  },
});
