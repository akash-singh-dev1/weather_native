// src/components/common/ErrorCard.js
// Reusable error display with optional retry button.

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../theme';

const ErrorCard = ({ message = 'Something went wrong.', onRetry }) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>⚠️</Text>
        <Text style={styles.message}>{message}</Text>

        {onRetry && (
          // Only render the retry button if onRetry function is provided.
          // This makes the component flexible — sometimes you want retry,
          // sometimes you just want to display the error.
          <Pressable
            onPress={onRetry}
            style={({ pressed }) => [
              styles.retryBtn,
              pressed && styles.retryBtnPressed,
            ]}
          >
            <Text style={styles.retryText}>🔄 Try Again</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.brandBg,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
    width: '100%',
    elevation: 2,
  },
  emoji: { fontSize: 40 },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  retryBtn: {
    backgroundColor: COLORS.brandPrimary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.sm,
    marginTop: SPACING.sm,
  },
  retryBtnPressed: { opacity: 0.8 },
  retryText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: '700',
  },
});

export default ErrorCard;
