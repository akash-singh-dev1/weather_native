// These mirror your web CSS variables exactly
export const COLORS = {
  brandPrimary: '#3b82f6', // from your --brand-primary (blue-500)
  brandBg: '#f0f4ff', // your background gradient
  brandTextPrimary: '#0f172a', // slate-900
  brandTextSecondary: '#64748b', // slate-500
  white: '#FFFFFF',
  cardBg: 'rgba(255,255,255,0.75)',
  cardBorder: 'rgba(255,255,255,0.6)',
  // AQI colors
  aqiGood: '#3b82f6',
  aqiFair: '#22c55e',
  aqiModerate: '#eab308',
  aqiPoor: '#ef4444',
  aqiVeryPoor: '#f97316',
  aqiExtreme: '#8b5cf6',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const RADIUS = {
  sm: 12,
  md: 20,
  lg: 28, // your rounded-3xl equivalent
};

export const TYPOGRAPHY = {
  hero: { fontSize: 60, fontWeight: '700' },
  h1: { fontSize: 24, fontWeight: '700' },
  h2: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 14, fontWeight: '400' },
  label: { fontSize: 11, fontWeight: '500', letterSpacing: 0.8 },
};

// Reusable card style (replaces your glassmorphism Tailwind classes)
export const cardStyle = {
  backgroundColor: COLORS.cardBg,
  borderRadius: RADIUS.lg,
  borderWidth: 1,
  borderColor: COLORS.cardBorder,
  padding: SPACING.lg,
  // Note: backdrop-filter blur doesn't exist as a StyleSheet prop.
  // For real blur use <BlurView> from @react-native-community/blur as wrapper.
};
