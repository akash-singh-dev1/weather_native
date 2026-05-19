// src/navigation/BottomTabNavigator.js
// This navigator renders the bottom tab bar and manages
// switching between HourlyForecast and HistoricalData screens.

import { Pressable, StyleSheet, Text } from 'react-native';
import { useTemperatureUnit } from '../context/TemperatureUnitContext';
// View     → equivalent to <div> but flex by default
// Text     → ALL text in React Native MUST be inside <Text>. No exceptions.
// Pressable → equivalent to <button>. Use onPress (not onClick).
// StyleSheet → React Native's CSS-in-JS system.

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Creates the tab navigator. Returns { Navigator, Screen }.

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HistoricalDataScreen from '../screens/HistoricalDataScreen';
import HourlyForecastScreen from '../screens/HourlyForecastScreen';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';
// Your global theme from Phase 3.

const Tab = createBottomTabNavigator();

// ── Unit Toggle Button ──────────────────────────────────────────────────────
// This is a self-contained component rendered in the header's right side.
// In Phase 5 we'll connect it to TemperatureUnitContext.
// For now it manages its own local state to show the UI working.

const UnitToggle = () => {
  const { isCelsius, toggleUnit } = useTemperatureUnit();
  // useState is identical to React web. No difference in React Native.
  // isCelsius: current value. setIsCelsius: updater function.

  return (
    <Pressable
      onPress={toggleUnit}
      // onPress fires on a single tap. React Native equivalent of onClick.
      // Never use onClick in React Native — it won't work.

      style={({ pressed }) => [
        // Pressable's style prop can accept a FUNCTION.
        // React Native calls this function with { pressed: boolean }.
        // This lets you change style while the user is pressing (feedback).
        styles.toggleBtn,
        pressed && styles.toggleBtnPressed,
        // When pressed=true, apply the pressed style on top.
        // The array syntax: React Native merges styles left-to-right.
      ]}
    >
      <Text style={styles.toggleText}>{isCelsius ? '°C' : '°F'}</Text>
    </Pressable>
  );
};

// ── Bottom Tab Navigator ────────────────────────────────────────────────────
const HeaderRight = () => <UnitToggle />;
const BottomTabNavigator = () => {
  const insets = useSafeAreaInsets();
  // Call this hook inside the component (React hook rules).
  // insets.bottom gives you the exact height of the gesture bar.
  return (
    <Tab.Navigator
      initialRouteName="HourlyForecast"
      screenOptions={{
        // ── Header styling ──
        headerStyle: {
          backgroundColor: COLORS.brandBg,
          // The top header bar background color.
        },
        headerTitleStyle: {
          ...TYPOGRAPHY.h2,
          color: COLORS.brandTextPrimary,
          // Spread your typography constant to apply fontSize, fontWeight.
        },
        headerRight: HeaderRight,
        // headerRight renders a component flush to the right edge of the header.
        // () => <UnitToggle /> is a render function (not JSX directly)
        // because React Navigation calls it internally when it needs to render.

        // ── Tab bar styling ──
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.cardBorder,
          borderTopWidth: 1,
          height: 60 + insets.bottom,
          paddingTop: 4,
          // These are standard React Native style props applied to the tab bar View.
        },
        tabBarActiveTintColor: COLORS.brandPrimary,
        // Color of the icon + label for the CURRENTLY SELECTED tab.
        tabBarInactiveTintColor: COLORS.brandTextSecondary,
        // Color of icon + label for all OTHER tabs.
        tabBarLabelStyle: {
          ...TYPOGRAPHY.label,
          // Apply your label typography (small, slightly spaced).
        },
      }}
    >
      <Tab.Screen
        name="HourlyForecast"
        component={HourlyForecastScreen}
        options={{
          title: 'Hourly Forecast',
          // 'title' controls BOTH the header title AND the tab label.
          // You can override them separately with headerTitle and tabBarLabel.

          tabBarIcon: ({ color, size, focused }) => (
            // tabBarIcon is a render function called by React Navigation.
            // It receives:
            //   color  → automatically COLORS.brandPrimary or brandTextSecondary
            //   size   → the recommended icon size (usually 24)
            //   focused → true if this is the currently selected tab
            <Text style={{ fontSize: size, color }}>🌤️</Text>
            // Using emoji for now. Phase 7 we'll upgrade to vector icons.
          ),
        }}
      />

      <Tab.Screen
        name="HistoricalData"
        component={HistoricalDataScreen}
        options={{
          title: 'Historical Data',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>📊</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// ── Styles ──────────────────────────────────────────────────────────────────
// StyleSheet.create() validates your style objects and optimises them.
// Keys become IDs that React Native uses internally (faster than plain objects).

const styles = StyleSheet.create({
  toggleBtn: {
    marginRight: SPACING.md,
    // Push the button away from the screen's right edge.
    backgroundColor: COLORS.brandPrimary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    // paddingHorizontal = paddingLeft + paddingRight (shorthand)
    // paddingVertical   = paddingTop + paddingBottom (shorthand)
    borderRadius: 8,
  },
  toggleBtnPressed: {
    opacity: 0.7,
    // Dim slightly when finger is pressing — gives tactile feedback.
  },
  toggleText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: '700',
  },
});

export default BottomTabNavigator;
