// Reusable card wrapper for every chart.
// Renders the chart title, optional subtitle, and scrollable chart area.
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../../theme';

// Dimensions.get('window') returns the screen's width and height in dp.
// 'window' = the app's usable area (excludes status bar on some Android versions).
// 'screen' = the full physical screen including status bar.
// Always use 'window' for layout calculations.
export const SCREEN_WIDTH = Dimensions.get('window').width;

// Chart plotting area width:
// Screen width minus horizontal padding from:
//   - ScrollView padding: SPACING.lg (24) × 2 = 48
//   - Card padding: SPACING.lg (24) × 2 = 48
//   Total subtracted: 96dp
// gifted-charts 'width' prop = the data plotting area only (y-axis labels are extra).
// We subtract a bit more (16) to give the y-axis labels comfortable room.
export const CHART_WIDTH = SCREEN_WIDTH;

const ChartContainer = ({ title, subtitle, children }) => {
  return (
    <View style={styles.card}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {/* ── Horizontally scrollable chart area ── */}
      <ScrollView
        horizontal
        // horizontal prop makes ScrollView scroll left-right instead of up-down.
        // This lets the chart extend beyond screen width if needed.
        // For 24-hour charts with tight labels, horizontal scroll is cleaner
        // than cramming everything into screen width.

        showsHorizontalScrollIndicator={false}
        // Hide the horizontal scrollbar track for a cleaner look.

        contentContainerStyle={styles.chartScroll}
      >
        {children}
        {/* The actual chart component (LineChart, BarChart etc) goes here */}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  header: {
    marginBottom: SPACING.md,
    gap: SPACING.xs,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.brandTextPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.brandTextSecondary,
    fontWeight: '500',
  },
  chartScroll: {
    paddingRight: SPACING.md,
    // Right padding so the last data point isn't flush against the edge.
    alignItems: 'flex-end',
    // Aligns the chart to the bottom of the ScrollView content area.
    // This is important for gifted-charts — without it the chart
    // may not align correctly with y-axis labels.
  },
});

export default ChartContainer;
