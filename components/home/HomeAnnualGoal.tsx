import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../../theme/tokens';
import { useAnnualGoalLogic } from '../../hooks/useAnnualGoalLogic';

export const HomeAnnualGoal = () => {
  const { completedBooks, annualGoal, percentage, subtitle } = useAnnualGoalLogic();

  return (
    <View style={styles.goalCard}>
      <View style={styles.goalTextContainer}>
        <Text style={styles.goalTitle}>Annual Reading Goal</Text>
        <Text style={styles.goalSubtitle}>{subtitle}</Text> 
        <Text style={styles.goalProgressText}>{completedBooks} / {annualGoal} books</Text>
      </View>
      <View style={styles.circularProgressContainer}>
        <View style={styles.progressRingBg} />
        <View style={styles.progressRingFill} />
        <View style={styles.progressInnerCircle}>
          <Text style={styles.progressPercent}>{percentage}%</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  goalCard: {
    backgroundColor: tokens.colors.primary,
    marginHorizontal: tokens.spacing.lg,
    borderRadius: tokens.borderRadius.xl,
    padding: tokens.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.lg,
    ...tokens.shadows.soft,
    shadowColor: tokens.colors.primary, 
    shadowOpacity: 0.2,
    width: '90%',
  },
  goalTextContainer: {
    flex: 1,
  },
  goalTitle: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  goalSubtitle: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.surface,
    marginBottom: 4,
  },
  goalProgressText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  circularProgressContainer: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRingBg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
    borderWidth: 6,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressRingFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
    borderWidth: 6,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderTopColor: tokens.colors.surface,
    borderRightColor: tokens.colors.surface,
    transform: [{ rotate: '45deg' }],
  },
  progressInnerCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: tokens.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercent: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.surface,
  },
});
