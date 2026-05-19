// src/screens/LocationPermissionScreen.js
// Shown after WelcomeScreen, before MainTabs.
// Explains why location is needed and requests permission on button tap.

import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
// ActivityIndicator — React Native's built-in loading spinner.
// Renders the native Android circular progress indicator.
// Props: size ('small' | 'large'), color (hex string)

import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocation } from '../context/LocationContext';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

const LocationPermissionScreen = ({ navigation }) => {
  const { location, locationError, isLocating, getLocation } = useLocation();
  // location   → { latitude, longitude } | null
  // locationError → string | null (set when user denies or GPS fails)
  // isLocating → boolean (true while GPS request is in-flight)
  // getLocation → function to call when button is tapped

  // Auto-request permission as soon as this screen appears.
  // User sees the screen for a brief moment, then the Android dialog pops up.
  useEffect(() => {
    getLocation();
  }, []);
  // Empty [] = runs once on mount, same as componentDidMount.
  // This triggers the Android permission dialog automatically.
  // No button tap needed for the first attempt.

  useEffect(() => {
    if (location) {
      // location was set in context → permission granted + GPS coords received.
      // Navigate to MainTabs and remove this screen from history.
      // replace() means the user cannot press back to return here.
      navigation.replace('MainTabs');
    }
  }, [location, navigation]);
  // This effect re-runs every time 'location' changes.
  // Initially location is null so nothing happens.
  // When getLocation() succeeds and sets location in context,
  // this effect fires and navigates forward.

  return (
    <SafeAreaView style={styles.container}>
      {/* ── Top illustration area ── */}
      <View style={styles.illustrationArea}>
        <Text style={styles.emoji}>📍</Text>
      </View>

      {/* ── Text content ── */}
      <View style={styles.textArea}>
        <Text style={styles.title}>Location Access Needed</Text>

        <Text style={styles.description}>
          WeatherApp uses your location to fetch real-time weather data, air
          quality information, and hourly forecasts for exactly where you are.
        </Text>

        <Text style={styles.description}>
          Your location is sent directly to the weather API and is never stored
          or shared.
        </Text>
      </View>

      {/* ── Error message (only shown when permission was denied) ── */}
      {locationError && (
        // Conditional rendering in React Native works exactly like React web.
        // {condition && <Component />} renders Component only when condition is truthy.
        <View style={styles.errorBox}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{locationError}</Text>
          <Text style={styles.errorHint}>
            If you tapped "Deny" and selected "Don't ask again", go to{' '}
            {/* {' '} is how you add a space next to inline text in JSX.
                In HTML you'd just type a space. In JSX, whitespace between
                elements is collapsed, so you need this trick. */}
            <Text style={styles.errorHintBold}>
              Settings → Apps → WeatherApp → Permissions
            </Text>{' '}
            to enable it manually.
          </Text>
        </View>
      )}

      {/* ── Action button ── */}
      <View style={styles.buttonArea}>
        <Pressable
          onPress={getLocation}
          // Calls getLocation() from LocationContext.
          // This triggers requestLocationPermission() internally,
          // which shows the Android system permission dialog.

          disabled={isLocating}
          // disabled prop on Pressable prevents tapping while loading.
          // Equivalent to HTML button's disabled attribute.

          style={({ pressed }) => [
            styles.button,
            pressed && !isLocating && styles.buttonPressed,
            isLocating && styles.buttonDisabled,
            // Apply disabled style when loading.
            // The array syntax merges styles — later items override earlier ones.
          ]}
        >
          {isLocating ? (
            // Show spinner while GPS request is in-flight.
            <ActivityIndicator
              size="small"
              color={COLORS.white}
              // size="small" → smaller spinner (fits inside the button)
              // size="large" → full-size spinner (use for full-screen loaders)
            />
          ) : (
            <Text style={styles.buttonText}>
              {locationError ? '🔄 Try Again' : '📍 Give Location Permission'}
              {/* If there was a previous error, change button label to "Try Again"
                  so the user understands what the button does on retry. */}
            </Text>
          )}
        </Pressable>

        {/* Skip option — some apps let users explore without location.
            For now we just inform them the app won't work without it.
            You can add a skip flow later if needed. */}
        <Text style={styles.skipNote}>
          Location is required for all features in this app.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.brandBg,
    paddingHorizontal: SPACING.lg,
    // paddingHorizontal applies padding to left and right simultaneously.
    // Equivalent to paddingLeft + paddingRight in CSS.
  },

  illustrationArea: {
    flex: 3,
    // flex: 3 means this View takes up 3 "parts" of the available space.
    // If the next sibling has flex: 4 and another has flex: 2,
    // the total is 9 parts, and this one gets 3/9 = 33% of the height.
    // This is how you do proportional layouts without hardcoding heights.
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: SPACING.xl,
  },

  emoji: {
    fontSize: 80,
  },

  textArea: {
    flex: 4,
    justifyContent: 'flex-start',
    gap: SPACING.md,
  },

  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.brandTextPrimary,
    textAlign: 'center',
    // textAlign in React Native works on Text components only.
    // Unlike CSS, you cannot set textAlign on a View to affect child Text.
    marginBottom: SPACING.sm,
  },

  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
    textAlign: 'center',
    lineHeight: 22,
    // lineHeight in React Native is in dp (same unit as fontSize).
    // Unlike CSS, it's NOT a multiplier — lineHeight: 22 means 22dp,
    // not 22 × fontSize. To get 1.5× line height on 14dp text, use 21.
  },

  errorBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    // Semi-transparent red background for the error card.
    // React Native accepts rgba() in backgroundColor strings.
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    padding: SPACING.md,
    gap: SPACING.xs,
    alignItems: 'center',
    marginVertical: SPACING.md,
  },

  errorIcon: {
    fontSize: 24,
  },

  errorText: {
    ...TYPOGRAPHY.body,
    color: '#ef4444',
    textAlign: 'center',
    fontWeight: '600',
  },

  errorHint: {
    fontSize: 12,
    color: COLORS.brandTextSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },

  errorHintBold: {
    fontWeight: '700',
    color: COLORS.brandTextPrimary,
    // In React Native you nest <Text> inside <Text> for inline styling.
    // This is the equivalent of <span style="font-weight:700"> in HTML.
    // The inner Text inherits the outer Text's styles by default,
    // and you override only what you need.
  },

  buttonArea: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },

  button: {
    backgroundColor: COLORS.brandPrimary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.md,
    width: '100%',
    // '100%' works in React Native for width/height
    // when the parent has a defined size.
    alignItems: 'center',
    minHeight: 52,
    // minHeight ensures the button doesn't shrink when the
    // ActivityIndicator (which has no text) is shown.
    justifyContent: 'center',
    elevation: 3,
    // elevation is Android-only shadow.
    // It adds a Material Design drop shadow below the View.
    // iOS uses shadowColor, shadowOffset, shadowOpacity, shadowRadius instead.
    // Since we're Android-only, elevation is all we need.
  },

  buttonPressed: {
    opacity: 0.85,
    elevation: 1,
    // Reduce elevation on press gives a "pressed in" shadow effect.
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  buttonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 16,
  },

  skipNote: {
    ...TYPOGRAPHY.label,
    color: COLORS.brandTextSecondary,
    textAlign: 'center',
  },
});

export default LocationPermissionScreen;
