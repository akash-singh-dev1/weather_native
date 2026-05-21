// src/components/hourly/charts/TemperatureChart.js
// Area chart showing 24-hour temperature trend.
// Respects °C / °F toggle from TemperatureUnitContext.

import { LineChart } from 'react-native-gifted-charts';
// LineChart from gifted-charts renders both line and area charts.
// Pass the 'areaChart' prop to fill the area under the line.

import { useTemperatureUnit } from '../../../context/TemperatureUnitContext';
import { COLORS } from '../../../theme';
import ChartContainer from './ChartContainer';
import { getYAxisMax, getYAxisMin, makeChartData } from './chartHelpers';
import CustomTooltip from './CustomTooltip';

const CHART_COLOR = '#f97316'; // orange — fits temperature visually

const TemperatureChart = ({ hourly }) => {
  const { isCelsius } = useTemperatureUnit();
  // Re-renders automatically when user toggles °C/°F in header.
  if (!hourly?.time || !hourly?.temperature_2m) return null;

  // Convert temperatures if needed before building chart data.
  const convertTemp = c =>
    isCelsius
      ? Math.round(c * 10) / 10
      : Math.round(((c * 9) / 5 + 32) * 10) / 10;
  // Keep one decimal place for chart values.

  const data = makeChartData(
    hourly.time,
    hourly.temperature_2m,
    1,
    convertTemp, // apply unit conversion to each value
  );

  const unit = isCelsius ? '°C' : '°F';
  const maxVal = getYAxisMax(data.map(d => d.value));
  const minVal = getYAxisMin(data.map(d => d.value));

  return (
    <ChartContainer title="🌡️ Temperature" subtitle={`24-hour trend · ${unit}`}>
      <LineChart
        data={data}
        // ── Chart type ──
        areaChart
        // areaChart fills the area under the line with a gradient.
        // Without this prop it renders as a plain line chart.

        curved
        // curved uses bezier curves between data points.
        // Makes the line smooth instead of angular.
        // Equivalent to interpolation="monotoneX" in recharts.

        // ── Dimensions ──
        height={200}
        // height is the chart plotting area height (not including x-axis labels).

        // ── Line styling ──
        color={CHART_COLOR}
        thickness={2}
        // thickness = line stroke width in dp.

        // ── Area fill gradient ──
        startFillColor={CHART_COLOR}
        endFillColor={CHART_COLOR}
        startOpacity={0.35}
        endOpacity={0.02}
        // The fill gradient goes from startOpacity at the top
        // to endOpacity at the bottom of the filled area.
        // Creates a fade-out effect like recharts' fillOpacity gradient.

        // ── Data points ──

        // hideDataPoints removes the circle markers at each data point.
        // Cleaner look for dense 24-point charts.

        // ── Y axis ──
        maxValue={maxVal}
        // yAxisOffset shifts the y-axis minimum.
        // Without this, the chart starts at 0, wasting space
        // when temperature never goes below 20°C.

        noOfSections={4}
        // Divides the y-axis into 4 equal sections.
        // gifted-charts calculates the label values automatically.

        yAxisTextStyle={{ color: COLORS.brandTextSecondary, fontSize: 10 }}
        // Style for the y-axis value labels.

        yAxisLabelSuffix={unit}
        // Appends the unit string to every y-axis label.
        // Shows "23°C", "30°C" etc on the y-axis.

        // ── X axis ──
        xAxisLabelTextStyle={{
          color: COLORS.brandTextSecondary,
          fontSize: 10,
        }}
        // ── Grid ──
        rulesColor={COLORS.cardBorder}
        // rulesColor = color of horizontal grid lines.

        rulesType="solid"
        // 'solid' | 'dashed' — grid line style.

        // ── Tooltip on press ──
        focusEnabled
        unFocusOnPressOut={false}
        showDataPointOnFocus
        showDataPointLabelOnFocus
        focusedDataPointColor={CHART_COLOR}
        focusedDataPointRadius={6}
        dataPointLabelComponent={dataItem => (
          <CustomTooltip dataItem={dataItem} unit={unit} />
        )}
        dataPointsRadius={3}
        dataPointsColor={CHART_COLOR}
        textColor={COLORS.brandTextPrimary}
        textFontSize={11}
        // Style for the focused value text.
        isAnimated
        showValuesAsDataPointsText
        animateOnDataChange
      />
    </ChartContainer>
  );
};

// Add to your chart props

export default TemperatureChart;
