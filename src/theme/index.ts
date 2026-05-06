import { MD3LightTheme, configureFonts } from 'react-native-paper';

export const colors = {
  background: '#FFFFFF',
  text: '#1A1A1A',
  muted: '#6B6B6B',
  border: '#E0E0E0',
  primary: '#1A1A1A',
  onPrimary: '#FFFFFF',
};

export const radii = {
  card: 10,
  input: 8,
  button: 8,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const fonts = {
  sans: 'DMSans_400Regular',
  sansMedium: 'DMSans_500Medium',
  sansBold: 'DMSans_700Bold',
  serif: 'DMSerifDisplay_400Regular',
};

const baseFont = {
  fontFamily: fonts.sans,
  fontWeight: '400' as const,
  letterSpacing: 0,
};

const mediumFont = {
  fontFamily: fonts.sansMedium,
  fontWeight: '500' as const,
  letterSpacing: 0,
};

const paperFontConfig = configureFonts({
  config: {
    displayLarge: { ...baseFont, fontFamily: fonts.serif, fontSize: 57, lineHeight: 64 },
    displayMedium: { ...baseFont, fontFamily: fonts.serif, fontSize: 45, lineHeight: 52 },
    displaySmall: { ...baseFont, fontFamily: fonts.serif, fontSize: 36, lineHeight: 44 },
    headlineLarge: { ...baseFont, fontFamily: fonts.serif, fontSize: 32, lineHeight: 40 },
    headlineMedium: { ...baseFont, fontFamily: fonts.serif, fontSize: 28, lineHeight: 36 },
    headlineSmall: { ...baseFont, fontFamily: fonts.serif, fontSize: 24, lineHeight: 32 },
    titleLarge: { ...mediumFont, fontSize: 22, lineHeight: 28 },
    titleMedium: { ...mediumFont, fontSize: 16, lineHeight: 24 },
    titleSmall: { ...mediumFont, fontSize: 14, lineHeight: 20 },
    labelLarge: { ...mediumFont, fontSize: 14, lineHeight: 20 },
    labelMedium: { ...mediumFont, fontSize: 12, lineHeight: 16 },
    labelSmall: { ...mediumFont, fontSize: 11, lineHeight: 16 },
    bodyLarge: { ...baseFont, fontSize: 16, lineHeight: 24 },
    bodyMedium: { ...baseFont, fontSize: 14, lineHeight: 20 },
    bodySmall: { ...baseFont, fontSize: 12, lineHeight: 16 },
    default: { ...baseFont, fontSize: 14, lineHeight: 20 },
  },
});

export const paperTheme = {
  ...MD3LightTheme,
  roundness: 2,
  fonts: paperFontConfig,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    onPrimary: colors.onPrimary,
    secondary: colors.muted,
    background: colors.background,
    surface: colors.background,
    surfaceVariant: '#F5F5F5',
    onSurface: colors.text,
    onSurfaceVariant: colors.muted,
    outline: colors.border,
    outlineVariant: colors.border,
  },
};
