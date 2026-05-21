import { BarChart } from 'react-native-gifted-charts';
import { COLORS } from '../../../theme';
import ChartContainer, { CHART_WIDTH } from './ChartContainer';
import { getYAxisMax, makeChartData } from './chartHelpers';
import CustomTooltip from './CustomTooltip';

// UV index risk color mapping (WHO standard scale)
const getUVColor = uv => {
  if (uv <= 0) return '#e2e8f0'; // grey — no UV (night)
  if (uv <= 2) return '#22c55e'; // green — low
  if (uv <= 5) return '#eab308'; // yellow — moderate
  if (uv <= 7) return '#f97316'; // orange — high
  if (uv <= 10) return '#ef4444'; // red — very high
  return '#8b5cf6'; // purple — extreme
};

const UVIndexChart = ({ hourly }) => {
  if (!hourly?.time || !hourly?.uv_index) return null;

  const data = makeChartData(hourly.time, hourly.uv_index, 1).map(item => ({
    ...item,
    value: Math.round(item.value * 100) / 100,
    // Round to 2 decimal places for cleaner display.
    frontColor: getUVColor(item.value),
    // Each bar gets its own color based on UV risk level.
  }));
  const maxVal = getYAxisMax(data.map(d => d.value));

  return (
    <ChartContainer
      title="☀️ UV Index"
      subtitle="Low ≤2 · Moderate ≤5 · High ≤7 · Very High ≤10 · Extreme >10"
    >
      <BarChart
        data={data}
        width={CHART_WIDTH}
        height={200}
        barWidth={10}
        spacing={20}
        maxValue={maxVal}
        // UV index scale tops out at ~11+ for extreme.
        // Hardcode 12 for a consistent scale.
        noOfSections={4}
        yAxisTextStyle={{
          color: COLORS.brandTextSecondary,
          fontSize: 10,
          width: 20,
        }}
        xAxisLabelTextStyle={{ color: COLORS.brandTextSecondary, fontSize: 10 }}
        rulesColor={COLORS.cardBorder}
        rulesType="solid"
        focusEnabled
        isAnimated
        renderTooltip={dataItem => (
          <CustomTooltip dataItem={dataItem} unit={''} />
        )}
        leftShiftForTooltip={30}
      />
    </ChartContainer>
  );
};

export default UVIndexChart;
