import React, { useState } from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const CELL_WIDTH = 110;
const CELL_HEIGHT = 44;

export default function Cell({
  rawValue = '',
  displayValue,
  onChangeText,
  isHeader,
  isRowLabel,
  editable = true,
  isSelected = false,
  onSelect,
  cellStyle,
  width = CELL_WIDTH,
  height = CELL_HEIGHT,
}) {
  const [focused, setFocused] = useState(false);
  const style = cellStyle || {};

  const shownValue = focused ? rawValue : displayValue != null ? displayValue : rawValue;

  return (
    <TextInput
      value={shownValue}
      onChangeText={onChangeText}
      onFocus={() => {
        setFocused(true);
        onSelect && onSelect();
      }}
      onBlur={() => setFocused(false)}
      editable={editable && !isRowLabel}
      style={[
        styles.cell,
        { width, height },
        isHeader && styles.headerCell,
        isRowLabel && styles.rowLabelCell,
        isSelected && styles.selectedCell,
        !isHeader && !isRowLabel && {
          backgroundColor: style.bgColor || COLORS.surface,
          color: style.textColor || COLORS.text,
          fontWeight: style.bold ? '800' : '400',
          fontStyle: style.italic ? 'italic' : 'normal',
          textAlign: style.align || 'left',
          fontSize: style.fontSize || 14,
        },
      ]}
      placeholder=""
      placeholderTextColor={COLORS.textMuted}
      multiline={false}
    />
  );
}

const styles = StyleSheet.create({
  cell: {
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    fontSize: 14,
    color: COLORS.text,
    backgroundColor: COLORS.surface,
  },
  headerCell: {
    backgroundColor: COLORS.headerCell,
    fontWeight: '700',
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  rowLabelCell: {
    backgroundColor: COLORS.headerCell,
    fontWeight: '700',
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  selectedCell: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
});

export { CELL_WIDTH, CELL_HEIGHT };
