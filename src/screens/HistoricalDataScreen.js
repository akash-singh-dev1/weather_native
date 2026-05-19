// src/screens/HistoricalDataScreen.js
// SHELL — Phase 9 will replace this with real content.

import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

const HistoricalDataScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.center}>
        <Text style={styles.emoji}>📊</Text>
        <Text style={styles.text}>Historical Data</Text>
        <Text style={styles.sub}>Coming in Phase 9</Text>
      </View>
      <LoadingSpinner />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.brandBg },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emoji: { fontSize: 48 },
  text: { ...TYPOGRAPHY.h1, color: COLORS.brandTextPrimary },
  sub: { ...TYPOGRAPHY.body, color: COLORS.brandTextSecondary },
});

export default HistoricalDataScreen;
