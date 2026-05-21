// src/screens/HourlyForecastScreen.js
// Main hourly forecast screen. Orchestrates data fetching and renders
// DateSelector, WeatherCard, AirQualitySection, and (Phase 8) charts.

import { useCallback, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
// ScrollView — React Native does NOT auto-scroll like a browser.
//   Every scrollable area must be explicitly wrapped in <ScrollView>.
//   It renders all children at once (unlike FlatList which virtualizes).
//   Use ScrollView when you have a small, known number of items.
//   Use FlatList for long lists (100+ items) that need virtualisation.

// RefreshControl — Adds "pull to refresh" behaviour to a ScrollView.
//   When the user pulls down from the top, onRefresh fires.
//   Shows a native Android loading indicator at the top during refresh.

import { useLocation } from '../context/LocationContext';
import useCurrentAirQuality from '../hooks/useCurrentAirQuality';
import useCurrentWeather from '../hooks/useCurrentWeather';

import ErrorCard from '../components/common/ErrorCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AirQualitySection from '../components/hourly/AirQualitySection';
import AirQualityChart from '../components/hourly/charts/AirQualityChart';
import HumidityChart from '../components/hourly/charts/HumidityChart';
import PrecipitationChart from '../components/hourly/charts/PrecipitationChart';
import TemperatureChart from '../components/hourly/charts/TemperatureChart';
import UVIndexChart from '../components/hourly/charts/UVIndexChart';
import WindChart from '../components/hourly/charts/WindChart';
import DateSelector from '../components/hourly/DateSelector';
import WeatherCard from '../components/hourly/WeatherCard';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

// ── Helper: today's date as 'YYYY-MM-DD' string ───────────────────────────
const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// ── Component ─────────────────────────────────────────────────────────────

const HourlyForecastScreen = () => {
  const { location, isLocating, locationError } = useLocation();
  // location: { latitude, longitude } | null
  // isLocating: true while GPS is being fetched
  // locationError: string if GPS failed

  const [selectedDate, setSelectedDate] = useState(getTodayString);
  // useState(getTodayString) — passing a FUNCTION (not a value) to useState
  // is called "lazy initialisation". React calls it once on mount to get
  // the initial value. This avoids calling getTodayString() on every render.
  // If you wrote useState(getTodayString()) with parentheses,
  // it would call the function on every render unnecessarily.

  const [isRefreshing, setIsRefreshing] = useState(false);
  // Controls the pull-to-refresh spinner at the top of the ScrollView.

  // ── Data hooks ──────────────────────────────────────────────────────────
  const {
    data: weatherData,
    isPending: isWeatherPending,
    isError: isWeatherError,
    error: weatherError,
    refetch: refetchWeather,
  } = useCurrentWeather(
    location?.latitude,
    // Optional chaining: if location is null, this is undefined.
    // The hook's enabled: !!latitude && !!longitude prevents the
    // query from running when these are undefined.
    location?.longitude,
    selectedDate,
  );

  const {
    data: aqiData,
    isPending: isAqiPending,
    isError: isAqiError,
    refetch: refetchAqi,
  } = useCurrentAirQuality(
    location?.latitude,
    location?.longitude,
    selectedDate,
  );

  // ── Pull to refresh ─────────────────────────────────────────────────────
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    // Show the native pull-to-refresh spinner.

    await Promise.all([refetchWeather(), refetchAqi()]);
    // Refetch both queries simultaneously.
    // Promise.all waits for BOTH to complete before continuing.

    setIsRefreshing(false);
    // Hide the spinner after both fetches complete.
  }, [refetchWeather, refetchAqi]);
  // useCallback dependencies: include all functions used inside.

  const handleDateChange = useCallback(newDateString => {
    setSelectedDate(newDateString);
    // When date changes, TanStack Query automatically refetches
    // because queryKey includes selectedDate.
    // No manual refetch needed — the key change triggers it.
  }, []);

  //what happening is we are getting the air quality data hourly and current time sometimes in minutes that is why iam using this constant so that i can show the air quality data per hour on any date .
  const currentHour = new Date().getHours().toString().padStart(2, '0');
  const targetTime = `${selectedDate}T${currentHour}:00`;
  const timeIndex = weatherData?.hourly?.time?.indexOf(targetTime) ?? 0;

  // ── Render states ───────────────────────────────────────────────────────

  // State 1: Still getting GPS location
  if (isLocating) {
    return <LoadingSpinner message="Getting your location..." />;
  }

  // State 2: GPS failed (shouldn't normally reach here since
  // LocationPermissionScreen guards it, but good to handle defensively)
  if (locationError) {
    return <ErrorCard message={locationError} onRetry={() => {}} />;
  }

  // State 3: Fetching weather data
  if (isWeatherPending) {
    return <LoadingSpinner message="Fetching weather data..." />;
  }

  // State 4: Weather fetch failed
  if (isWeatherError) {
    return (
      <ErrorCard
        message={`Failed to load weather data.\n${weatherError?.message ?? ''}`}
        onRetry={refetchWeather}
        // \n creates a new line in React Native Text — same as web.
      />
    );
  }

  // State 5: All good — render the full screen
  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      // ScrollView has TWO style props:
      //   style → styles the ScrollView container itself (the outer View)
      //   contentContainerStyle → styles the inner content wrapper
      //     Use contentContainerStyle for padding, alignment of content.
      //     If you put padding in 'style', it clips the scroll area.

      showsVerticalScrollIndicator={false}
      // Hides the vertical scrollbar track on the right side.
      // Common in mobile apps for a cleaner look.

      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          // When true, shows the native pull-to-refresh spinner at top.
          onRefresh={handleRefresh}
          // Called when user pulls down past the threshold.
          colors={[COLORS.brandPrimary]}
          // Android: color of the spinning indicator.
          // Takes an array — Android cycles through them during animation.
          tintColor={COLORS.brandPrimary}
          // iOS: color of the spinner (ignored on Android).
        />
      }
    >
      {/* ── Location info bar ── */}
      <View style={styles.locationBar}>
        <Text style={styles.locationIcon}>📍</Text>
        <Text style={styles.locationText} numberOfLines={1}>
          {location?.latitude?.toFixed(4)}, {location?.longitude?.toFixed(4)}
          {/* numberOfLines={1} truncates text with '...' if too long.
                Equivalent to CSS: white-space: nowrap; overflow: hidden;
                text-overflow: ellipsis. */}
        </Text>
      </View>

      {/* ── Date selector ── */}
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={handleDateChange}
      />

      {/* ── Main weather card ── */}
      <WeatherCard data={weatherData} timeIndex={timeIndex} />

      {/* ── Air quality section ── */}
      {isAqiPending ? (
        <View style={styles.aqiLoader}>
          <Text style={styles.aqiLoaderText}>Loading air quality...</Text>
        </View>
      ) : isAqiError ? (
        <View style={styles.aqiLoader}>
          <Text style={styles.aqiLoaderText}>Air quality data unavailable</Text>
        </View>
      ) : (
        <AirQualitySection data={aqiData} />
      )}

      {/* Phase 8 charts will be added here */}
      <TemperatureChart hourly={weatherData?.hourly} />
      <HumidityChart hourly={weatherData?.hourly} />
      <PrecipitationChart hourly={weatherData?.hourly} />
      <WindChart hourly={weatherData?.hourly} />
      <UVIndexChart hourly={weatherData?.hourly} />
      {/* AQI chart only renders when AQI data loaded successfully */}
      {!isAqiPending && !isAqiError && aqiData?.hourly && (
        <AirQualityChart hourly={aqiData.hourly} />
      )}
      {/* <View style={styles.chartsPlaceholder}>
        <Text style={styles.chartsPlaceholderText}>
          📈 Charts coming in Phase 8
        </Text>
      </View> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.brandBg,
  },
  scrollView: {
    flex: 1,
    backgroundColor: COLORS.brandBg,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
    // Extra bottom padding so the last item isn't flush against
    // the tab bar. This is important with ScrollView — unlike a browser,
    // the content doesn't automatically stop above the tab bar.
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  locationIcon: { fontSize: 14 },
  locationText: {
    ...TYPOGRAPHY.label,
    color: COLORS.brandTextSecondary,

    // flex: 1 lets this Text take remaining space and trigger
    // numberOfLines truncation when the coordinate string is long.
  },
  aqiLoader: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    alignItems: 'center',
    elevation: 1,
  },
  aqiLoaderText: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
  },
  chartsPlaceholder: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    elevation: 1,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderStyle: 'dashed',
    // borderStyle: 'dashed' works in React Native.
    // Options: 'solid' | 'dotted' | 'dashed'
  },
  chartsPlaceholderText: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
  },
});

export default HourlyForecastScreen;
