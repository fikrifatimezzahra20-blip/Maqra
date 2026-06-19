import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { tokens } from '../../theme/tokens';
import { useBookDetailsLogic } from '../../hooks/useBookDetailsLogic';
import { useTimerStore } from '../../store/timerStore';

const { width } = Dimensions.get('window');

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { book } = useBookDetailsLogic(id);
  const { startTimer } = useTimerStore();

  // 3D Page Turn Animation
  const rotateY = useSharedValue(-90);
  const opacity = useSharedValue(0);

  useEffect(() => {
    rotateY.value = withSpring(0, { damping: 14, stiffness: 80, mass: 0.9 });
    opacity.value = withTiming(1, { duration: 300 });
  }, []);

  const handleClose = () => {
    rotateY.value = withTiming(-90, { duration: 250 });
    opacity.value = withTiming(0, { duration: 250 });
    setTimeout(() => {
      router.back();
    }, 250);
  };

  const handleStartReading = () => {
    if (book) {
      startTimer(book.id);
      router.back();
    }
  };

  const animatedCardStyle = useAnimatedStyle(() => {
    const skewYAngle = interpolate(
      rotateY.value,
      [-90, -45, 0],
      [0, -5, 0],
      Extrapolation.CLAMP
    );
    return {
      transformOrigin: '0% 50%',
      transform: [
        { perspective: 1500 },
        { rotateY: `${rotateY.value}deg` },
        { skewY: `${skewYAngle}deg` }
      ],
      opacity: opacity.value,
    };
  });

  const animatedShadowStyle = useAnimatedStyle(() => {
    const shadowOpacity = interpolate(
      rotateY.value,
      [-90, -45, 0],
      [0, 0.15, 0],
      Extrapolation.CLAMP
    );
    const translateX = interpolate(
      rotateY.value,
      [-90, 0],
      [-width * 0.8, width * 0.5],
      Extrapolation.CLAMP
    );
    return {
      opacity: shadowOpacity,
      transform: [{ translateX }],
    };
  });

  if (!book) return null;

  const safePages = book.pages ?? 0;
  const safeCurrentPage = book.currentPage ?? 0;
  const progressPercent = safePages > 0 ? Math.round((safeCurrentPage / safePages) * 100) : 0;

  return (
    <View style={styles.overlay}>
      <Animated.View style={[styles.cardContainer, animatedCardStyle]}>

        {/* Floating Top-Left Zellige Ornament */}
        <View style={[styles.floatingZellige, styles.topLeft]}>
          <MaterialCommunityIcons name="octagram" size={160} color={tokens.colors.majorelle} style={styles.ornamentBase} />
          <MaterialCommunityIcons name="star-four-points-outline" size={100} color={tokens.colors.gold} style={styles.ornamentOverlay} />
        </View>

        {/* Floating Top-Right Zellige Ornament */}
        <View style={[styles.floatingZellige, styles.topRight]}>
          <MaterialCommunityIcons name="decagram" size={150} color={tokens.colors.primary} style={styles.ornamentBase} />
          <MaterialCommunityIcons name="rhombus-outline" size={85} color={tokens.colors.mint} style={styles.ornamentOverlay} />
        </View>

        <View style={styles.cardContent}>
          <Animated.View style={[styles.rollingShadow, animatedShadowStyle]} pointerEvents="none" />

          <Pressable style={styles.closeBtn} onPress={handleClose}>
            <MaterialIcons name="close" size={24} color={tokens.colors.textSecondary} />
          </Pressable>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            <View style={styles.headerRow}>
              <View style={styles.coverWrapper}>
                <Image source={book.cover} style={styles.cover} contentFit="cover" />
              </View>
              <View style={styles.headerInfo}>
                <Text style={styles.category}>{book.category || 'Book'}</Text>
                <Text style={styles.title}>{book.title}</Text>
                <Text style={styles.author}>{book.author}</Text>
                <View style={styles.ratingRow}>
                  <MaterialIcons name="star" size={16} color={tokens.colors.gold} />
                  <MaterialIcons name="star" size={16} color={tokens.colors.gold} />
                  <MaterialIcons name="star" size={16} color={tokens.colors.gold} />
                  <MaterialIcons name="star" size={16} color={tokens.colors.gold} />
                  <MaterialIcons name="star-half" size={16} color={tokens.colors.gold} />
                  <Text style={styles.ratingText}>4.5</Text>
                </View>
              </View>
            </View>

            <View style={styles.badgesRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{book.language || 'Arabic'}</Text>
              </View>
              <View style={[styles.badge, book.status === 'Reading' && styles.badgeActive]}>
                <Text style={[styles.badgeText, book.status === 'Reading' && styles.badgeTextActive]}>
                  {book.status || 'To Read'}
                </Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressText}>{safeCurrentPage} / {safePages} pages read</Text>
                <Text style={styles.progressPercent}>{progressPercent}%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
              </View>
            </View>

            {/* Start Reading Button */}
            <Pressable style={styles.startReadingBtn} onPress={handleStartReading}>
              <MaterialIcons name="menu-book" size={22} color={tokens.colors.surface} />
              <Text style={styles.startReadingText}>Start Reading</Text>
            </Pressable>

            {book.description && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Description</Text>
                <Text style={styles.descriptionText}>{book.description}</Text>
              </View>
            )}

            {book.excerpt && (
              <View style={styles.section}>
                <View style={styles.excerptContainer}>
                  <Text style={styles.excerptText}>{book.excerpt}</Text>
                </View>
              </View>
            )}

          </ScrollView>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.xl,
  },
  cardContainer: {
    width: '100%',
    maxHeight: '100%',
    overflow: 'visible',
    ...tokens.shadows.soft,
    shadowRadius: 30,
    elevation: 20,
  },
  cardContent: {
    width: '100%',
    height: '100%',
    backgroundColor: tokens.colors.background,
    borderRadius: tokens.borderRadius.lg,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderLeftWidth: 8,
    borderLeftColor: tokens.colors.primary,
    overflow: 'hidden',
  },
  rollingShadow: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '150%',
    backgroundColor: 'rgba(0,0,0,0.8)',
    zIndex: 99,
  },
  floatingZellige: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 0,
    opacity: 0.18,
  },
  topLeft: {
    top: -55,
    left: -50,
    transform: [{ rotate: '22deg' }],
  },
  topRight: {
    top: -45,
    right: -45,
    transform: [{ rotate: '15deg' }],
  },
  ornamentBase: {
    position: 'absolute',
  },
  ornamentOverlay: {
    position: 'absolute',
  },
  closeBtn: {
    position: 'absolute',
    top: tokens.spacing.md,
    right: tokens.spacing.md,
    zIndex: 100,
    padding: tokens.spacing.xs,
    backgroundColor: tokens.colors.surface,
    borderRadius: 20,
    ...tokens.shadows.soft,
  },
  scrollContent: {
    padding: tokens.spacing.lg,
    paddingLeft: tokens.spacing.xl + 10,
    paddingTop: tokens.spacing.xl,
    paddingBottom: tokens.spacing.xl + 40,
  },
  headerRow: {
    flexDirection: 'row',
    marginBottom: tokens.spacing.xl,
  },
  coverWrapper: {
    width: 100,
    height: 150,
    borderRadius: tokens.borderRadius.sm,
    backgroundColor: tokens.colors.border,
    marginRight: tokens.spacing.lg,
    ...tokens.shadows.soft,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
  },
  cover: {
    width: '100%',
    height: '100%',
    borderRadius: tokens.borderRadius.sm,
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  category: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  title: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: 24,
    color: tokens.colors.text,
    lineHeight: 30,
    marginBottom: 6,
  },
  author: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
    marginBottom: tokens.spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.primary,
    marginLeft: 4,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: tokens.spacing.lg,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  badgeText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 12,
    color: tokens.colors.textSecondary,
  },
  badgeActive: {
    backgroundColor: 'rgba(194, 101, 42, 0.1)',
    borderColor: 'transparent',
  },
  badgeTextActive: {
    color: tokens.colors.primary,
  },
  progressContainer: {
    marginBottom: tokens.spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  progressPercent: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.text,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: tokens.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: tokens.colors.primary,
    borderRadius: 4,
  },
  startReadingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.primary,
    paddingVertical: 14,
    borderRadius: tokens.borderRadius.md,
    marginBottom: tokens.spacing.xl,
    gap: tokens.spacing.sm,
    ...tokens.shadows.soft,
  },
  startReadingText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.surface,
  },
  section: {
    marginBottom: tokens.spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginBottom: 8,
  },
  descriptionText: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.text,
    lineHeight: 22,
  },
  excerptContainer: {
    paddingLeft: tokens.spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: tokens.colors.primary,
    marginTop: tokens.spacing.sm,
  },
  excerptText: {
    fontFamily: 'EBGaramond_400Regular',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 24,
  },
});