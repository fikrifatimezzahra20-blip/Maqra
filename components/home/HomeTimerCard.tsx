import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';
import { tokens } from '../../theme/tokens';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const TIMER_SIZE = 140;
const STROKE_WIDTH = 8;
const RADIUS = (TIMER_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface Props {
  seconds: number;
  isActive: boolean;
  onStop: () => void;
}

export const HomeTimerCard = ({ seconds, isActive, onStop }: Props) => {
  if (!isActive) return null; 

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60).toString().padStart(2, '0');
    const secs = (s % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // Smooth animation for the ticking seconds
  const progressInCycle = useDerivedValue(() => {
    const fraction = (seconds % 60) / 60;
    return withTiming(fraction, { duration: 300 });
  });

  const animatedProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: CIRCUMFERENCE * (1 - progressInCycle.value),
    };
  });

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.title}>Active Reading Session</Text>
        <Text style={styles.subtitle}>Focus on your book</Text>
      </View>
      
      <View style={styles.timerContainer}>
        <Svg width={TIMER_SIZE} height={TIMER_SIZE} style={styles.svg}>
          <Circle 
            cx={TIMER_SIZE / 2} 
            cy={TIMER_SIZE / 2} 
            r={RADIUS} 
            stroke={tokens.colors.border} 
            strokeWidth={STROKE_WIDTH} 
            fill="none" 
          />
          <AnimatedCircle 
            cx={TIMER_SIZE / 2} 
            cy={TIMER_SIZE / 2} 
            r={RADIUS} 
            stroke={tokens.colors.primary} 
            strokeWidth={STROKE_WIDTH} 
            fill="none" 
            strokeDasharray={CIRCUMFERENCE}
            strokeLinecap="round"
            animatedProps={animatedProps} 
          />
        </Svg>
        
        <View style={styles.centerContent}>
          <Text style={styles.timeText}>{formatTime(seconds)}</Text>
          <Pressable onPress={onStop} style={styles.stopBtn}>
            <Text style={styles.stopBtnText}>STOP</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.surface,
    marginHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.xl,
    paddingHorizontal: tokens.spacing.lg,
    borderRadius: tokens.borderRadius.xl,
    marginBottom: tokens.spacing.xl,
    ...tokens.shadows.soft,
    alignItems: 'center',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: tokens.spacing.lg,
  },
  title: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  timerContainer: { 
    alignItems: 'center',
    justifyContent: 'center',
    width: TIMER_SIZE,
    height: TIMER_SIZE,
  },
  svg: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }],
  },
  centerContent: { 
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: { 
    fontSize: 32, 
    fontFamily: 'Manrope_600SemiBold',
    color: tokens.colors.text,
    marginBottom: tokens.spacing.xs,
  },
  stopBtn: { 
    backgroundColor: tokens.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20, 
  },
  stopBtnText: { 
    color: tokens.colors.surface, 
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    letterSpacing: 1,
  }
});