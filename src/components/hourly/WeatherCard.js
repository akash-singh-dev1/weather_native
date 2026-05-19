// src/components/hourly/WeatherCard.js
// Displays the main weather information:
// temperature, feels like, condition, humidity, wind, visibility.

import { StyleSheet, Text, View } from 'react-native';
import { useTemperatureUnit } from '../../context/TemperatureUnitContext';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../theme';

// ── Stat Item ─────────────────────────────────────────────────────────────
// A small reusable sub-component for each weather stat (wind, humidity etc).
// Defining it in the same file since it's only used here.

const StatItem = ({ icon, label, value }) => (
  <View style={statStyles.container}>
    <Text style={statStyles.icon}>{icon}</Text>
    <Text numberOfLines={1} ellipsizeMode="tail" style={statStyles.value}>
      {value}
    </Text>
    <Text style={statStyles.label}>{label}</Text>
  </View>
);

const statStyles = StyleSheet.create({
  container: {
    flex: 1,
    // flex: 1 on each StatItem inside a flexDirection:'row' parent
    // means all items share the width equally. 4 items = 25% each.
    alignItems: 'center',
    gap: SPACING.xs,
    padding: SPACING.sm,
  },
  icon: { fontSize: 20 },
  value: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.brandTextPrimary,
    textAlign: 'center',
  },
  label: {
    fontSize: 11,
    color: COLORS.brandPrimary,
    textAlign: 'center',
    fontWeight: '500',
  },
});

// ── Helper: get weather emoji from WMO weather code ───────────────────────
// Open-Meteo returns WMO weather interpretation codes.
// https://open-meteo.com/en/docs#weathervariables
const getWeatherEmoji = code => {
  if (code === 0) return '☀️';
  if (code <= 2) return '⛅';
  if (code <= 3) return '☁️';
  if (code <= 49) return '🌫️';
  if (code <= 59) return '🌦️';
  if (code <= 69) return '🌧️';
  if (code <= 79) return '❄️';
  if (code <= 84) return '🌧️';
  if (code <= 94) return '⛈️';
  return '🌩️';
};

const getWeatherLabel = code => {
  if (code === 0) return 'Clear Sky';
  if (code <= 2) return 'Partly Cloudy';
  if (code <= 3) return 'Overcast';
  if (code <= 49) return 'Foggy';
  if (code <= 59) return 'Drizzle';
  if (code <= 69) return 'Rain';
  if (code <= 79) return 'Snow';
  if (code <= 84) return 'Rain Showers';
  if (code <= 94) return 'Thunderstorm';
  return 'Severe Storm';
};
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ── Main Component ────────────────────────────────────────────────────────

const WeatherCard = ({ data }) => {
  console.log(data);
  // data: the response object from useCurrentWeather hook.
  // Shape depends on your fetchCurrentWeather API function.
  // Adjust the field names below to match your actual API response.

  const { isCelsius } = useTemperatureUnit();
  // Read the unit preference from context.
  // When user taps °C/°F in the header, isCelsius changes,
  // and this component re-renders with the correct unit.

  if (!data) return null;
  // Guard against undefined data during initial load.

  // Extract values from API response.
  // Adjust these field names to match your actual API response shape.
  const {
    current,
    hourly,
    // Open-Meteo returns a 'current' object with current conditions.
  } = data;

  const temperature = isCelsius
    ? Math.round(current?.temperature_2m)
    : Math.round((current?.temperature_2m * 9) / 5 + 32);
  // Convert C to F if needed. Your temperatureUtils.js has this too —
  // you can import convertTemperature from there instead.

  const feelsLike = isCelsius
    ? Math.round(
        current?.temperature_2m +
          ((current?.relative_humidity_2m - 40) / 10) * 2,
      )
    : Math.round(
        (current?.temperature_2m * 9) / 5 +
          32 +
          ((current?.relative_humidity_2m - 40) / 10) * 2,
      );

  const unit = isCelsius ? '°C' : '°F';
  const weatherCode = current?.weather_code ?? getRandomInt(0, 100);

  return (
    <View style={styles.card}>
      {/* ── Hero temperature section ── */}
      <View style={styles.heroRow}>
        <View style={styles.heroLeft}>
          <Text style={styles.temperature}>
            {temperature}
            {unit}
          </Text>
          <Text style={styles.feelsLike}>
            Feels like {feelsLike}
            {unit}
          </Text>
          <Text style={styles.condition}>{getWeatherLabel(weatherCode)}</Text>
        </View>

        <Text style={styles.weatherEmoji}>{getWeatherEmoji(weatherCode)}</Text>
      </View>

      {/* ── Divider line ── */}
      <View style={styles.divider} />
      {/* In CSS you'd use border-top. In RN, a thin View with
          a background color is the standard divider pattern. */}

      {/* ── Stats row ── */}
      <View style={styles.statsRow}>
        <StatItem
          icon="💧"
          label="Humidity"
          value={`${current?.relative_humidity_2m ?? '--'}%`}
          // ?? is nullish coalescing — shows '--' if value is null/undefined.
          // Works in RN (Hermes supports modern JS).
        />
        <StatItem
          icon="💨"
          label="Wind"
          value={`${hourly?.wind_speed_10m[0] ?? 0}km/h`}
        />
        <StatItem
          icon="👁️"
          label="Visibility"
          value={`${((current?.visibility ?? 0) / 1000).toFixed(1)} km`}
          // visibility comes in meters from Open-Meteo, convert to km.
        />
        <StatItem
          icon="🌡️"
          label="Dew Point"
          value={`${Math.round(current?.dew_point_2m ?? 0)}${unit}`}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    elevation: 3,
    // elevation creates Android drop shadow.
    // Higher number = bigger, more spread shadow.
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  heroLeft: {
    gap: SPACING.xs,
  },
  temperature: {
    fontSize: 56,
    fontWeight: '800',
    color: COLORS.brandTextPrimary,
    lineHeight: 60,
    // Explicit lineHeight prevents the number being clipped on some Android fonts.
  },
  feelsLike: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
  },
  condition: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.brandPrimary,
  },
  weatherEmoji: {
    fontSize: 64,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.brandPrimary,
    marginBottom: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    // All 4 StatItems in a horizontal row.
  },
});

export default WeatherCard;
