import React, { useEffect, useRef } from 'react';
import { View, ScrollView, PanResponder, StyleSheet } from 'react-native';
import Cell, { CELL_WIDTH, CELL_HEIGHT } from './Cell';
import { COLORS } from '../constants/theme';
import { getDisplayValue } from '../utils/formulas';

function colLetter(index) {
  // 0 -> A, 1 -> B ... 25 -> Z, 26 -> AA ...
  let n = index;
  let letters = '';
  do {
    letters = String.fromCharCode((n % 26) + 65) + letters;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return letters;
}

// Column header cell with a drag handle on its right edge to resize the
// whole column, like dragging a column border in Excel.
function ResizableColumnHeader({ label, width, height, onResize }) {
  const widthRef = useRef(width);
  const startWidthRef = useRef(width);
  useEffect(() => {
    widthRef.current = width;
  }, [width]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (evt, gestureState) => Math.abs(gestureState.dx) > 2,
      onPanResponderGrant: () => {
        startWidthRef.current = widthRef.current;
      },
      onPanResponderMove: (evt, gestureState) => {
        const newWidth = Math.max(50, Math.round(startWidthRef.current + gestureState.dx));
        onResize(newWidth);
      },
    })
  ).current;

  return (
    <View style={{ width, height }}>
      <Cell rawValue={label} isHeader editable={false} width={width} height={height} />
      <View {...panResponder.panHandlers} style={styles.colHandle} />
    </View>
  );
}

// Row label cell with a drag handle on its bottom edge to resize the row.
function ResizableRowLabel({ label, width, height, onResize }) {
  const heightRef = useRef(height);
  const startHeightRef = useRef(height);
  useEffect(() => {
    heightRef.current = height;
  }, [height]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (evt, gestureState) => Math.abs(gestureState.dy) > 2,
      onPanResponderGrant: () => {
        startHeightRef.current = heightRef.current;
      },
      onPanResponderMove: (evt, gestureState) => {
        const newHeight = Math.max(28, Math.round(startHeightRef.current + gestureState.dy));
        onResize(newHeight);
      },
    })
  ).current;

  return (
    <View style={{ width, height }}>
      <Cell rawValue={label} isRowLabel editable={false} width={width} height={height} />
      <View {...panResponder.panHandlers} style={styles.rowHandle} />
    </View>
  );
}

export default function SpreadsheetGrid({
  rows,
  cols,
  cells,
  cellStyles = {},
  selectedCell,
  onCellChange,
  onSelectCell,
  colWidth, // (c) => number
  rowHeight, // (r) => number
  onColResize, // (c, newWidth) => void
  onRowResize, // (r, newHeight) => void
  zoom = 1,
  maxHeight = 460,
}) {
  const getColWidth = colWidth || (() => Math.round(CELL_WIDTH * zoom));
  const getRowHeight = rowHeight || (() => Math.round(CELL_HEIGHT * zoom));
  const headerWidth = Math.max(40, Math.round(CELL_HEIGHT * zoom));

  return (
    <View style={styles.wrapper}>
      <ScrollView horizontal showsHorizontalScrollIndicator={true}>
        <View>
          {/* Column header row */}
          <View style={styles.row}>
            <View style={[styles.corner, { width: headerWidth, height: Math.round(CELL_HEIGHT * zoom) }]} />
            {Array.from({ length: cols }).map((_, c) => (
              <ResizableColumnHeader
                key={`col-${c}`}
                label={colLetter(c)}
                width={getColWidth(c)}
                height={Math.round(CELL_HEIGHT * zoom)}
                onResize={(w) => onColResize && onColResize(c, w)}
              />
            ))}
          </View>

          {/* Data rows */}
          <ScrollView style={{ maxHeight }} showsVerticalScrollIndicator={true} nestedScrollEnabled>
            {Array.from({ length: rows }).map((_, r) => (
              <View key={`row-${r}`} style={styles.row}>
                <ResizableRowLabel
                  label={String(r + 1)}
                  width={headerWidth}
                  height={getRowHeight(r)}
                  onResize={(h) => onRowResize && onRowResize(r, h)}
                />
                {Array.from({ length: cols }).map((_, c) => {
                  const key = `${r}_${c}`;
                  const raw = cells[key] || '';
                  const isSelected =
                    selectedCell && selectedCell.row === r && selectedCell.col === c;
                  return (
                    <Cell
                      key={key}
                      rawValue={raw}
                      displayValue={getDisplayValue(raw, cells)}
                      onChangeText={(text) => onCellChange(r, c, text)}
                      onSelect={() => onSelectCell && onSelectCell(r, c)}
                      isSelected={isSelected}
                      cellStyle={cellStyles[key]}
                      width={getColWidth(c)}
                      height={getRowHeight(r)}
                    />
                  );
                })}
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  corner: {
    backgroundColor: COLORS.headerCell,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  colHandle: {
    position: 'absolute',
    right: -6,
    top: 0,
    bottom: 0,
    width: 12,
  },
  rowHandle: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -6,
    height: 12,
  },
});
