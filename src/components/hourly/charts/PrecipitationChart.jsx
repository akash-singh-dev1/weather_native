// src/components/hourly/charts/PrecipitationChart.js
// Bar chart — precipitation is discrete per-hour amounts, bars suit it better.

import { BarChart } from 'react-native-gifted-charts';
// BarChart renders vertical bars. Each { value, label } becomes one bar.

import { COLORS } from '../../../theme';
import ChartContainer, { CHART_WIDTH } from './ChartContainer';
import { getYAxisMax, makeChartData } from './chartHelpers';
import CustomTooltip from './CustomTooltip';

const HAS_RAIN_COLOR = '#3b82f6';
const NO_RAIN_COLOR = '#bfdbfe'; // lighter blue for zero bars

const PrecipitationChart = ({ hourly }) => {
  if (!hourly?.time || !hourly?.precipitation) return null;

  // For precipitation, color each bar individually:
  // bars with actual rain are darker blue, zero bars are light blue.
  const data = makeChartData(hourly.time, hourly.precipitation, 1).map(
    item => ({
      ...item,
      frontColor: item.value > 0 ? HAS_RAIN_COLOR : NO_RAIN_COLOR,
      // frontColor overrides the bar color per-bar in gifted-charts.
      // This lets you highlight bars that actually have rain.
    }),
  );

  const maxVal = Math.max(getYAxisMax(hourly.precipitation), 1);
  // Math.max(..., 1) ensures the chart always has a visible scale
  // even when all precipitation values are 0 (like today's data).

  return (
    <ChartContainer title="🌧️ Precipitation" subtitle="Hourly rainfall · mm">
      <BarChart
        data={data}
        width={CHART_WIDTH}
        height={200}
        minHeight={2}
        barWidth={10}
        // barWidth: width of each individual bar in dp.

        spacing={20}
        // spacing: gap between adjacent bars in dp.
        // Total width per bar = barWidth + spacing = 16dp × 24 bars = 384dp.

        maxValue={maxVal}
        noOfSections={4}
        yAxisLabelSuffix=" mm"
        yAxisTextStyle={{ color: COLORS.brandTextSecondary, fontSize: 10 }}
        xAxisLabelTextStyle={{ color: COLORS.brandTextSecondary, fontSize: 10 }}
        rulesColor={COLORS.cardBorder}
        rulesType="solid"
        hideRules={false}
        // Show horizontal grid rules behind bars for readability.

        showValuesAsTopLabel={false}
        // Don't show value numbers above every bar — too cluttered.
        // focusEnabled below handles on-tap value display instead.

        focusEnabled
        // Tapping a bar highlights it and can show its value.
        isAnimated
        renderTooltip={dataItem => (
          <CustomTooltip dataItem={dataItem} unit={'mm'} />
        )}
        leftShiftForTooltip={30}
      />
    </ChartContainer>
  );
};

export default PrecipitationChart;
