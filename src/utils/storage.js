import AsyncStorage from '@react-native-async-storage/async-storage';

const INDEX_KEY = '@sheet_studio_index';
const sheetKey = (name) => `@sheet_studio_sheet_${name}`;

// Returns array of sheet names, most-recently-updated first
export async function listSheets() {
  try {
    const raw = await AsyncStorage.getItem(INDEX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('listSheets failed', e);
    return [];
  }
}

async function touchIndex(name) {
  const current = await listSheets();
  const next = [name, ...current.filter((n) => n !== name)];
  await AsyncStorage.setItem(INDEX_KEY, JSON.stringify(next));
}

export async function saveSheet(name, data) {
  const payload = {
    name,
    rows: data.rows,
    cols: data.cols,
    cells: data.cells,
    cellStyles: data.cellStyles || {},
    zoom: data.zoom || 1,
    colWidths: data.colWidths || {},
    rowHeights: data.rowHeights || {},
    updatedAt: Date.now(),
  };
  await AsyncStorage.setItem(sheetKey(name), JSON.stringify(payload));
  await touchIndex(name);
  return payload;
}

export async function loadSheet(name) {
  try {
    const raw = await AsyncStorage.getItem(sheetKey(name));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('loadSheet failed', e);
    return null;
  }
}

export async function deleteSheet(name) {
  await AsyncStorage.removeItem(sheetKey(name));
  const current = await listSheets();
  const next = current.filter((n) => n !== name);
  await AsyncStorage.setItem(INDEX_KEY, JSON.stringify(next));
}
