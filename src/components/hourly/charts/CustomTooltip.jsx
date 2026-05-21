import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../../theme';

const CustomTooltip = ({ dataItem, unit }) => {
  return (
    <View style={styles.tooltipContainer}>
      <Text style={styles.tooltipValue}>
        {dataItem?.value}
        {unit}
      </Text>

      <Text style={styles.tooltipUnit}>{dataItem?.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tooltipContainer: {
    height: 70,
    width: 100,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    elevation: 4,
    marginBottom: 10,
  },
  tooltipValue: {
    color: COLORS.brandTextPrimary,
    fontSize: 12.5,
    fontWeight: '700',
  },
  tooltipUnit: {
    color: COLORS.brandTextSecondary,
    fontSize: 12,
  },
});

export default CustomTooltip;
