export const colors = {
  primary: '#c2652a', // Burnt sienna / Terracotta
  background: '#faf5ee', // Warm linen
  tertiary: '#8c3c3c', // Dusty rose
  mint: '#3D8C71', // Mint green
  majorelle: '#313CA6', // Majorelle Blue
  gold: '#D4AF37', // Moroccan Gold
  border: 'rgba(216, 208, 200, 0.6)', // Warm border (#d8d0c8 at 60% opacity)
  surface: '#ffffff', // White cards
  surfaceContainerLow: '#faf5ee', // Often same as background in this theme
  text: '#2d241e', // Warm-shifted dark gray
  textSecondary: '#6e5e54', // Warm-shifted medium gray
  focus: '#c2652a',
};

export const typography = {
  fonts: {
    headline: 'EBGaramond_400Regular', // Editorial serif
    body: 'Manrope_400Regular', // Geometric sans-serif
  },
  // Sizes can be expanded as needed
  sizes: {
    xs: 10,
    sm: 12,
    base: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
};

export const shadows = {
  soft: {
    shadowColor: '#3a302a', // rgba(58, 48, 42)
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2, // Android fallback
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32, // Card padding
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8, // Button radius
  lg: 16,
  xl: 24,
};

export const tokens = {
  colors,
  typography,
  shadows,
  spacing,
  borderRadius,
};
