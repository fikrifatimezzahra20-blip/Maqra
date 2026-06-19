import { View, Text, StyleSheet, FlatList, Image as RNImage, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { tokens } from '../theme/tokens';
import { BookCard, Book } from '../components/BookCard';
import { ArcFab } from '../components/ArcFab';
import { HomeHeader } from '../components/home/HomeHeader';
import { HomeSearchBar } from '../components/home/HomeSearchBar';
import { HomeAnnualGoal } from '../components/home/HomeAnnualGoal';
import { HomeStats } from '../components/home/HomeStats';
import { HomeFilters } from '../components/home/HomeFilters';
import { useRouter } from 'expo-router';
import { useHomeLogic } from '../hooks/useHomeLogic';
 
const PATTERN_URL = 'https://www.transparenttextures.com/patterns/cubes.png';

export default function HomeScreen() {
  const router = useRouter();

  const { books, isLoading, searchQuery, setSearchQuery, activeFilter, setActiveFilter } = useHomeLogic();

  const handleBookPress = (book: Book) => {
    router.push(`/book/${book.id}`);
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={tokens.colors.primary} />
      </View>
    );
 }

  const renderBookItem = ({ item }: { item: Book }) => (
    <View style={styles.bookGridItem}>
      <BookCard book={item} onPress={handleBookPress} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      
      <View style={styles.backgroundLayer}>
        <RNImage
          source={{ uri: PATTERN_URL }}
          style={styles.patternOverlay}
          resizeMode="repeat"
        />
      </View>

      <FlatList
        data={books} 
        keyExtractor={(item) => item.id}
        renderItem={renderBookItem}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <HomeHeader />
            <HomeSearchBar 
              value={searchQuery} 
              onChangeText={setSearchQuery} 
            />
            <HomeAnnualGoal />
            <HomeStats />
            
            <Text style={styles.sectionTitle}>Bookshelf</Text>
            <HomeFilters 
              activeFilter={activeFilter} 
              onSelectFilter={setActiveFilter} 
            />
          </>
        }
      />
      <ArcFab />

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
    opacity: 0.03, 
  },
  listContent: {
    paddingBottom: 100, 
  },
  bookGridItem: {
    flex: 1, 
    alignItems: 'center',
    marginBottom: tokens.spacing.xl,
    marginTop: tokens.spacing.sm,
  },
  sectionTitle: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    paddingHorizontal: tokens.spacing.lg,
    marginBottom: tokens.spacing.md,
    alignSelf: 'flex-start',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: tokens.colors.background,
    borderTopLeftRadius: tokens.borderRadius.xl,
    borderTopRightRadius: tokens.borderRadius.xl,
    height: '85%',
    padding: tokens.spacing.lg,
    ...tokens.shadows.soft,
    shadowRadius: 24,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: tokens.spacing.xs,
    backgroundColor: tokens.colors.surface,
    borderRadius: 20,
    ...tokens.shadows.soft,
    marginBottom: tokens.spacing.md,
  },
  modalScrollContent: {
    paddingBottom: tokens.spacing.xl,
  },
  modalCoverContainer: {
    alignItems: 'center',
    marginBottom: tokens.spacing.xl,
  },
  modalCover: {
    width: 160,
    height: 240,
    borderRadius: tokens.borderRadius.sm,
    backgroundColor: tokens.colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
  },
  modalInfo: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.borderRadius.lg,
    padding: tokens.spacing.lg,
    ...tokens.shadows.soft,
  },
  modalCategory: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  modalTitle: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: 28,
    color: tokens.colors.text,
    marginBottom: 8,
    lineHeight: 34,
  },
  modalAuthor: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textSecondary,
    marginBottom: tokens.spacing.lg,
  },
  modalBadgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: tokens.spacing.lg,
  },
  modalBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: tokens.colors.background,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  modalBadgeText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 12,
    color: tokens.colors.textSecondary,
  },
  modalBadgeActive: {
    backgroundColor: 'rgba(194, 101, 42, 0.1)',
    borderColor: 'transparent',
  },
  modalBadgeTextActive: {
    color: tokens.colors.primary,
  },
  modalProgressContainer: {
    marginBottom: tokens.spacing.xl,
  },
  modalProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  modalProgressText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  modalProgressPercent: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.text,
  },
  modalProgressBarBg: {
    height: 6,
    backgroundColor: tokens.colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  modalProgressBarFill: {
    height: '100%',
    backgroundColor: tokens.colors.primary,
    borderRadius: 3,
  },
  modalSection: {
    marginBottom: tokens.spacing.lg,
  },
  modalSectionTitle: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginBottom: 8,
  },
  modalDescriptionText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.text,
    lineHeight: 24,
  },
  modalExcerptContainer: {
    paddingLeft: tokens.spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: tokens.colors.primary,
    marginTop: tokens.spacing.sm,
  },
  modalExcerptText: {
    fontFamily: 'EBGaramond_400Regular',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 24,
  },
});
