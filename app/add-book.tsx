import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, TextInput, Dimensions } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { tokens } from '../theme/tokens';

export default function AddBookScreen() {
  const router = useRouter();

  // 3D Entrance Animation (same as Book Details)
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

  return (
    <View style={styles.overlay}>
      <Animated.View style={[styles.cardContainer, animatedCardStyle]}>
        
        {/* Floating Top-Left Zellige Ornament */}
        <View style={[styles.floatingZellige, styles.topLeft]}>
          <MaterialCommunityIcons name="octagram" size={160} color={tokens.colors.majorelle} style={styles.ornamentBase} />
          <MaterialCommunityIcons name="star-four-points-outline" size={100} color={tokens.colors.gold} style={styles.ornamentOverlay} />
        </View>

        {/* Floating Top-Center Motif */}
        <View style={[styles.floatingZellige, styles.topCenter]}>
          <MaterialCommunityIcons name="flower-outline" size={80} color={tokens.colors.primary} style={styles.ornamentBase} />
        </View>

        {/* Floating Top-Right Zellige Ornament */}
        <View style={[styles.floatingZellige, styles.topRight]}>
          <MaterialCommunityIcons name="decagram" size={150} color={tokens.colors.primary} style={styles.ornamentBase} />
          <MaterialCommunityIcons name="rhombus-outline" size={85} color={tokens.colors.mint} style={styles.ornamentOverlay} />
        </View>

        <View style={styles.cardContent}>

          <Pressable style={styles.closeBtn} onPress={handleClose}>
            <MaterialIcons name="close" size={24} color={tokens.colors.textSecondary} />
          </Pressable>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.header}>
              <Text style={styles.title}>Add New Book</Text>
              <Text style={styles.subtitle}>Build your personal Moroccan digital library</Text>
            </View>

            {/* 1. Book Cover */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Book Cover</Text>
              <Pressable style={styles.coverUploadBtn}>
                <MaterialIcons name="add-photo-alternate" size={32} color={tokens.colors.primary} />
                <Text style={styles.uploadText}>Select Image</Text>
              </Pressable>
            </View>

            {/* 2. Title */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Title</Text>
              <TextInput 
                style={styles.input} 
                placeholder="The Muqaddimah" 
                placeholderTextColor={tokens.colors.border}
              />
            </View>

            {/* 3. Author */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Author</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Ibn Khaldun" 
                placeholderTextColor={tokens.colors.border}
              />
            </View>

            {/* Row: Category & Total Pages */}
            <View style={styles.formRow}>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={styles.label}>Category</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="History" 
                  placeholderTextColor={tokens.colors.border}
                />
              </View>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={styles.label}>Total Pages</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="320" 
                  keyboardType="numeric"
                  placeholderTextColor={tokens.colors.border}
                />
              </View>
            </View>

            {/* 5. Language Select */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Language</Text>
              <View style={styles.languageRow}>
                <Pressable style={[styles.langChip, styles.langChipActive]}>
                  <Text style={[styles.langText, styles.langTextActive]}>Arabic</Text>
                </Pressable>
                <Pressable style={styles.langChip}>
                  <Text style={styles.langText}>English</Text>
                </Pressable>
                <Pressable style={styles.langChip}>
                  <Text style={styles.langText}>Amazigh</Text>
                </Pressable>
              </View>
            </View>

            {/* 7. Description */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput 
                style={[styles.input, styles.textArea]} 
                placeholder="Enter book description..." 
                multiline
                numberOfLines={4}
                placeholderTextColor={tokens.colors.border}
              />
            </View>

            {/* 8. Source Link */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Source Link (Optional)</Text>
              <TextInput 
                style={styles.input} 
                placeholder="https://" 
                keyboardType="url"
                autoCapitalize="none"
                placeholderTextColor={tokens.colors.border}
              />
            </View>

            {/* Actions */}
            <View style={styles.actionsContainer}>
              <Pressable style={styles.cancelBtn} onPress={handleClose}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.primaryBtn} onPress={handleClose}>
                <Text style={styles.primaryBtnText}>Add Book</Text>
              </Pressable>
            </View>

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
    transform: [{ rotate: '22deg' }]
  },
  topCenter: {
    top: -30,
    left: '50%',
    marginLeft: -40,
    transform: [{ rotate: '45deg' }]
  },
  topRight: {
    top: -45,
    right: -45,
    transform: [{ rotate: '15deg' }]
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
    paddingTop: tokens.spacing.xxl,
    paddingBottom: tokens.spacing.xl + 40,
  },
  header: {
    marginBottom: tokens.spacing.xl,
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: 28,
    color: tokens.colors.text,
    marginBottom: tokens.spacing.xs,
  },
  subtitle: {
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  formGroup: {
    marginBottom: tokens.spacing.lg,
  },
  formRow: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
  },
  label: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: tokens.spacing.sm,
  },
  input: {
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.borderRadius.sm,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: 12,
    fontFamily: 'Manrope_400Regular',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.text,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  coverUploadBtn: {
    width: 120,
    height: 160,
    backgroundColor: tokens.colors.surface,
    borderWidth: 2,
    borderColor: tokens.colors.border,
    borderStyle: 'dashed',
    borderRadius: tokens.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.xs,
    color: tokens.colors.primary,
    marginTop: tokens.spacing.sm,
  },
  languageRow: {
    flexDirection: 'row',
    gap: tokens.spacing.sm,
  },
  langChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  langChipActive: {
    backgroundColor: 'rgba(194, 101, 42, 0.1)',
    borderColor: tokens.colors.primary,
  },
  langText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.sm,
    color: tokens.colors.textSecondary,
  },
  langTextActive: {
    color: tokens.colors.primary,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: tokens.spacing.lg,
    gap: tokens.spacing.md,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  cancelBtnText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.textSecondary,
  },
  primaryBtn: {
    backgroundColor: tokens.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: tokens.borderRadius.sm,
    ...tokens.shadows.soft,
  },
  primaryBtnText: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: tokens.typography.sizes.base,
    color: tokens.colors.surface,
  },
});
