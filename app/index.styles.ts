import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { tokens } from '../theme/tokens';

type OnboardingStyles = {
  container: ViewStyle;
  backgroundLayer: ViewStyle;
  bgImage: ImageStyle;
  gradientOverlay: ViewStyle;
  patternOverlay: ImageStyle;
  mainContent: ViewStyle;
  header: ViewStyle;
  subtitle: TextStyle;
  videoWrapper: ViewStyle;
  video: ViewStyle;
  footer: ViewStyle;
  arrowButton: ViewStyle;
};

export const styles = StyleSheet.create<OnboardingStyles>({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  patternOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.05,
  },
  mainContent: {
    flex: 1,
    paddingTop: 80,
    paddingBottom: 60,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  header: {
    alignItems: 'center',
  },
  subtitle: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center',
    maxWidth: 300,
  },
  videoWrapper: {
    width: '75%',
    aspectRatio: 0.75,
    backgroundColor: 'rgba(194, 101, 42, 0.25)', // #C2652A at 75% transparent (25% opacity)
    padding: 12, // Creates the visible card border
    borderRadius: 24, // Outer radius
    shadowColor: 'rgba(255, 180, 80, 0.6)', 
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 40,
    elevation: 20,
  },
  video: {
    width: '100%',
    height: '100%',
    borderRadius: 16, // Inner radius
    backgroundColor: '#000', // Dark background while loading or empty
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});
