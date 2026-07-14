import { getDisplayValue } from './formulas';

const BASE_CHAR_WIDTH = 7.2; // approx px per character at font size 14
const CELL_PADDING = 26;
export const MIN_COL_WIDTH = 70;
export const MAX_COL_WIDTH = 320;
export const BASE_ROW_HEIGHT = 44;
export const MIN_ROW_HEIGHT = 36;
export const MAX_ROW_HEIGHT = 96;

// Returns an array (index = column) of ideal pixel widths based on the
// longest displayed content currently in each column, like Excel's
// "AutoFit Column Width".
export function computeAutoFitColWidths(rows, cols, cells, cellStyles = {}) {
  const widths = [];
  for (let c = 0; c < cols; c++) {
    let maxWidth = MIN_COL_WIDTH;
    for (let r = 0; r < rows; r++) {
      const key = `${r}_${c}`;
      const raw = cells[key];
      if (!raw) continue;
      const display = String(getDisplayValue(raw, cells));
      if (!display) continue;
      const style = cellStyles[key] || {};
      const fontSize = style.fontSize || 14;
      const charWidth = BASE_CHAR_WIDTH * (fontSize / 14) * (style.bold ? 1.08 : 1);
      const width = Math.round(display.length * charWidth + CELL_PADDING);
      if (width > maxWidth) maxWidth = width;
    }
    widths.push(Math.min(MAX_COL_WIDTH, maxWidth));
  }
  return widths;
}

// Returns an array (index = row) of ideal pixel heights, growing for rows
// that contain larger font sizes.
export function computeAutoFitRowHeights(rows, cols, cellStyles = {}) {
  const heights = [];
  for (let r = 0; r < rows; r++) {
    let maxHeight = BASE_ROW_HEIGHT;
    for (let c = 0; c < cols; c++) {
      const style = cellStyles[`${r}_${c}`];
      if (!style || !style.fontSize) continue;
      const height = Math.round(BASE_ROW_HEIGHT * (style.fontSize / 14));
      if (height > maxHeight) maxHeight = height;
    }
    heights.push(Math.max(MIN_ROW_HEIGHT, Math.min(MAX_ROW_HEIGHT, maxHeight)));
  }
  return heights;
}
