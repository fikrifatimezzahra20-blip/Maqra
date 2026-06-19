import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { tokens } from '../../theme/tokens';

export const HomeHeader = () => (
  <View style={styles.header}>
    <View>
      <Text style={styles.greeting}>Welcome back,</Text>
      <Text style={styles.title}>Your Library</Text>
    </View>
    <View style={styles.avatarPlaceholder}>
      <MaterialIcons name="person" size={24} color={tokens.colors.background} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.lg,
    paddingTop: tokens.spacing.md,
    paddingBottom: tokens.spacing.sm,
    width: '100%',
  },
  greeting: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.xl,
    color: tokens.colors.text,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: tokens.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...tokens.shadows.soft,
  },
});
