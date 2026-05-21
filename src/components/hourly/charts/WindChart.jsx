import { LineChart } from 'react-native-gifted-charts';
import { COLORS } from '../../../theme';
import ChartContainer from './ChartContainer';
import { getYAxisMax, getYAxisMin, makeChartData } from './chartHelpers';
import CustomTooltip from './CustomTooltip';

const CHART_COLOR = '#8b5cf6'; // purple

const WindChart = ({ hourly }) => {
  if (!hourly?.time || !hourly?.wind_speed_10m) return null;

  const data = makeChartData(hourly.time, hourly.wind_speed_10m, 1);
  const maxVal = getYAxisMax(hourly.wind_speed_10m);
  //   console.log('windchart max value', maxVal);
  const minVal = getYAxisMin(hourly.wind_speed_10m);

  return (
    <ChartContainer title="💨 Wind Speed" subtitle="10m height · km/h">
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
        noOfSections={4}
        yAxisTextStyle={{
          color: COLORS.brandTextSecondary,
          fontSize: 10,
          width: 20,
        }}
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
          <CustomTooltip dataItem={dataItem} unit={'km/h'} />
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

export default WindChart;
