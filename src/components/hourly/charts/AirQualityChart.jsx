// src/components/hourly/charts/AirQualityChart.js
// Shows hourly AQI trend + individual pollutant tabs.

import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../../theme';
import ChartContainer from './ChartContainer';
import { getYAxisMax, getYAxisMin, makeChartData } from './chartHelpers';
import CustomTooltip from './CustomTooltip';

// Each pollutant tab has its own color and data key.
const POLLUTANTS = [
  { key: 'european_aqi', label: 'AQI', color: '#3b82f6', unit: 'EAQI' },
  { key: 'pm2_5', label: 'PM2.5', color: '#f97316', unit: 'μg/m³' },
  { key: 'pm10', label: 'PM10', color: '#ef4444', unit: 'μg/m³' },
  { key: 'nitrogen_dioxide', label: 'NO₂', color: '#8b5cf6', unit: 'μg/m³' },
];

const AirQualityChart = ({ hourly }) => {
  // hourly here is aqiData.hourly — the hourly object from air quality API.

  const [activeTab, setActiveTab] = useState(0);
  // activeTab: index into POLLUTANTS array.
  // Controls which pollutant is currently displayed.
  const { width } = useWindowDimensions();

  const singleVw = width / 100;
  if (!hourly?.time) return null;

  const active = POLLUTANTS[activeTab];
  const values = hourly[active.key] ?? [];
  // hourly['european_aqi'] | hourly['pm2_5'] etc.
  // Dynamic property access using bracket notation.

  const data = makeChartData(hourly.time, values, 1);
  const maxVal = getYAxisMax(values);
  const minVal = getYAxisMin(values);

  return (
    <ChartContainer
      title="🌫️ Air Quality Trend"
      subtitle="Hourly pollutant levels"
    >
      <View style={styles.masterContainer}>
        {/* ── Pollutant selector tabs ── */}
        <View style={styles.tabs}>
          {POLLUTANTS.map((p, index) => (
            <Pressable
              key={p.key}
              onPress={() => setActiveTab(index)}
              style={[
                styles.tab,
                activeTab === index && {
                  backgroundColor: p.color,
                  // Active tab gets the pollutant's color as background.
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === index && styles.tabTextActive,
                ]}
              >
                {p.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* ── Chart ── */}
        <LineChart
          data={data}
          areaChart
          curved
          height={200}
          color={active.color}
          // Dynamically use the active pollutant's color.
          thickness={2}
          startFillColor={active.color}
          endFillColor={active.color}
          startOpacity={0.3}
          endOpacity={0.02}
          maxValue={maxVal}
          noOfSections={4}
          yAxisTextStyle={{
            color: COLORS.brandTextSecondary,
            fontSize: 10,
            width: 20,
          }}
          xAxisLabelTextStyle={{
            color: COLORS.brandTextSecondary,
            fontSize: 10,
          }}
          rulesColor={COLORS.cardBorder}
          rulesType="solid"
          focusEnabled
          unFocusOnPressOut={false}
          showDataPointOnFocus
          showDataPointLabelOnFocus
          focusedDataPointRadius={6}
          dataPointLabelComponent={dataItem => (
            <CustomTooltip
              dataItem={dataItem}
              unit={POLLUTANTS[activeTab]?.unit}
            />
          )}
          dataPointsRadius={3}
          textColor={COLORS.brandTextPrimary}
          textFontSize={11}
          // Style for the focused value text.
          isAnimated
          showValuesAsDataPointsText
          animateOnDataChange
          showTextOnFocus
        />

        {/* ── Current value summary ── */}
        <View
          style={[
            styles.summary,
            { borderColor: active.color, width: singleVw * 75 },
          ]}
        >
          <Text style={styles.summaryLabel}>Current {active.label}</Text>
          <Text style={[styles.summaryValue, { color: active.color }]}>
            {values[new Date().getHours()]?.toFixed(1) ?? '--'}{' '}
            <Text style={styles.summaryUnit}>{active.unit}</Text>
          </Text>
          {/* new Date().getHours() returns the current hour (0-23).
            This indexes into the hourly array to get the current hour's value.
            Since the API returns hourly data indexed by hour of day,
            index === hour of day. */}
        </View>
      </View>
    </ChartContainer>
  );
};

const styles = StyleSheet.create({
  masterContainer: {
    width: '100%',
  },
  tabs: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
    flexWrap: 'wrap',
  },
  tab: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    backgroundColor: COLORS.brandBg,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.brandTextSecondary,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  summary: {
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    backgroundColor: COLORS.brandBg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextSecondary,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  summaryUnit: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default AirQualityChart;
