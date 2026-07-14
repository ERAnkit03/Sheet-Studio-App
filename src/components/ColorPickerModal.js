import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Pressable, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';

const SWATCHES = [
  '#FFFFFF', '#F8FAFC', '#E2E8F0', '#94A3B8', '#0F172A',
  '#FEE2E2', '#F43F5E', '#7F1D1D',
  '#FFEDD5', '#F59E0B', '#7C2D12',
  '#FEF9C3', '#EAB308', '#713F12',
  '#DCFCE7', '#10B981', '#14532D',
  '#DBEAFE', '#3B82F6', '#1E3A8A',
  '#EDE9FE', '#6366F1', '#312E81',
  '#FCE7F3', '#EC4899', '#831843',
];

export default function ColorPickerModal({ visible, title = 'Pick a color', onClose, onSelect }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={20} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={SWATCHES}
            numColumns={5}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.grid}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.swatch, { backgroundColor: item }]}
                onPress={() => onSelect(item)}
              />
            )}
          />
          <TouchableOpacity style={styles.clearBtn} onPress={() => onSelect(null)}>
            <Text style={styles.clearText}>Clear color</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 20,
    ...SHADOW.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  grid: {
    gap: 10,
  },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 10,
    margin: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  clearBtn: {
    marginTop: 10,
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  clearText: {
    color: COLORS.textMuted,
    fontWeight: '700',
  },
});
