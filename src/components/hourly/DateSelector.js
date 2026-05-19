// src/components/hourly/DateSelector.js

import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../theme';

// ── Fix 1: always format using LOCAL time getters ─────────────────────────
const formatDateToString = date => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDateDisplay = date => {
  const todayStr = formatDateToString(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = formatDateToString(yesterdayDate);
  const selectedStr = formatDateToString(date);

  if (selectedStr === todayStr) return 'Today';
  if (selectedStr === yesterdayStr) return 'Yesterday';

  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

//this component take the state and the state setter function from the parents.
const DateSelector = ({ selectedDate, onDateChange }) => {
  const [showPicker, setShowPicker] = useState(false);

  // ── Fix 2: parse date string as LOCAL time, not UTC ───────────────────
  const [y, m, d] = selectedDate.split('-').map(Number);
  const dateObject = new Date(y, m - 1, d);
  // new Date(year, monthIndex, day) = LOCAL midnight.
  // new Date('YYYY-MM-DD') = UTC midnight (wrong on some timezones).

  const maxDate = new Date();
  const minDate = new Date();
  minDate.setDate(minDate.getDate() - 7);

  // ── Fix 3: defensive event.type check ────────────────────────────────
  const handleDateChange = (_, selected) => {
    console.log('this is new selected date:', `${selected.toString()}`);
    setShowPicker(false);

    if (selected) {
      const newDateStr = formatDateToString(selected);
      console.log('📅 New date string:', newDateStr);
      onDateChange(newDateStr);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setShowPicker(true)}
        style={({ pressed }) => [
          styles.dateBtn,
          pressed && styles.dateBtnPressed,
        ]}
      >
        <Text style={styles.calendarIcon}>📅</Text>
        <View style={styles.dateTextGroup}>
          <Text style={styles.dateLabel}>Showing forecast for</Text>
          <Text style={styles.dateValue}>{formatDateDisplay(dateObject)}</Text>
        </View>
        <Text style={styles.chevron}>▶️</Text>
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={dateObject}
          mode="date"
          display="default"
          onValueChange={handleDateChange}
          maximumDate={maxDate}
          minimumDate={minDate}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  dateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    elevation: 1,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  dateBtnPressed: { opacity: 0.8 },
  calendarIcon: { fontSize: 22 },
  dateTextGroup: { flex: 1 },
  dateLabel: {
    fontSize: 11,
    color: COLORS.brandTextSecondary,
    fontWeight: '500',
  },
  dateValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.brandTextPrimary,
    fontWeight: '700',
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    color: COLORS.brandTextSecondary,
  },
});

export default DateSelector;
