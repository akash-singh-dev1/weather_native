// src/components/hourly/charts/HumidityChart.js

import { LineChart } from 'react-native-gifted-charts';
import { COLORS } from '../../../theme';
import ChartContainer from './ChartContainer';
import { getYAxisMax, getYAxisMin, makeChartData } from './chartHelpers';
import CustomTooltip from './CustomTooltip';

const CHART_COLOR = '#3b82f6'; // blue — fits water/humidity visually

const HumidityChart = ({ hourly }) => {
  if (!hourly?.time || !hourly?.relative_humidity_2m) return null;

  const data = makeChartData(hourly.time, hourly.relative_humidity_2m, 1);

  const maxVal = getYAxisMax(data.map(d => d.value));

  const minVal = getYAxisMin(data.map(d => d.value));

  return (
    <ChartContainer title="💧 Humidity" subtitle="Relative humidity · %">
      <LineChart
        data={data}
        areaChart
        curved
        height={200}
        color={CHART_COLOR}
        thickness={2}
        startFillColor={CHART_COLOR}
        endFillColor={CHART_COLOR}
        startOpacity={0.3}
        endOpacity={0.02}
        maxValue={maxVal}
        // Humidity is always 0-100%, so hardcode max instead of calculating.

        noOfSections={4}
        yAxisLabelSuffix="%"
        yAxisTextStyle={{ color: COLORS.brandTextSecondary, fontSize: 10 }}
        xAxisLabelTextStyle={{ color: COLORS.brandTextSecondary, fontSize: 10 }}
        rulesColor={COLORS.cardBorder}
        rulesType="solid"
        // ── Tooltip on press ──
        focusEnabled
        unFocusOnPressOut={false}
        showDataPointOnFocus
        showDataPointLabelOnFocus
        focusedDataPointColor={CHART_COLOR}
        focusedDataPointRadius={6}
        dataPointLabelComponent={dataItem => (
          <CustomTooltip dataItem={dataItem} unit={'%'} />
        )}
        dataPointsRadius={3}
        dataPointsColor={CHART_COLOR}
        textColor={COLORS.brandTextPrimary}
        textFontSize={11}
        // Style for the focused value text.
        isAnimated
        showValuesAsDataPointsText
        animateOnDataChange
        showTextOnFocus
      />
    </ChartContainer>
  );
};

export default HumidityChart;
