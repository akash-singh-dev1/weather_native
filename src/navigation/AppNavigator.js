// src/navigation/AppNavigator.js
// This is the ROOT navigator. It manages the top-level flow:
// Welcome → Main App (tabs)
// It uses a Stack because we want the Welcome screen to slide away
// and not be accessible via the back button once the user passes it.

import { createNativeStackNavigator } from '@react-navigation/native-stack';
// createNativeStackNavigator() returns an object { Navigator, Screen }.
// "Native" means it uses Android's native navigation animations (not JS-based).

import LocationPermissionScreen from '../screens/LocationPermissionScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import BottomTabNavigator from './BottomTabNavigator';
// BottomTabNavigator is itself a navigator, but to the Stack,
// it looks like just another "screen". This is called nesting navigators.

// Call this once at the module level (outside the component).
// It creates a strongly-typed navigator instance.
const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
        // Hide the native Android toolbar for all screens in this stack.
        // The BottomTabNavigator will have its own header.
        // WelcomeScreen doesn't need a header at all.

        animation: 'fade',
        // When navigating Welcome → MainTabs, use a fade transition
        // instead of the default slide-from-right.
        // Options: 'default' | 'fade' | 'slide_from_right' | 'none'
      }}
    >
      {/* Each Stack.Screen registers one route in this navigator */}
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        // 'name' is the route ID. Used in navigation.navigate('Welcome').
        // 'component' is the React component to render for this route.
      />
      <Stack.Screen
        name="LocationPermission"
        component={LocationPermissionScreen}
        // New screen between Welcome and MainTabs.
        // WelcomeScreen will navigate here after 2.5s.
        // LocationPermissionScreen navigates to MainTabs after permission granted.
      />
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        // The entire BottomTabNavigator is nested as a screen here.
        // From the Stack's perspective it's just a screen.
        // From the user's perspective it's the whole app with tabs.
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
