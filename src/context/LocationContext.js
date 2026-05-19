// src/context/LocationContext.js
// Manages the device's GPS location for the whole app.
// The ONLY difference from your web version:
//   - 'react-native-geolocation-service' instead of navigator.geolocation
//   - PermissionsAndroid to request location permission on Android

import { createContext, useCallback, useContext, useState } from 'react';

import Geolocation from 'react-native-geolocation-service';
// This is the native bridge to Android's GPS hardware.
// It provides the same getCurrentPosition / watchPosition / clearWatch API
// as the browser's navigator.geolocation but works on Android natively.
// The package handles talking to Android's FusedLocationProvider under the hood
// (Google's battery-efficient location API).

import { PermissionsAndroid, Platform } from 'react-native';
// PermissionsAndroid is a built-in React Native module.
// It provides the Android runtime permission system.
// Key methods:
//   .check(permission)   → returns true/false if already granted
//   .request(permission) → shows the system dialog, returns 'granted'/'denied'/'never_ask_again'
//   .PERMISSIONS.*       → constants for all Android permissions
//   .RESULTS.*           → constants for permission results

// Platform is a built-in RN object that tells you the current OS.
// Platform.OS === 'android' | 'ios' | 'windows' | 'macos' | 'web'
// We use it to skip the permission request on iOS (different system).

const LocationContext = createContext(null);

// ── Permission helper ──────────────────────────────────────────────────────

const requestLocationPermission = async () => {
  // On iOS, react-native-geolocation-service handles permissions internally.
  // On Android, we must request explicitly using PermissionsAndroid.
  if (Platform.OS !== 'android') {
    return true;
  }

  try {
    // Step 1: Check if permission was already granted in a previous session.
    // Android remembers permissions across app restarts.
    const alreadyGranted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      // ACCESS_FINE_LOCATION = precise GPS location (within ~10 meters).
      // Alternative: ACCESS_COARSE_LOCATION = approximate (city-level).
      // We need fine location for accurate weather data.
    );

    if (alreadyGranted) {
      return true; // Skip the dialog, proceed directly.
    }

    // Step 2: Permission not yet granted. Show the system dialog.
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        // These strings appear IN the Android permission dialog.
        title: 'Location Permission',
        message:
          'WeatherApp needs your location to show accurate weather data for your area.',
        buttonPositive: 'Allow',
        buttonNegative: 'Deny',
        // Note: buttonNeutral: 'Ask Me Later' is also possible
        // but adds complexity. Keep it simple with just Allow/Deny.
      },
    );
    console.log('location permission is :', result);

    // PermissionsAndroid.request() returns one of three strings:
    // 'granted'         → user tapped Allow
    // 'denied'          → user tapped Deny (can ask again next time)
    // 'never_ask_again' → user tapped Deny + "Don't ask again" (dialog won't show again)
    return result === PermissionsAndroid.RESULTS.GRANTED;
  } catch (error) {
    // Catch unexpected errors (device has no GPS hardware, etc.)
    console.error('Permission request error:', error);
    return false;
  }
};

// ── Provider Component ─────────────────────────────────────────────────────

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(null);
  // location shape: { latitude: number, longitude: number }
  // Starts as null = "we don't have it yet".

  const [locationError, setLocationError] = useState(null);
  // locationError: string message when permission denied or GPS fails.
  // Starts as null = "no error yet".

  const [isLocating, setIsLocating] = useState(false);
  // isLocating: true while the GPS request is in-flight.
  // Used to show a loading state in the UI.

  const getLocation = useCallback(async () => {
    // useCallback so this function reference stays stable across renders.
    // If we didn't use useCallback, every render creates a new function,
    // which would cause useEffect (below) to run on every render.

    setIsLocating(true);
    setLocationError(null);
    // Reset error state each time we try again.

    // Step 1: Request permission (or confirm it's already granted).
    const hasPermission = await requestLocationPermission();

    //if there is some error while asking for permission for location.
    if (!hasPermission) {
      setLocationError('Permission request error');
      setIsLocating(false);
      return;
    }

    // Step 2: Permission granted. Now get the actual GPS coordinates.
    Geolocation.getCurrentPosition(
      position => {
        // SUCCESS callback.
        // 'position' is an object: {
        //   coords: { latitude, longitude, accuracy, altitude, ... },
        //   timestamp: number
        // }
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLocating(false);
        console.log('user granted location permission ');
      },
      error => {
        // ERROR callback.
        // error.code:
        //   1 = PERMISSION_DENIED (shouldn't happen since we checked above)
        //   2 = POSITION_UNAVAILABLE (GPS signal lost, airplane mode, etc.)
        //   3 = TIMEOUT (took longer than the timeout option below)
        console.error('Geolocation error:', error);
        setLocationError(
          'Unable to get your location. Please check your GPS settings.',
        );
        setIsLocating(false);
      },
      {
        // OPTIONS object — same as navigator.geolocation on web.
        enableHighAccuracy: true,
        // true = use GPS chip (accurate, uses more battery).
        // false = use WiFi/cell tower triangulation (less accurate, saves battery).
        // For weather we want accurate city-level data so use true.

        timeout: 15000,
        // Give up after 15 seconds if no GPS signal.
        // Triggers the error callback with code 3 (TIMEOUT).

        maximumAge: 0,
        // Accept a cached location up to 10 minutes old.
        // If the device has a recent location fix, use it immediately
        // instead of waiting for a fresh GPS reading.
        // This makes the app feel much faster on reopen.
      },
    );
  }, []);
  // Empty [] dependency array = getLocation function is created once.

  const value = {
    location,
    // { latitude, longitude } | null

    locationError,
    // string | null

    isLocating,
    // boolean

    getLocation,
    // function — exposed so UI can have a "Retry" button that calls this
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};

// ── Custom hook ────────────────────────────────────────────────────────────

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return context;
};
