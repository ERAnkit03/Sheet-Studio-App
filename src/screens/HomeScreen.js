import React, { useRef, useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ViewShot, { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';

import SpreadsheetGrid from '../components/SpreadsheetGrid';
import Cell, { CELL_WIDTH, CELL_HEIGHT } from '../components/Cell';
import Toolbar from '../components/Toolbar';
import FormulaBar from '../components/FormulaBar';
import ColorPickerModal from '../components/ColorPickerModal';
import SheetListModal from '../components/SheetListModal';
import NamePromptModal from '../components/NamePromptModal';
import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import { listSheets, saveSheet, loadSheet, deleteSheet } from '../utils/storage';
import { computeAutoFitColWidths, computeAutoFitRowHeights } from '../utils/autofit';
import { getDisplayValue } from '../utils/formulas';

const DEFAULT_ROWS = 8;
const DEFAULT_COLS = 5;
const MAX_ROWS = 200;
const MAX_COLS = 52;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.15;
const ALIGN_ORDER = ['left', 'center', 'right'];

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

// Finds the smallest row/col count that still covers every cell the user
// actually typed something into, so export doesn't include a giant block
// of unused empty rows/columns — but blank cells *inside* that used range
// (e.g. a gap between two filled cells) are still included.
function getUsedRange(cells, totalRows, totalCols) {
  let maxRow = -1;
  let maxCol = -1;
  for (const key in cells) {
    if (!cells[key]) continue;
    const [r, c] = key.split('_').map(Number);
    if (r > maxRow) maxRow = r;
    if (c > maxCol) maxCol = c;
  }
  return {
    usedRows: Math.min(totalRows, Math.max(1, maxRow + 1)),
    usedCols: Math.min(totalCols, Math.max(1, maxCol + 1)),
  };
}

export default function HomeScreen() {
  const [sheetName, setSheetName] = useState('Untitled Sheet');
  const [rows, setRows] = useState(DEFAULT_ROWS);
  const [cols, setCols] = useState(DEFAULT_COLS);
  const [cells, setCells] = useState({});
  const [cellStyles, setCellStyles] = useState({});
  const [zoom, setZoom] = useState(1);
  const [colWidths, setColWidths] = useState({}); // manual overrides: { [col]: px }
  const [rowHeights, setRowHeights] = useState({}); // manual overrides: { [row]: px }
  const [selectedCell, setSelectedCell] = useState(null);
  const [dirty, setDirty] = useState(false);

  const [sheetsVisible, setSheetsVisible] = useState(false);
  const [sheetNames, setSheetNames] = useState([]);
  const [namePromptVisible, setNamePromptVisible] = useState(false);
  const [namePromptMode, setNamePromptMode] = useState('save'); // 'save' | 'new'
  const [colorPicker, setColorPicker] = useState({ visible: false, mode: 'fill' });

  const exportCaptureRef = useRef(null);

  const { usedRows, usedCols } = useMemo(
    () => getUsedRange(cells, rows, cols),
    [cells, rows, cols]
  );

  const selectedKey = selectedCell ? `${selectedCell.row}_${selectedCell.col}` : null;
  const activeStyle = selectedKey ? cellStyles[selectedKey] || {} : {};

  // Excel-style "AutoFit": ideal width/height based on the longest content
  // currently in each column/row. Recomputed whenever content changes.
  const autoColWidths = useMemo(
    () => computeAutoFitColWidths(rows, cols, cells, cellStyles),
    [rows, cols, cells, cellStyles]
  );
  const autoRowHeights = useMemo(
    () => computeAutoFitRowHeights(rows, cols, cellStyles),
    [rows, cols, cellStyles]
  );

  // A manually dragged column/row keeps its exact size regardless of zoom;
  // everything else auto-fits to content and scales with zoom.
  const getColWidth = useCallback(
    (c) => colWidths[c] ?? Math.round((autoColWidths[c] || CELL_WIDTH) * zoom),
    [colWidths, autoColWidths, zoom]
  );
  const getRowHeight = useCallback(
    (r) => rowHeights[r] ?? Math.round((autoRowHeights[r] || CELL_HEIGHT) * zoom),
    [rowHeights, autoRowHeights, zoom]
  );

  const handleColResize = useCallback((c, newWidth) => {
    setDirty(true);
    setColWidths((prev) => ({ ...prev, [c]: Math.max(50, Math.round(newWidth)) }));
  }, []);
  const handleRowResize = useCallback((r, newHeight) => {
    setDirty(true);
    setRowHeights((prev) => ({ ...prev, [r]: Math.max(28, Math.round(newHeight)) }));
  }, []);
  const resetAutoFit = () => {
    setColWidths({});
    setRowHeights({});
    setDirty(true);
  };

  const onCellChange = useCallback((r, c, text) => {
    setDirty(true);
    setCells((prev) => ({ ...prev, [`${r}_${c}`]: text }));
  }, []);

  const onSelectCell = useCallback((r, c) => {
    setSelectedCell({ row: r, col: c });
  }, []);

  const onFormulaBarChange = (text) => {
    if (!selectedCell) return;
    onCellChange(selectedCell.row, selectedCell.col, text);
  };

  const addRow = () => rows < MAX_ROWS && (setRows((r) => r + 1), setDirty(true));
  const removeRow = () => rows > 1 && (setRows((r) => r - 1), setDirty(true));
  const addCol = () => cols < MAX_COLS && (setCols((c) => c + 1), setDirty(true));
  const removeCol = () => cols > 1 && (setCols((c) => c - 1), setDirty(true));

  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 100) / 100));
  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 100) / 100));

  const updateSelectedStyle = (patch) => {
    if (!selectedKey) return;
    setDirty(true);
    setCellStyles((prev) => ({
      ...prev,
      [selectedKey]: { ...(prev[selectedKey] || {}), ...patch },
    }));
  };

  const toggleBold = () => updateSelectedStyle({ bold: !activeStyle.bold });
  const toggleItalic = () => updateSelectedStyle({ italic: !activeStyle.italic });
  const cycleAlign = () => {
    const current = activeStyle.align || 'left';
    const next = ALIGN_ORDER[(ALIGN_ORDER.indexOf(current) + 1) % ALIGN_ORDER.length];
    updateSelectedStyle({ align: next });
  };

  const openFillColorPicker = () => {
    if (!selectedCell) {
      Alert.alert('Select a cell', 'Tap a cell first to change its fill color.');
      return;
    }
    setColorPicker({ visible: true, mode: 'fill' });
  };
  const openTextColorPicker = () => {
    if (!selectedCell) {
      Alert.alert('Select a cell', 'Tap a cell first to change its text color.');
      return;
    }
    setColorPicker({ visible: true, mode: 'text' });
  };
  const handleColorSelect = (color) => {
    if (colorPicker.mode === 'fill') {
      updateSelectedStyle({ bgColor: color || undefined });
    } else {
      updateSelectedStyle({ textColor: color || undefined });
    }
    setColorPicker({ visible: false, mode: colorPicker.mode });
  };

  const openSheetsModal = async () => {
    const names = await listSheets();
    setSheetNames(names);
    setSheetsVisible(true);
  };

  const handleSaveConfirmed = async (name) => {
    await saveSheet(name, { rows, cols, cells, cellStyles, zoom, colWidths, rowHeights });
    setSheetName(name);
    setDirty(false);
    setNamePromptVisible(false);
    Alert.alert('Saved', `"${name}" was saved on this device.`);
  };

  const handleSavePress = () => {
    setNamePromptMode('save');
    setNamePromptVisible(true);
  };

  const handleNewSheetConfirmed = (name) => {
    setSheetName(name);
    setRows(DEFAULT_ROWS);
    setCols(DEFAULT_COLS);
    setCells({});
    setCellStyles({});
    setZoom(1);
    setColWidths({});
    setRowHeights({});
    setSelectedCell(null);
    setDirty(false);
    setNamePromptVisible(false);
  };

  const handleNewSheetPress = () => {
    if (dirty) {
      Alert.alert('Unsaved changes', 'Start a new sheet without saving current changes?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Continue',
          style: 'destructive',
          onPress: () => {
            setNamePromptMode('new');
            setNamePromptVisible(true);
          },
        },
      ]);
    } else {
      setNamePromptMode('new');
      setNamePromptVisible(true);
    }
  };

  const handleSelectSheet = async (name) => {
    const data = await loadSheet(name);
    if (data) {
      setSheetName(data.name);
      setRows(data.rows);
      setCols(data.cols);
      setCells(data.cells || {});
      setCellStyles(data.cellStyles || {});
      setZoom(data.zoom || 1);
      setColWidths(data.colWidths || {});
      setRowHeights(data.rowHeights || {});
      setSelectedCell(null);
      setDirty(false);
    }
    setSheetsVisible(false);
  };

  const handleDeleteSheet = (name) => {
    Alert.alert('Delete sheet', `Delete "${name}" permanently?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteSheet(name);
          const names = await listSheets();
          setSheetNames(names);
        },
      },
    ]);
  };

  const handleExport = async () => {
    let previouslySelected = null;
    try {
      if (!exportCaptureRef.current) {
        Alert.alert('Not ready', 'Give the sheet a moment to render, then try Export again.');
        return;
      }

      // Restrict to the "photo" granular permission only. Calling
// requestPermissionsAsync() with no arguments asks for photo + video +
// audio, which fails with "AUDIO permission ... not declared in
// AndroidManifest" unless every media type is also added to app.json.
// Since we only ever save JPGs, we only need photo access.
const { status, canAskAgain } = await MediaLibrary.requestPermissionsAsync(false, ['photo']);
      if (status !== 'granted') {
        Alert.alert(
          'Permission needed',
          canAskAgain
            ? 'Please allow photo library access so Sheet Studio can save your exported image.'
            : 'Photo library access is blocked. Enable it for Sheet Studio in your device Settings, then try again.'
        );
        return;
      }

      // Hide the selection outline / text cursor before capturing, so the
      // exported image shows clean cell borders only — not the blue
      // selection box or blinking cursor the user was just editing.
      previouslySelected = selectedCell;
      Keyboard.dismiss();
      setSelectedCell(null);

      // Let any pending layout/keyboard changes settle before snapshotting the view.
      await new Promise((resolve) => setTimeout(resolve, 250));

      const uri = await captureRef(exportCaptureRef.current, {
        format: 'jpg',
        quality: 0.95,
        result: 'tmpfile',
      });

      const asset = await MediaLibrary.createAssetAsync(uri);
      try {
        const album = await MediaLibrary.getAlbumAsync('Sheet Studio');
        if (album) {
          await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
        } else {
          await MediaLibrary.createAlbumAsync('Sheet Studio', asset, false);
        }
      } catch (albumErr) {
        // Album creation can fail on some Android versions; asset is already saved to camera roll.
        console.warn('Album grouping skipped:', albumErr);
      }
      Alert.alert('Exported', 'Your sheet was saved as a JPG in the "Sheet Studio" album.');
    } catch (err) {
      console.warn('Export failed', err);
      Alert.alert(
        'Export failed',
        `Something went wrong while saving the image.\n\n${err?.message || String(err)}`
      );
    } finally {
      // Restore whatever cell the user had selected before exporting.
      if (previouslySelected) {
        setSelectedCell(previouslySelected);
      }
    }
  };

  const exportHeaderWidth = Math.max(40, Math.round(CELL_HEIGHT * zoom));

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.headerEyebrow}>SHEET STUDIO</Text>
            <View style={styles.titleRow}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {sheetName}
              </Text>
              {dirty && <View style={styles.dot} />}
            </View>
          </View>
          <View style={styles.headerIconWrap}>
            <Ionicons name="grid" size={22} color={COLORS.textInverse} />
          </View>
        </View>

        <View style={styles.body}>
          <Toolbar
            onAddRow={addRow}
            onRemoveRow={removeRow}
            onAddCol={addCol}
            onRemoveCol={removeCol}
            onSave={handleSavePress}
            onExport={handleExport}
            onOpenSheets={openSheetsModal}
            onNewSheet={handleNewSheetPress}
            onToggleBold={toggleBold}
            onToggleItalic={toggleItalic}
            onCycleAlign={cycleAlign}
            onFillColor={openFillColorPicker}
            onTextColor={openTextColorPicker}
            onZoomIn={zoomIn}
            onZoomOut={zoomOut}
            onAutoFit={resetAutoFit}
            activeStyle={activeStyle}
          />

          <FormulaBar
            selectedCell={selectedCell}
            rawValue={selectedKey ? cells[selectedKey] || '' : ''}
            onChangeText={onFormulaBarChange}
          />

          <View style={styles.captureArea}>
            <Text style={styles.captureTitle}>{sheetName}</Text>
            <SpreadsheetGrid
              rows={rows}
              cols={cols}
              cells={cells}
              cellStyles={cellStyles}
              selectedCell={selectedCell}
              onCellChange={onCellChange}
              onSelectCell={onSelectCell}
              colWidth={getColWidth}
              rowHeight={getRowHeight}
              onColResize={handleColResize}
              onRowResize={handleRowResize}
              zoom={zoom}
            />
          </View>

          {/* Hidden, non-scrolling grid used only for JPG export. It renders
              plain Views instead of a ScrollView, so nothing is clipped by a
              viewport, and it's trimmed to usedRows/usedCols so the exported
              image only covers the data you actually typed (blank cells
              *inside* that range are still included). Positioned off-screen
              rather than unmounted so react-native-view-shot can measure and
              capture it. */}
          <View style={styles.exportOnlyWrapper} pointerEvents="none">
            <ViewShot ref={exportCaptureRef} options={{ format: 'jpg', quality: 0.95 }}>
              <View style={styles.captureArea}>
                <Text style={styles.captureTitle}>{sheetName}</Text>
                <View style={styles.exportGrid}>
                  <View style={styles.exportRow}>
                    <Cell rawValue="" isHeader editable={false} width={exportHeaderWidth} height={CELL_HEIGHT} />
                    {Array.from({ length: usedCols }).map((_, c) => (
                      <Cell
                        key={`h-${c}`}
                        rawValue={colLetter(c)}
                        isHeader
                        editable={false}
                        width={getColWidth(c)}
                        height={CELL_HEIGHT}
                      />
                    ))}
                  </View>
                  {Array.from({ length: usedRows }).map((_, r) => (
                    <View key={`er-${r}`} style={styles.exportRow}>
                      <Cell
                        rawValue={String(r + 1)}
                        isRowLabel
                        editable={false}
                        width={exportHeaderWidth}
                        height={getRowHeight(r)}
                      />
                      {Array.from({ length: usedCols }).map((_, c) => {
                        const key = `${r}_${c}`;
                        const raw = cells[key] || '';
                        return (
                          <Cell
                            key={key}
                            rawValue={raw}
                            displayValue={getDisplayValue(raw, cells)}
                            editable={false}
                            cellStyle={cellStyles[key]}
                            width={getColWidth(c)}
                            height={getRowHeight(r)}
                          />
                        );
                      })}
                    </View>
                  ))}
                </View>
              </View>
            </ViewShot>
          </View>

          <Text style={styles.hint}>
            {rows} rows × {cols} cols · Zoom {Math.round(zoom * 100)}% · Columns/rows auto-size to
            content — drag a column/row edge to resize manually, or tap "Auto Fit" to reset ·
            Try formulas like =SUM(A1:A5).
          </Text>
        </View>
      </KeyboardAvoidingView>

      <SheetListModal
        visible={sheetsVisible}
        sheets={sheetNames}
        onClose={() => setSheetsVisible(false)}
        onSelect={handleSelectSheet}
        onDelete={handleDeleteSheet}
      />

      <NamePromptModal
        visible={namePromptVisible}
        initialValue={namePromptMode === 'save' ? sheetName : ''}
        title={namePromptMode === 'save' ? 'Save sheet as' : 'Name your new sheet'}
        onCancel={() => setNamePromptVisible(false)}
        onConfirm={namePromptMode === 'save' ? handleSaveConfirmed : handleNewSheetConfirmed}
      />

      <ColorPickerModal
        visible={colorPicker.visible}
        title={colorPicker.mode === 'fill' ? 'Fill color' : 'Text color'}
        onClose={() => setColorPicker({ visible: false, mode: colorPicker.mode })}
        onSelect={handleColorSelect}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.bg,
  },
  headerTextWrap: {
    flex: 1,
    marginRight: 12,
  },
  headerEyebrow: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    color: COLORS.textInverse,
    fontSize: 22,
    fontWeight: '800',
    flexShrink: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.warning,
  },
  headerIconWrap: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.surfaceAlt,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    padding: SPACING.md,
  },
  captureArea: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    ...SHADOW.card,
  },
  captureTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 10,
  },
  exportOnlyWrapper: {
    position: 'absolute',
    top: 0,
    left: -100000, // off-screen so it never shows in the UI or overlaps other elements
  },
  exportGrid: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
  exportRow: {
    flexDirection: 'row',
  },
  hint: {
    marginTop: 12,
    fontSize: 12.5,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
