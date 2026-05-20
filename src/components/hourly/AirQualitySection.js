// src/components/hourly/AirQualitySection.js
// Displays AQI index and individual pollutant values.

import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../theme';

// ── AQI helpers (mirrors your web aqiUtils.js) ───────────────────────────
// Adjust these to match your actual aqiUtils.js — or import from there directly.

const getAqiInfo = aqi => {
  if (aqi <= 20) return { label: 'Good', color: COLORS.aqiGood, emoji: '😊' };
  if (aqi <= 40) return { label: 'Fair', color: COLORS.aqiFair, emoji: '🙂' };
  if (aqi <= 60)
    return { label: 'Moderate', color: COLORS.aqiModerate, emoji: '😐' };
  if (aqi <= 80) return { label: 'Poor', color: COLORS.aqiPoor, emoji: '😷' };
  if (aqi <= 100)
    return { label: 'Very Poor', color: COLORS.aqiVeryPoor, emoji: '🤢' };
  return { label: 'Extreme', color: COLORS.aqiExtreme, emoji: '☠️' };
};

// ── Pollutant Item sub-component ──────────────────────────────────────────

const PollutantItem = ({ label, value, unit }) => (
  <View style={pollutantStyles.container}>
    <Text style={pollutantStyles.label}>{label}</Text>
    <Text style={pollutantStyles.value}>
      {value !== undefined ? value.toFixed(1) : '--'}
    </Text>
    <Text style={pollutantStyles.unit}>{unit}</Text>
  </View>
);

const pollutantStyles = StyleSheet.create({
  container: {
    width: '48%',
    // 48% width with 2-item rows creates a 2-column grid.
    // Can't use CSS Grid in RN — use flexWrap instead (see styles.grid).
    backgroundColor: COLORS.brandBg,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    alignItems: 'center',
  },
  label: {
    fontSize: 11,
    color: COLORS.brandPrimary,
    fontWeight: '600',
    textTransform: 'uppercase',
    // textTransform works on Text in RN. Supported values:
    // 'none' | 'uppercase' | 'lowercase' | 'capitalize'
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  value: {
    ...TYPOGRAPHY.h2,
    color: COLORS.brandTextPrimary,
  },
  unit: {
    fontSize: 11,
    color: COLORS.brandTextSecondary,
    marginTop: 2,
  },
});

// ── Main Component ────────────────────────────────────────────────────────

const AirQualitySection = ({ data }) => {
  if (!data) return null;

  const { current, hourly } = data;
  // Adjust field names to match your fetchCurrentAirQuality response.

  const aqi = current?.european_aqi ?? 0;
  const aqiInfo = getAqiInfo(aqi);

  return (
    <View style={styles.card}>
      {/* ── Header ── */}
      <Text style={styles.cardTitle}>Air Quality</Text>

      {/* ── AQI hero ── */}
      <View style={[styles.aqiHero, { borderColor: aqiInfo.color }]}>
        {/* [styles.aqiHero, { borderColor: aqiInfo.color }]
            The array merges styles. The second object overrides
            only borderColor dynamically based on AQI level.
            This is how you do dynamic styles in RN — no className, no CSS vars. */}
        <Text style={styles.aqiEmoji}>{aqiInfo.emoji}</Text>
        <View>
          <Text style={[styles.aqiValue, { color: aqiInfo.color }]}>
            AQI {aqi}
          </Text>
          <Text style={[styles.aqiLabel, { color: aqiInfo.color }]}>
            {aqiInfo.label}
          </Text>
        </View>
      </View>

      {/* ── Pollutants grid ── */}
      <View style={styles.grid}>
        {/* flexWrap: 'wrap' + width: '48%' on each child
            creates a 2-column grid. This is the standard RN
            pattern to replace CSS Grid. */}
        <PollutantItem label="PM2.5" value={current?.pm2_5} unit="µg/m³ " />
        <PollutantItem label="PM10" value={current?.pm10} unit="µg/m³ " />
        <PollutantItem
          label="CO"
          value={current?.carbon_monoxide}
          unit="µg/m³ "
        />
        <PollutantItem
          label="CO₂"
          value={current?.carbon_dioxide}
          unit="ppm "
        />
        <PollutantItem
          label="NO₂"
          value={current?.nitrogen_dioxide}
          unit="µg/m³ "
        />
        <PollutantItem
          label="SO₂"
          value={current?.sulphur_dioxide}
          unit="µg/m³ "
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
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  cardTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.brandTextPrimary,
    marginBottom: SPACING.md,
  },
  aqiHero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 2,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  aqiEmoji: { fontSize: 36 },
  aqiValue: {
    fontSize: 28,
    fontWeight: '800',
  },
  aqiLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    marginTop: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // flexWrap: 'wrap' allows children to wrap to the next line
    // when they exceed the container width.
    // Combined with width: '48%' on children, creates a 2-column grid.
    justifyContent: 'space-between',
    // space-between adds the gap between the two columns.
  },
});

export default AirQualitySection;
