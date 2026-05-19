// src/screens/WelcomeScreen.js
// First screen the user sees. Auto-navigates to MainTabs after 2 seconds.
// Shows a simple fade-in animation.

import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

const WelcomeScreen = ({ navigation }) => {
  // 'navigation' is automatically injected by React Navigation
  // into every component registered as a Stack.Screen.
  // It has methods: navigate(), replace(), goBack(), push(), etc.

  // ── Animation setup ──
  const fadeAnim = useRef(new Animated.Value(0)).current;
  // useRef holds a mutable value that persists across re-renders WITHOUT
  // causing a re-render when changed. Perfect for animation values.
  // new Animated.Value(0) creates an animated value starting at 0 (fully transparent).
  // .current accesses the actual Animated.Value from the ref.

  const slideAnim = useRef(new Animated.Value(30)).current;
  // Starts 30 units below its final position. We'll animate to 0 (normal position).

  useEffect(() => {
    // ── Start animations on mount ──
    Animated.parallel([
      // parallel() runs multiple animations simultaneously.
      // Alternative: Animated.sequence() runs them one after another.

      Animated.timing(fadeAnim, {
        // timing() smoothly changes an Animated.Value over a duration.
        toValue: 1, // animate FROM 0 (set above) TO 1 (fully opaque)
        duration: 800, // over 800 milliseconds
        useNativeDriver: true, // ALWAYS set this to true when animating
        // opacity and transform. It runs the animation on the native
        // Android thread instead of JS thread = smoother, no jank.
      }),

      Animated.timing(slideAnim, {
        toValue: 0, // animate FROM 30 TO 0 (slide up into position)
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
    // .start() kicks off the animation. Without this it won't run.

    // ── Auto-navigate after 2.5s ──
    const timer = setTimeout(() => {
      navigation.replace('LocationPermission');
      // replace() removes 'Welcome' from the stack history.
      // The user cannot press back to return to WelcomeScreen.
      // 'MainTabs' must exactly match the name in AppNavigator.js.
    }, 2500);

    // Cleanup function: if the component unmounts before the timer fires
    // (rare but possible), cancel the timer to prevent memory leaks.
    return () => clearTimeout(timer);
  }, []);
  // Empty dependency array [] = run this effect only ONCE, on mount.
  // Same as componentDidMount in class components.

  return (
    <View style={styles.container}>
      {/*
        Animated.View is a View that can receive Animated.Value as style props.
        Regular View cannot animate. Always use Animated.View when animating.
      */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            // Bind the animated value directly to opacity.
            // As fadeAnim goes 0→1, opacity goes 0→1.

            transform: [{ translateY: slideAnim }],
            // translateY moves the element up/down.
            // As slideAnim goes 30→0, the element slides up into place.
            // transform always takes an ARRAY of transform objects.
          },
        ]}
      >
        <Text style={styles.emoji}>🌤️</Text>
        <Text style={styles.title}>WeatherApp</Text>
        <Text style={styles.subtitle}>Your daily weather companion</Text>

        {/* Simple loading dots to indicate something is happening */}
        <View style={styles.dotsRow}>
          {[0, 1, 2].map(i => (
            <View key={i} style={styles.dot} />
          ))}
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flex: 1 means "take up all available space".
    // In React Native, the default flex direction is COLUMN (top to bottom).
    // This is unlike CSS where default is row.

    backgroundColor: COLORS.brandBg,
    justifyContent: 'center',
    // justifyContent works along the MAIN axis.
    // Since flexDirection is column (default), this centers vertically.
    alignItems: 'center',
    // alignItems works along the CROSS axis.
    // Centers horizontally here.
  },
  content: {
    alignItems: 'center',
    // Centers all children horizontally within this View.
  },
  emoji: {
    fontSize: 72,
    marginBottom: SPACING.md,
    // All spacing in React Native is in density-independent pixels (dp).
    // No px, em, rem, %, vh — just numbers. React Native handles screen density.
  },
  title: {
    ...TYPOGRAPHY.hero,
    // Spread your theme constant. Applies fontSize: 60, fontWeight: '700'.
    color: COLORS.brandTextPrimary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
    marginBottom: SPACING.xl,
  },
  dotsRow: {
    flexDirection: 'row',
    // Override the default column direction to place dots side by side.
    gap: SPACING.sm,
    // gap works in RN 0.71+. Adds space between flex children.
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    // width/2 = perfect circle. borderRadius in RN clips corners.
    backgroundColor: COLORS.brandPrimary,
    opacity: 0.6,
  },
});

export default WelcomeScreen;
