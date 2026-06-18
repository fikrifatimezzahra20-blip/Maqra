import React from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, ScrollView, Image as RNImage } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { tokens } from '../theme/tokens';
import { BookCard, Book } from '../components/BookCard';

const PATTERN_URL = 'https://www.transparenttextures.com/patterns/cubes.png';

const MOCK_BOOKS: Book[] = [
  { 
    id: '1', 
    title: 'The Muqaddimah', 
    author: 'Ibn Khaldun', 
    category: 'Philosophy / History',
    language: 'Arabic', 
    pages: 320,
    currentPage: 120,
    cover: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&q=80', 
    description: 'A foundational text of sociology, historiography, and economics by the Arab scholar Ibn Khaldun.',
    excerpt: '"He who finds a new path is a pathfinder, even if the trail has to be found again by others."',
    status: 'Reading'
  },
  { 
    id: '2', 
    title: 'One Thousand and One Nights', 
    author: 'Traditional', 
    category: 'Folklore',
    language: 'English', 
    pages: 850,
    currentPage: 850,
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80', 
    description: 'A collection of Middle Eastern folk tales compiled in Arabic during the Islamic Golden Age.',
    excerpt: '"A tale of a thousand nights, spun to save a life and enchant a king."',
    status: 'Finished'
  },
  { 
    id: '3', 
    title: 'Season of Migration to the North', 
    author: 'Tayeb Salih', 
    category: 'Fiction',
    language: 'English', 
    pages: 169,
    currentPage: 0,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80', 
    description: 'A classic post-colonial novel exploring the impact of British colonialism and European modernity on rural Sudanese society.',
    excerpt: '"There are many things in this world, my son, that you cannot understand."',
    status: 'To Read'
  },
  { 
    id: '4', 
    title: 'Awal n Tmazight', 
    author: 'Traditional', 
    category: 'Poetry',
    language: 'Amazigh', 
    pages: 200,
    currentPage: 45,
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80', 
    description: 'An anthology of traditional Amazigh poetry and spoken word traversing the history of the Atlas mountains.',
    excerpt: '"Words carried by the wind across the Atlas mountains."',
    status: 'Reading'
  },
];

const FILTERS = ['All', 'Reading', 'Finished', 'Arabic', 'Amazigh', 'English'];
const STATS = [
  { label: 'Total Books', value: '142' },
  { label: 'Pages Read', value: '12,450' },
  { label: 'Finished', value: '4' },
];

export default function HomeScreen() {
  const renderHeader = () => (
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

  const renderSearchBar = () => (
    <View style={styles.searchContainer}>
      <MaterialIcons name="search" size={20} color={tokens.colors.textSecondary} style={styles.searchIcon} />
      <TextInput 
        style={styles.searchInput} 
        placeholder="Search books, authors, or genres..." 
        placeholderTextColor={tokens.colors.textSecondary}
      />
      <Pressable style={styles.filterIconBtn}>
        <MaterialIcons name="tune" size={20} color={tokens.colors.primary} />
      </Pressable>
    </View>
  );

  const renderAnnualGoal = () => (
    <View style={styles.goalCard}>
      <View style={styles.goalTextContainer}>
        <Text style={styles.goalTitle}>Annual Reading Goal</Text>
        <Text style={styles.goalSubtitle}>You're on track!</Text>
        <Text style={styles.goalProgressText}>12 / 20 books</Text>
      </View>
      <View style={styles.circularProgressContainer}>
        {/* CSS-based visual representation of a progress ring */}
        <View style={styles.progressRingBg} />
        <View style={styles.progressRingFill} />
        <View style={styles.progressInnerCircle}>
          <Text style={styles.progressPercent}>60%</Text>
        </View>
      </View>
    </View>
  );

  const renderStats = () => (
    <View style={styles.statsContainer}>
      {STATS.map((stat, index) => (
        <View key={index} style={styles.statCard}>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );

  const renderFilters = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer} contentContainerStyle={styles.filtersContent}>
      {FILTERS.map((filter, index) => (
        <Pressable key={index} style={[styles.filterPill, index === 0 && styles.filterPillActive]}>
          <Text style={[styles.filterPillText, index === 0 && styles.filterPillTextActive]}>{filter}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );

  const renderBookItem = ({ item }: { item: Book }) => (
    <BookCard book={item} />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      
      {/* Background Pattern Layer */}
      <View style={styles.backgroundLayer}>
        <RNImage
          source={{ uri: PATTERN_URL }}
          style={styles.patternOverlay}
          resizeMode="repeat"
        />
      </View>

      <FlatList
        data={MOCK_BOOKS}
        keyExtractor={(item) => item.id}
        renderItem={renderBookItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {renderHeader()}
            {renderSearchBar()}
            {renderAnnualGoal()}
            {renderStats()}
            <Text style={styles.sectionTitle}>Library</Text>
            {renderFilters()}
          </>
        }
      />

      {/* Floating Action Button */}
      <Pressable style={styles.fab}>
        <MaterialIcons name="add" size={28} color={tokens.colors.background} />
      </Pressable>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },
  patternOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.03, // Very subtle zellige pattern
  },
  listContent: {
    paddingBottom: 100, // Space for FAB
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.lg,
    paddingTop: tokens.spacing.md,
    paddingBottom: tokens.spacing.sm,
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
    shadowColor: tokens.colors.primary, // Premium glow
    shadowOpacity: 0.2,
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
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: tokens.spacing.lg,
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.lg,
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
  sectionTitle: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginHorizontal: tokens.spacing.lg,
    marginBottom: tokens.spacing.md,
  },
  filtersContainer: {
    marginBottom: tokens.spacing.md,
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
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: tokens.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...tokens.shadows.soft,
    shadowColor: tokens.colors.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
});
