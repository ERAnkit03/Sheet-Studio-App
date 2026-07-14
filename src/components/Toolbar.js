import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';

function ToolButton({ icon, label, onPress, tone = 'default', active = false }) {
  const toneStyle =
    tone === 'primary' ? styles.btnPrimary : tone === 'danger' ? styles.btnDanger : styles.btnDefault;
  const textTone =
    tone === 'primary' || tone === 'danger' ? styles.btnTextLight : styles.btnTextDark;
  return (
    <TouchableOpacity
      style={[styles.btn, toneStyle, active && styles.btnActive]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={16}
          color={tone === 'primary' || tone === 'danger' ? COLORS.textInverse : COLORS.primaryDark}
        />
      )}
      <Text style={[styles.btnText, textTone]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function Toolbar({
  onAddRow,
  onAddCol,
  onRemoveRow,
  onRemoveCol,
  onSave,
  onExport,
  onOpenSheets,
  onNewSheet,
  onToggleBold,
  onToggleItalic,
  onCycleAlign,
  onFillColor,
  onTextColor,
  onZoomIn,
  onZoomOut,
  onAutoFit,
  activeStyle = {},
}) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <ToolButton icon="add-outline" label="Row" onPress={onAddRow} />
        <ToolButton icon="remove-outline" label="Row" onPress={onRemoveRow} />
        <ToolButton icon="add-outline" label="Col" onPress={onAddCol} />
        <ToolButton icon="remove-outline" label="Col" onPress={onRemoveCol} />
      </View>

      <View style={styles.row}>
        <ToolButton label="B" onPress={onToggleBold} active={activeStyle.bold} />
        <ToolButton label="I" onPress={onToggleItalic} active={activeStyle.italic} />
        <ToolButton icon="reorder-three-outline" label={activeStyle.align || 'left'} onPress={onCycleAlign} />
        <ToolButton icon="color-fill-outline" label="Fill" onPress={onFillColor} />
        <ToolButton icon="text-outline" label="Text" onPress={onTextColor} />
      </View>

      <View style={styles.row}>
        <ToolButton icon="remove-circle-outline" label="Zoom-" onPress={onZoomOut} />
        <ToolButton icon="add-circle-outline" label="Zoom+" onPress={onZoomIn} />
        <ToolButton icon="resize-outline" label="Auto Fit" onPress={onAutoFit} />
      </View>

      <View style={styles.row}>
        <ToolButton icon="folder-open-outline" label="Sheets" onPress={onOpenSheets} />
        <ToolButton icon="document-outline" label="New" onPress={onNewSheet} />
      </View>

      <View style={styles.row}>
        <ToolButton icon="save-outline" label="Save" tone="primary" onPress={onSave} />
        <ToolButton icon="image-outline" label="Export JPG" tone="danger" onPress={onExport} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: RADIUS.pill,
    flexGrow: 1,
    justifyContent: 'center',
    ...SHADOW.soft,
  },
  btnDefault: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnActive: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
  },
  btnDanger: {
    backgroundColor: COLORS.accent,
  },
  btnText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  btnTextDark: {
    color: COLORS.primaryDark,
  },
  btnTextLight: {
    color: COLORS.textInverse,
  },
});
