// Lightweight Excel-style formula engine.
// Supports: +, -, *, /, parentheses, cell references (A1), ranges (A1:B3),
// and functions SUM, AVERAGE, MIN, MAX, COUNT.

export function colLetterToIndex(letters) {
  let n = 0;
  for (let i = 0; i < letters.length; i++) {
    n = n * 26 + (letters.charCodeAt(i) - 64);
  }
  return n - 1; // 0-indexed
}

export function colIndexToLetter(index) {
  let n = index;
  let letters = '';
  do {
    letters = String.fromCharCode((n % 26) + 65) + letters;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return letters;
}

// "B3" -> { row: 2, col: 1 } (0-indexed)
export function parseCellRef(ref) {
  const match = /^([A-Za-z]+)(\d+)$/.exec(ref.trim());
  if (!match) return null;
  const col = colLetterToIndex(match[1].toUpperCase());
  const row = parseInt(match[2], 10) - 1;
  if (row < 0) return null;
  return { row, col };
}

function rawCellValue(cells, row, col) {
  const raw = cells[`${row}_${col}`];
  if (raw == null || raw === '') return '';
  if (typeof raw === 'string' && raw.startsWith('=')) {
    const result = evaluateFormula(raw, cells);
    return typeof result === 'number' ? result : '';
  }
  return raw;
}

function numericCellValue(cells, row, col) {
  const v = rawCellValue(cells, row, col);
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function expandRange(rangeStr, cells) {
  const [startRef, endRef] = rangeStr.split(':');
  const start = parseCellRef(startRef);
  const end = parseCellRef(endRef);
  if (!start || !end) return [];
  const values = [];
  const rowStart = Math.min(start.row, end.row);
  const rowEnd = Math.max(start.row, end.row);
  const colStart = Math.min(start.col, end.col);
  const colEnd = Math.max(start.col, end.col);
  for (let r = rowStart; r <= rowEnd; r++) {
    for (let c = colStart; c <= colEnd; c++) {
      values.push(numericCellValue(cells, r, c));
    }
  }
  return values;
}

const FUNCTIONS = {
  SUM: (values) => values.reduce((a, b) => a + b, 0),
  AVERAGE: (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0),
  MIN: (values) => (values.length ? Math.min(...values) : 0),
  MAX: (values) => (values.length ? Math.max(...values) : 0),
  COUNT: (values) => values.length,
};

const FUNC_PATTERN = /([A-Z]+)\(([^()]*)\)/;

// Returns a number, or '#ERROR' string on failure.
export function evaluateFormula(formula, cells) {
  try {
    let expr = formula.trim();
    if (expr.startsWith('=')) expr = expr.slice(1);
    expr = expr.toUpperCase().replace(/\s+/g, '');
    if (!expr) return '';

    // Resolve function calls (SUM/AVERAGE/MIN/MAX/COUNT), innermost first.
    let guard = 0;
    while (FUNC_PATTERN.test(expr) && guard < 25) {
      guard++;
      expr = expr.replace(FUNC_PATTERN, (whole, fnName, argsStr) => {
        const fn = FUNCTIONS[fnName];
        if (!fn) return '0';
        const parts = argsStr.split(',').filter(Boolean);
        let values = [];
        parts.forEach((part) => {
          if (part.includes(':')) {
            values = values.concat(expandRange(part, cells));
          } else if (parseCellRef(part)) {
            const ref = parseCellRef(part);
            values.push(numericCellValue(cells, ref.row, ref.col));
          } else {
            const n = parseFloat(part);
            values.push(isNaN(n) ? 0 : n);
          }
        });
        return String(fn(values));
      });
    }

    // Resolve remaining single cell references, e.g. A1+B2
    expr = expr.replace(/[A-Z]+\d+/g, (ref) => {
      const parsed = parseCellRef(ref);
      if (!parsed) return '0';
      return String(numericCellValue(cells, parsed.row, parsed.col));
    });

    // Safety check: only numbers/operators/parentheses/dot allowed before eval.
    if (!/^[0-9+\-*/().\s]*$/.test(expr)) return '#ERROR';
    if (!expr.trim()) return '';

    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${expr});`)();
    if (typeof result !== 'number' || isNaN(result) || !isFinite(result)) return '#ERROR';
    // Round tiny float noise
    return Math.round(result * 1e10) / 1e10;
  } catch (e) {
    return '#ERROR';
  }
}

// Returns the string to display for a cell: computed value for formulas,
// the raw text otherwise.
export function getDisplayValue(rawValue, cells) {
  if (rawValue && typeof rawValue === 'string' && rawValue.startsWith('=')) {
    const result = evaluateFormula(rawValue, cells);
    return result === '' ? '' : String(result);
  }
  return rawValue || '';
}
