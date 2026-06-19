import { MaterialIcons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { tokens } from '../theme/tokens';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const RADIUS = 90;

export const ArcFab = () => {
  const isOpen = useSharedValue(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleMenu = () => {
    isOpen.value = !isOpen.value;
  };

  const mainFabStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotate: withSpring(isOpen.value ? '45deg' : '0deg', { damping: 12, stiffness: 250 }) }
      ],
      // Darken slightly or change color when open to show active state
      backgroundColor: withTiming(isOpen.value ? tokens.colors.text : tokens.colors.primary, { duration: 150 })
    };
  });

  const createArcStyle = (index: number) => {
    return useAnimatedStyle(() => {
      let dx = 0;
      let dy = 0;

      if (index === 0) {
        // Top
        dy = -RADIUS;
      } else if (index === 1) {
        // Top-Left (45 degrees)
        const angle = Math.PI / 4;
        dx = -Math.sin(angle) * RADIUS;
        dy = -Math.cos(angle) * RADIUS;
      } else if (index === 2) {
        // Left
        dx = -RADIUS;
      }

      // Faster and snappier spring config
      const springConfig = { damping: 12, stiffness: 300, mass: 0.8 };

      // Stagger by 60ms when opening. Close quickly without delay.
      const delay = isOpen.value ? index * 60 : 0;

      return {
        transform: [
          { translateX: withDelay(delay, withSpring(isOpen.value ? dx : 0, springConfig)) },
          { translateY: withDelay(delay, withSpring(isOpen.value ? dy : 0, springConfig)) },
          { scale: withDelay(delay, withSpring(isOpen.value ? 1 : 0.4, springConfig)) }
        ],
        opacity: withDelay(delay, withTiming(isOpen.value ? 1 : 0, { duration: 100 })),
      };
    });
  };

  const item1Style = createArcStyle(0);
  const item2Style = createArcStyle(1);
  const item3Style = createArcStyle(2);

  return (
    <View style={styles.container}>
      {/* Item 1: Top - Add Book */}
      <AnimatedPressable 
        style={[styles.subFab, item1Style]}
        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        onPress={() => {
          toggleMenu();
          router.push('/add-book');
        }}
      >
        <MaterialIcons name="library-add" size={20} color={tokens.colors.background} />
      </AnimatedPressable>

      {/* Item 2: Top-Left - Settings/Profile */}
      <AnimatedPressable
        style={[styles.subFab, item2Style]}
        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        onPress={() => {
          toggleMenu();
          if (pathname === '/profile') {
            router.back();
          } else {
            router.push('/profile');
          }
        }}
      >
        <MaterialIcons name="person" size={22} color={tokens.colors.background} />
      </AnimatedPressable>

      {/* Item 3: Left - Stats */}
      <AnimatedPressable
        onPress={() => {
          toggleMenu();
          router.replace('/home');
        }}
        style={[styles.subFab, item3Style]}
        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
      >
        <MaterialIcons name="bar-chart" size={24} color={tokens.colors.background} />
      </AnimatedPressable>

      {/* Main FAB */}
      <AnimatedPressable 
        style={[styles.mainFab, mainFabStyle]} 
        onPress={toggleMenu}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      >
        <MaterialIcons name="add" size={28} color={tokens.colors.background} />
      </AnimatedPressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999, // Absolute highest priority over all screen elements
    elevation: 9999,
  },
  mainFab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    ...tokens.shadows.soft,
    shadowColor: tokens.colors.primary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
    zIndex: 2,
  },
  subFab: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: tokens.colors.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    ...tokens.shadows.soft,
    zIndex: 1,
  }
});
