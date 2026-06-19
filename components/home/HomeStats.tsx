import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from '../../theme/tokens';
import { useHomeStatsLogic } from '../../hooks/useHomeStatsLogic';

export const HomeStats = () => {
  const { totalBooks, totalPages, completedBooks } = useHomeStatsLogic();

  const DYNAMIC_STATS = [
    { label: 'Total Books', value: totalBooks.toString() },
    { label: 'Pages Read', value: totalPages.toString() },
    { label: 'Finished', value: completedBooks.toString() },
  ];

  return (
    <View style={styles.statsContainer}>
      {DYNAMIC_STATS.map((stat, index) => (
        <View key={index} style={styles.statCard}>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: tokens.spacing.lg,
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.lg,
    width: '100%',
  },
  statCard: {
    backgroundColor: tokens.colors.surface,
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.sm,
    borderRadius: tokens.borderRadius.lg,
    alignItems: 'center',
    ...tokens.shadows.soft,
  },
  statValue: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 10,
    color: tokens.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
