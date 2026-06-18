import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { tokens } from '../theme/tokens';

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  language: string;
  pages: number;
  currentPage: number;
  description: string;
  excerpt: string;
  category: string;
  status: string;
}

interface BookCardProps {
  book: Book;
  style?: ViewStyle;
}

export const BookCard = ({ book, style }: BookCardProps) => {
  const rotateY = useSharedValue(35); // Start with an angle for elegant entrance
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Entrance: smooth swing into a subtle angle
    rotateY.value = withTiming(-5, { duration: 1500, easing: Easing.out(Easing.exp) }, () => {
      // Then subtly oscillate for a constant elegant 3D rotate effect
      rotateY.value = withRepeat(
        withSequence(
          withTiming(5, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
          withTiming(-5, { duration: 4000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    });

    // Floating up and down
    translateY.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { perspective: 800 },
        { rotateY: `${rotateY.value}deg` },
        { translateY: translateY.value }
      ],
    };
  });

  const progressPercent = book.pages > 0 ? (book.currentPage / book.pages) * 100 : 0;

  return (
    <View style={[styles.card, style]}>
      {/* 3D Animated Cover */}
      <View style={styles.coverSection}>
        <Animated.View style={[styles.coverWrapper, animatedStyle]}>
          <Image source={book.cover} style={styles.coverImage} contentFit="cover" />
          <View style={styles.bookSpineShadow} />
        </Animated.View>
      </View>

      {/* Book Details */}
      <View style={styles.infoSection}>
        <View>
          <Text style={styles.genre}>{book.category}</Text>
          <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
          <Text style={styles.author}>{book.author}</Text>
        </View>

        <View style={styles.badgesRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{book.language}</Text>
          </View>
          <View style={[styles.badge, book.status === 'Reading' && styles.badgeActive]}>
            <Text style={[styles.badgeText, book.status === 'Reading' && styles.badgeTextActive]}>{book.status}</Text>
          </View>
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>{book.currentPage} / {book.pages} pages</Text>
            <Text style={styles.progressPercent}>{Math.round(progressPercent)}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText} numberOfLines={2}>{book.description}</Text>
        </View>

        {/* Excerpt */}
        <View style={styles.excerptContainer}>
          <Text style={styles.excerptText} numberOfLines={2}>{book.excerpt}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.borderRadius.xl,
    padding: tokens.spacing.lg,
    marginHorizontal: tokens.spacing.lg,
    marginBottom: tokens.spacing.lg,
    ...tokens.shadows.soft,
    elevation: 8,
  },
  coverSection: {
    width: 100,
    marginRight: tokens.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverWrapper: {
    width: 100,
    height: 150,
    borderRadius: tokens.borderRadius.sm,
    backgroundColor: tokens.colors.border,
    shadowColor: '#000',
    shadowOffset: { width: -10, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    borderRadius: tokens.borderRadius.sm,
  },
  bookSpineShadow: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderTopLeftRadius: tokens.borderRadius.sm,
    borderBottomLeftRadius: tokens.borderRadius.sm,
  },
  infoSection: {
    flex: 1,
    justifyContent: 'space-between',
  },
  genre: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 10,
    color: tokens.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginBottom: 4,
    lineHeight: 24,
  },
  author: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
    marginBottom: tokens.spacing.sm,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: tokens.spacing.md,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: tokens.colors.background,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  badgeText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 10,
    color: tokens.colors.textSecondary,
  },
  badgeActive: {
    backgroundColor: 'rgba(194, 101, 42, 0.1)',
    borderColor: 'transparent',
  },
  badgeTextActive: {
    color: tokens.colors.primary,
    fontFamily: 'Manrope_600SemiBold',
  },
  progressContainer: {
    marginBottom: tokens.spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 10,
    color: tokens.colors.textSecondary,
  },
  progressPercent: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 10,
    color: tokens.colors.text,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: tokens.colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: tokens.colors.primary,
    borderRadius: 2,
  },
  descriptionContainer: {
    marginBottom: tokens.spacing.xs,
  },
  descriptionText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.text,
    lineHeight: 20,
  },
  excerptContainer: {
    paddingLeft: tokens.spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: tokens.colors.primary,
  },
  excerptText: {
    fontFamily: 'EBGaramond_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
