// src/components/hourly/charts/chartHelpers.js
// Pure utility functions shared across all chart components.
// Transforms raw API arrays into the { value, label } format
// that react-native-gifted-charts expects.

// ── Time label extractor ────────────────────────────────────────────────────
// Input:  "2026-05-20T14:00"
// Output: "14h"
export const extractHourLabel = timeString => {
  // timeString.split('T') → ['2026-05-20', '14:00']
  // [1] → '14:00'
  // .split(':') → ['14', '00']
  // [0] → '14'
  return timeString.split('T')[1].split(':')[0] + 'h';
};

// ── Main data transformer ────────────────────────────────────────────────────
// Converts parallel arrays (times[], values[]) into gifted-charts format.
//
// gifted-charts expects: [{ value: number, label: string }, ...]
// label: shown on x-axis below each bar/point.
//        We show hour label every `labelEvery` entries to avoid crowding.
//        Empty string '' = no label shown for that point.
//
// Parameters:
//   times      → string[]  — the hourly.time array from API
//   values     → number[]  — any hourly data array (temp, humidity, etc.)
//   labelEvery → number    — show x-axis label every N hours (default 3)
//   transform  → function  — optional value transformer (e.g. unit conversion)

export const makeChartData = (
  times, //x-axis
  values, //y-axix
  labelEvery = 1,
  transform = v => v,
) => {
  return times.map((timeStr, index) => ({
    value: transform(values[index] ?? 0), //x-axis
    // transform allows injecting C→F conversion or m→km conversion.
    // ?? 0 protects against null/undefined values in the API response.

    label: index % labelEvery === 0 ? extractHourLabel(timeStr) : '', //y-axis
    // Show label at index (every 1 hours).
  }));
};

// ── Y-axis range calculator ──────────────────────────────────────────────────
// gifted-charts needs maxValue to scale the y-axis correctly.
// We add 10% headroom above the actual max so data points
// don't touch the top of the chart.

export const getYAxisMax = (values, headroom = 1.1) => {
  const max = Math.max(...values);
  const rounded = Math.ceil(max * headroom);
  // Round up to the nearest 5 for cleaner y-axis labels.
  return Math.ceil(rounded / 5) * 5;
};

export const getYAxisMin = values => {
  const min = Math.min(...values);
  // Floor to the nearest 5.
  return Math.floor(min / 5) * 5;
};
