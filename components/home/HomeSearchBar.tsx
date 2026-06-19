import React from 'react';
import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { tokens } from '../../theme/tokens';

export const HomeSearchBar = ({ value, onChangeText }: { value: string, onChangeText: (text: string) => void }) => (
  <View style={styles.searchContainer}>
    <MaterialIcons name="search" size={20} color={tokens.colors.textSecondary} style={styles.searchIcon} />
    <TextInput 
      style={styles.searchInput} 
      placeholder="Search books, authors..." 
      placeholderTextColor={tokens.colors.textSecondary}
      value={value}
      onChangeText={onChangeText} 
    />
    <Pressable style={styles.filterIconBtn}>
      <MaterialIcons name="tune" size={20} color={tokens.colors.primary} />
    </Pressable>
  </View>
);
const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.colors.surface,
    marginHorizontal: tokens.spacing.lg,
    marginVertical: tokens.spacing.md,
    borderRadius: tokens.borderRadius.lg,
    paddingHorizontal: tokens.spacing.md,
    height: 56,
    ...tokens.shadows.soft,
    width: '90%',
  },
  searchIcon: {
    marginRight: tokens.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.text,
    height: '100%',
  },
  filterIconBtn: {
    padding: tokens.spacing.xs,
  },
});
