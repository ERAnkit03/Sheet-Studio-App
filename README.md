# Sheet Studio

An Excel-style spreadsheet app built with **Expo + React Native**. Enter data into a
scrollable grid, save/load named sheets on-device, and export the sheet as a **JPG**
image straight to your phone's gallery.

## Features
- Spreadsheet grid with lettered columns (A, B, C…) and numbered rows, add/remove rows & columns
- Formula support (`=SUM`, `=AVERAGE`, `=MIN`, `=MAX`, `=COUNT`, cell refs like `A1`, ranges like `A1:A5`)
- Cell formatting: bold, italic, text alignment, fill color, and text color
- Column/row auto-fit sizing, manual drag-to-resize, and zoom in/out
- Multiple named sheets, saved locally with `AsyncStorage` (works fully offline)
- One-tap **Export as JPG** using `react-native-view-shot` + `expo-media-library`,
  saved into a "Sheet Studio" photo album
- Clean, card-based UI with a dark header and light editing surface

## Project structure
```
SheetStudio/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── constants/theme.js         # colors, spacing, shadows
    ├── utils/
    │   ├── storage.js             # AsyncStorage read/write helpers
    │   ├── formulas.js            # formula parser/evaluator (SUM, AVERAGE, etc.)
    │   └── autofit.js             # Excel-style column/row auto-fit sizing
    ├── components/
    │   ├── Cell.js                # single editable grid cell
    │   ├── SpreadsheetGrid.js     # scrollable rows/cols grid with resize handles
    │   ├── Toolbar.js             # row/col, formatting, zoom, save/export buttons
    │   ├── FormulaBar.js          # shows selected cell ref + editable raw formula
    │   ├── ColorPickerModal.js    # fill/text color swatch picker
    │   ├── SheetListModal.js      # browse/load/delete saved sheets
    │   └── NamePromptModal.js     # cross-platform "enter a name" dialog
    └── screens/HomeScreen.js      # main screen wiring everything together
```

## Setup & run

1. Install [Node.js](https://nodejs.org) (LTS) and the Expo Go app on your phone
   (App Store / Google Play).

2. Install dependencies, then let Expo auto-correct any package versions to match
   your exact installed SDK (this avoids version-mismatch errors like "Project is
   incompatible with this version of Expo Go"):
   ```bash
   cd SheetStudio
   npm install
   npx expo install --fix
   ```

3. Start the dev server:
   ```bash
   npx expo start
   ```

4. Scan the QR code with the **Expo Go** app (Android) or the **Camera app** (iOS) to
   run it on your phone. Alternatively press `a` for an Android emulator or `i` for an
   iOS simulator if you have Xcode/Android Studio installed.

5. On first export, grant the photo library permission prompt — this lets the app
   save the JPG to your gallery.

## How to use
- Tap any cell to type a value; header row/column (grey) are read-only labels.
- Use the **Row / Col** buttons to grow or shrink the grid (up to 40 rows, 15 columns).
- **Save** names and stores the current sheet; **Sheets** opens your saved sheet
  library to reload or delete one; **New** starts a blank sheet.
- **Export JPG** captures exactly the card containing the title + grid and saves it
  as an image in your Photos under an album called "Sheet Studio".

## Troubleshooting
- **"Project is incompatible with this version of Expo Go"** — this project targets
  Expo SDK 54. If your Expo Go app is a different SDK version, either update this
  project (`npx expo install --fix` after bumping the `expo` version in
  `package.json`) or install a matching Expo Go build from https://expo.dev/go.
- **QR code won't connect / stuck loading** — make sure your phone and computer are
  on the same Wi-Fi network, or run `npx expo start --tunnel`.

## Notes / customization ideas
- Data currently persists locally on the device only (no cloud sync). If you want
  sheets to sync across devices, swap `src/utils/storage.js` for calls to a backend
  or a service like Firebase/Supabase.
- To support formulas or number formatting, extend `Cell.js` and add a small
  evaluation step in `SpreadsheetGrid.js` before rendering values.
- Colors and spacing all live in `src/constants/theme.js` — tweak them there to
  re-theme the whole app in one place.
