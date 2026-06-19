import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { tokens } from '../../theme/tokens';

const FILTERS = ['All', 'Reading', 'Finished', 'Arabic', 'Amazigh', 'English'];

export const HomeFilters = () => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer} contentContainerStyle={styles.filtersContent}>
    {FILTERS.map((filter, index) => (
      <Pressable key={index} style={[styles.filterPill, index === 0 && styles.filterPillActive]}>
        <Text style={[styles.filterPillText, index === 0 && styles.filterPillTextActive]}>{filter}</Text>
      </Pressable>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  filtersContainer: {
    marginBottom: tokens.spacing.md,
    width: '100%',
  },
  filtersContent: {
    paddingHorizontal: tokens.spacing.lg,
    gap: tokens.spacing.sm,
  },
  filterPill: {
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  filterPillActive: {
    backgroundColor: tokens.colors.text,
    borderColor: tokens.colors.text,
  },
  filterPillText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  filterPillTextActive: {
    color: tokens.colors.surface,
    fontFamily: 'Manrope_600SemiBold',
  },
});
