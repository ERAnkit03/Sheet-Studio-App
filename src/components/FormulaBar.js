import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';
import { colIndexToLetter } from '../utils/formulas';

export default function FormulaBar({ selectedCell, rawValue, onChangeText }) {
  const [text, setText] = useState(rawValue || '');

  useEffect(() => {
    setText(rawValue || '');
  }, [selectedCell, rawValue]);

  const ref = selectedCell
    ? `${colIndexToLetter(selectedCell.col)}${selectedCell.row + 1}`
    : '—';

  return (
    <View style={styles.wrapper}>
      <View style={styles.refBox}>
        <Text style={styles.refText}>{ref}</Text>
      </View>
      <Ionicons name="funnel-outline" size={14} color={COLORS.textMuted} style={{ marginHorizontal: 4 }} />
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={(t) => {
          setText(t);
          onChangeText && onChangeText(t);
        }}
        placeholder='Type a value or formula, e.g. =SUM(A1:A5)'
        placeholderTextColor={COLORS.textMuted}
        editable={!!selectedCell}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 10,
  },
  refBox: {
    minWidth: 36,
    paddingHorizontal: 6,
    paddingVertical: 4,
    backgroundColor: COLORS.headerCell,
    borderRadius: 6,
    alignItems: 'center',
  },
  refText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    paddingVertical: 2,
  },
});
