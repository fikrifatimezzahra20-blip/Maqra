import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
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
  language?: string;
  pages?: number;
  currentPage?: number;
  description?: string;
  excerpt?: string;
  category?: string;
  status?: string;
}

interface BookCardProps {
  book: Book;
  onPress: (book: Book) => void;
  style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const BookCard = ({ book, onPress, style }: BookCardProps) => {
  const rotateY = useSharedValue(25); // Elegant entrance angle
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Smooth swing entrance
    rotateY.value = withTiming(-5, { duration: 1500, easing: Easing.out(Easing.exp) }, () => {
      // Constant elegant 3D rotate effect
      rotateY.value = withRepeat(
        withSequence(
          withTiming(5, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
          withTiming(-5, { duration: 4000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    });

    // Floating movement
    translateY.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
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

  return (
    <AnimatedPressable 
      style={[styles.container, style]} 
      onPress={() => onPress(book)}
    >
      <Animated.View style={[styles.coverWrapper, animatedStyle]}>
        <Image source={book.cover} style={styles.coverImage} contentFit="cover" />
        <View style={styles.bookSpineShadow} />
      </Animated.View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: tokens.spacing.md,
    marginVertical: tokens.spacing.md,
    // Provide a fixed width to keep grid spacing even
    width: 120, 
  },
  coverWrapper: {
    width: 120,
    height: 180,
    borderRadius: tokens.borderRadius.sm,
    backgroundColor: tokens.colors.border,
    shadowColor: '#000',
    shadowOffset: { width: -8, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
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
    width: 6,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderTopLeftRadius: tokens.borderRadius.sm,
    borderBottomLeftRadius: tokens.borderRadius.sm,
  },
});
