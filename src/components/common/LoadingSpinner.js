// src/components/common/LoadingSpinner.js
// Reusable full-screen loading state.
// Used in both HourlyForecast and HistoricalData screens.

import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';

const LoadingSpinner = ({ message = 'Loading weather data...' }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color={COLORS.brandPrimary}
        // size="large" renders a bigger native Android spinner.
        // This is the standard full-screen loader pattern in RN.
      />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.brandBg,
  },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
  },
});

export default LoadingSpinner;
