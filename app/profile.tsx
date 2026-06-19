import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring, 
  withDelay,
  useAnimatedProps,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { tokens } from '../theme/tokens';
import { ArcFab } from '../components/ArcFab';

const { width } = Dimensions.get('window');
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// --- MOCK DATA ---
const USER_DATA = {
  name: "Fatima Zahra",
  title: "Master of the Scrolls",
  photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
  goal: 50,
  read: 12,
  stats: {
    books: 142,
    pages: 34500,
    time: "124h",
    streak: 14
  }
};

const CHART_DATA = [
  { month: 'Jan', value: 4 },
  { month: 'Feb', value: 3 },
  { month: 'Mar', value: 6 },
  { month: 'Apr', value: 5 },
  { month: 'May', value: 8 },
  { month: 'Jun', value: 12 }, // Current
];

const HISTORY_DATA = [
  {
    id: '1',
    title: 'The Alchemist',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200',
    date: 'Today, 2:30 PM',
    duration: '45 mins',
    pages: '22 pages'
  },
  {
    id: '2',
    title: 'Dune',
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=200',
    date: 'Yesterday',
    duration: '1h 20m',
    pages: '45 pages'
  },
  {
    id: '3',
    title: 'The Art of War',
    cover: 'https://images.unsplash.com/photo-1614113489855-66422ad300a4?auto=format&fit=crop&q=80&w=200',
    date: 'Mon, 14 Jun',
    duration: '30 mins',
    pages: '15 pages'
  }
];

// --- COMPONENTS ---

const ProgressRing = ({ read, goal }: { read: number, goal: number }) => {
  const size = 180;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const targetProgress = read / goal;
  
  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.value = withTiming(targetProgress, { duration: 1500 });
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference - (circumference * animatedProgress.value),
  }));

  return (
    <View style={styles.ringContainer}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={tokens.colors.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={tokens.colors.primary}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.ringContent}>
        <Text style={styles.ringCount}>{read}</Text>
        <Text style={styles.ringLabel}>of {goal} books</Text>
        <Text style={styles.ringSubLabel}>2026 Goal</Text>
      </View>
    </View>
  );
};

const StatCard = ({ icon, label, value, color, delay }: any) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 500 }));
    translateY.value = withDelay(delay, withSpring(0, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.statCard, animatedStyle]}>
      <View style={[styles.statIconBox, { backgroundColor: color + '15' }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
};

const BarChart = () => {
  return (
    <View style={styles.chartContainer}>
      <Text style={styles.sectionTitle}>Reading Activity</Text>
      <View style={styles.chartWrapper}>
        {CHART_DATA.map((item, index) => {
          const heightAnim = useSharedValue(0);
          
          useEffect(() => {
            heightAnim.value = withDelay(1000 + (index * 100), withSpring(item.value * 12, { damping: 12 }));
          }, []);

          const barStyle = useAnimatedStyle(() => ({
            height: heightAnim.value,
          }));

          const isCurrent = index === CHART_DATA.length - 1;

          return (
            <View key={item.month} style={styles.barCol}>
              <View style={styles.barTrack}>
                <Animated.View style={[
                  styles.barFill, 
                  barStyle,
                  isCurrent && { backgroundColor: tokens.colors.primary }
                ]} />
              </View>
              <Text style={[styles.barLabel, isCurrent && styles.barLabelActive]}>{item.month}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const HistoryItem = ({ item, index }: any) => {
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(30);

  useEffect(() => {
    opacity.value = withDelay(1500 + (index * 150), withTiming(1, { duration: 500 }));
    translateX.value = withDelay(1500 + (index * 150), withSpring(0, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View style={[styles.historyItem, animatedStyle]}>
      <Image source={item.cover} style={styles.historyCover} />
      <View style={styles.historyDetails}>
        <Text style={styles.historyTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.historyDate}>{item.date}</Text>
      </View>
      <View style={styles.historyMetrics}>
        <View style={styles.historyMetricRow}>
          <MaterialCommunityIcons name="clock-outline" size={12} color={tokens.colors.tertiary} />
          <Text style={styles.historyMetricText}>{item.duration}</Text>
        </View>
        <View style={styles.historyMetricRow}>
          <MaterialCommunityIcons name="book-open-page-variant-outline" size={12} color={tokens.colors.mint} />
          <Text style={styles.historyMetricText}>{item.pages}</Text>
        </View>
      </View>
    </Animated.View>
  );
};

// --- MAIN SCREEN ---

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Floating Zellige Ornaments */}
        <MaterialCommunityIcons name="octagram" size={140} color={tokens.colors.majorelle} style={[styles.zellige, styles.zelligeLeft]} />
        <MaterialCommunityIcons name="decagram" size={120} color={tokens.colors.tertiary} style={[styles.zellige, styles.zelligeRight]} />

        {/* Profile Header */}
        <View style={styles.header}>
          <Image source={USER_DATA.photo} style={styles.profilePhoto} />
          <Text style={styles.userName}>{USER_DATA.name}</Text>
          <Text style={styles.userTitle}>{USER_DATA.title}</Text>
        </View>

        {/* Progress Ring */}
        <ProgressRing read={USER_DATA.read} goal={USER_DATA.goal} />

        {/* Statistics Grid */}
        <View style={styles.statsGrid}>
          <StatCard icon="bookshelf" label="Total Books" value={USER_DATA.stats.books} color={tokens.colors.primary} delay={300} />
          <StatCard icon="file-document-outline" label="Pages Read" value={(USER_DATA.stats.pages).toLocaleString()} color={tokens.colors.majorelle} delay={450} />
          <StatCard icon="timer-outline" label="Reading Time" value={USER_DATA.stats.time} color={tokens.colors.mint} delay={600} />
          <StatCard icon="fire" label="Day Streak" value={USER_DATA.stats.streak} color={tokens.colors.gold} delay={750} />
        </View>

        {/* Monthly Chart */}
        <BarChart />

        {/* Reading History */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Recent Sessions</Text>
          {HISTORY_DATA.map((item, index) => (
            <HistoryItem key={item.id} item={item} index={index} />
          ))}
        </View>

      </ScrollView>

      {/* Floating Action Button */}
      <ArcFab />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  scrollContent: {
    paddingBottom: 140, // Space for FAB
  },
  zellige: {
    position: 'absolute',
    opacity: 0.08,
    zIndex: 0,
  },
  zelligeLeft: {
    top: -40,
    left: -40,
  },
  zelligeRight: {
    top: 40,
    right: -30,
  },
  header: {
    alignItems: 'center',
    marginTop: tokens.spacing.xl,
    marginBottom: tokens.spacing.lg,
    zIndex: 1,
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: tokens.colors.surface,
    marginBottom: tokens.spacing.md,
  },
  userName: {
    fontFamily: tokens.typography.fonts.headline,
    fontSize: tokens.typography.sizes.xl,
    color: tokens.colors.text,
  },
  userTitle: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.tertiary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: tokens.spacing.xs,
  },
  ringContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: tokens.spacing.lg,
    zIndex: 1,
  },
  ringContent: {
    position: 'absolute',
    alignItems: 'center',
  },
  ringCount: {
    fontFamily: tokens.typography.fonts.headline,
    fontSize: tokens.typography.sizes.xxl,
    color: tokens.colors.primary,
    lineHeight: 40,
  },
  ringLabel: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  ringSubLabel: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.tertiary,
    marginTop: tokens.spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: tokens.spacing.md,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  statCard: {
    width: (width - (tokens.spacing.md * 2) - tokens.spacing.md) / 2,
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.borderRadius.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.md,
    ...tokens.shadows.soft,
  },
  statIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: tokens.spacing.sm,
  },
  statValue: {
    fontFamily: tokens.typography.fonts.headline,
    fontSize: tokens.typography.sizes.xl,
    color: tokens.colors.text,
  },
  statLabel: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: tokens.spacing.xs,
  },
  chartContainer: {
    paddingHorizontal: tokens.spacing.xl,
    marginTop: tokens.spacing.lg,
    marginBottom: tokens.spacing.xl,
    zIndex: 1,
  },
  sectionTitle: {
    fontFamily: tokens.typography.fonts.headline,
    fontSize: tokens.typography.sizes.lg,
    color: tokens.colors.text,
    marginBottom: tokens.spacing.lg,
  },
  chartWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
  },
  barCol: {
    alignItems: 'center',
  },
  barTrack: {
    width: 32,
    height: 140,
    backgroundColor: 'rgba(216, 208, 200, 0.3)',
    borderRadius: 16,
    justifyContent: 'flex-end',
  },
  barFill: {
    width: '100%',
    backgroundColor: tokens.colors.tertiary,
    opacity: 0.4,
    borderRadius: 16,
  },
  barLabel: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing.sm,
  },
  barLabelActive: {
    color: tokens.colors.primary,
    fontWeight: 'bold',
  },
  historySection: {
    paddingHorizontal: tokens.spacing.md,
    zIndex: 1,
  },
  historyItem: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surface,
    padding: tokens.spacing.sm,
    borderRadius: tokens.borderRadius.lg,
    marginBottom: tokens.spacing.sm,
    alignItems: 'center',
    ...tokens.shadows.soft,
  },
  historyCover: {
    width: 48,
    height: 64,
    borderRadius: tokens.borderRadius.sm,
  },
  historyDetails: {
    flex: 1,
    marginLeft: tokens.spacing.md,
  },
  historyTitle: {
    fontFamily: tokens.typography.fonts.headline,
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.text,
  },
  historyDate: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.textSecondary,
    marginTop: 2,
  },
  historyMetrics: {
    alignItems: 'flex-end',
  },
  historyMetricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  historyMetricText: {
    fontFamily: tokens.typography.fonts.body,
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.textSecondary,
    marginLeft: 4,
  },
});
