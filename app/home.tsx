import React from 'react';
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
import { useGlobalTimer } from '../hooks/useGlobalTimer';
import { useTimerStore } from '../store/timerStore';
import { useSessionsStore } from '../store/sessionsStore';
import { HomeTimerCard } from '@/components/home/HomeTimerCard';

const PATTERN_URL = 'https://www.transparenttextures.com/patterns/cubes.png';

export default function HomeScreen() {
  const router = useRouter();
  const { books, isLoading, searchQuery, setSearchQuery, activeFilter, setActiveFilter } = useHomeLogic();
  const { isActive, seconds, stopTimer, activeBookId } = useTimerStore();
  
  useGlobalTimer();

  const handleBookPress = (book: Book) => {
    router.push(`/book/${book.id}`);
  };

  const handleStopTimer = () => {
    const duration = stopTimer();
    if (activeBookId) {
      useSessionsStore.getState().saveSession({
        id: Date.now().toString(),
        bookId: activeBookId,
        startTime: new Date().toISOString(),
        duration: duration,
        pagesRead: 0,
      });
    }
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

            <HomeTimerCard 
              seconds={seconds} 
              isActive={isActive} 
              onStop={handleStopTimer} 
            />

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
});
