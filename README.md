# 📊 Sheet Studio

An Excel-style spreadsheet application built with **Expo + React Native** that allows users to create, edit, save, and export spreadsheets directly from their mobile devices.

---

## ✨ Features

### 📑 Spreadsheet Functionality
- Excel-like grid with:
  - Lettered columns (**A, B, C...**)
  - Numbered rows (**1, 2, 3...**)
- Add or remove rows and columns dynamically
- Scrollable spreadsheet interface
- Multiple named sheets support

### 🧮 Formula Support
Supports common spreadsheet formulas:

```excel
=SUM(A1:A5)
=AVERAGE(B1:B10)
=MIN(C1:C10)
=MAX(D1:D10)
=COUNT(A1:A10)
```

Supports:
- Cell references (`A1`, `B5`)
- Cell ranges (`A1:A5`)
- Automatic formula evaluation

### 🎨 Cell Formatting
- Bold text
- Italic text
- Text alignment
- Background color
- Text color
- Zoom In / Zoom Out
- Manual row and column resizing
- Auto-fit row and column sizes

### 💾 Offline Storage
- Save multiple spreadsheets locally
- Load previously saved sheets
- Delete sheets
- Works completely offline using `AsyncStorage`

### 🖼 Export as JPG
Export spreadsheets directly to your device gallery.

Uses:
- `react-native-view-shot`
- `expo-media-library`

Images are automatically saved into a dedicated:

```text
Sheet Studio
```

photo album.

---

# 📂 Project Structure

```text
SheetStudio/
│
├── App.js
├── app.json
├── babel.config.js
├── package.json
│
└── src/
    ├── constants/
    │   └── theme.js
    │
    ├── utils/
    │   ├── storage.js
    │   ├── formulas.js
    │   └── autofit.js
    │
    ├── components/
    │   ├── Cell.js
    │   ├── SpreadsheetGrid.js
    │   ├── Toolbar.js
    │   ├── FormulaBar.js
    │   ├── ColorPickerModal.js
    │   ├── SheetListModal.js
    │   └── NamePromptModal.js
    │
    └── screens/
        └── HomeScreen.js
```

---

# 🚀 Getting Started

## Prerequisites

Install the following:

- Node.js (LTS Version)
- Expo CLI
- Expo Go App

Official websites:

- Node.js → https://nodejs.org
- Expo → https://expo.dev

---

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/SheetStudio.git

cd SheetStudio
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

Install Expo-compatible package versions:

```bash
npx expo install --fix
```

---

## 3️⃣ Start Development Server

```bash
npx expo start
```

If network issues occur:

```bash
npx expo start --tunnel
```

---

## 4️⃣ Run Application

### Android

- Install **Expo Go**
- Scan QR Code

or

```bash
Press A
```

to launch Android Emulator.

### iOS

- Scan QR using Camera app

or

```bash
Press I
```

to launch iOS Simulator.

---

# 📱 Usage Guide

## Creating Data

1. Tap any cell.
2. Enter values or formulas.

Example:

```excel
100
200
=SUM(A1:A2)
```

---

## Managing Rows & Columns

Toolbar options:

- Add Row
- Remove Row
- Add Column
- Remove Column

---

## Formatting Cells

Available formatting:

✅ Bold

✅ Italic

✅ Alignment

✅ Text Color

✅ Fill Color

---

## Sheet Management

### Save Sheet

Store current spreadsheet with a custom name.

### Load Sheet

Open previously saved sheets.

### Delete Sheet

Remove sheets permanently from local storage.

### New Sheet

Create an empty spreadsheet.

---

# 🖼 Export Spreadsheet

Tap:

```text
Export JPG
```

The app will:

1. Capture the spreadsheet.
2. Convert it into an image.
3. Save it to:

```text
Gallery → Sheet Studio Album
```

---

# 📦 Main Dependencies

```json
{
  "expo": "^54.x",
  "@react-native-async-storage/async-storage": "^2.x",
  "expo-media-library": "^17.x",
  "react-native-view-shot": "^4.x"
}
```

---

# 🛠 Scripts

### Start Development Server

```bash
npm start
```

### Android

```bash
npm run android
```

### iOS

```bash
npm run ios
```

### Web

```bash
npm run web
```

---

# ⚠ Troubleshooting

## Project incompatible with Expo Go

Run:

```bash
npx expo install --fix
```

or install matching Expo Go version:

https://expo.dev/go

---

## QR Code Not Connecting

Try:

```bash
npx expo start --tunnel
```

Make sure:

- Phone and PC are connected to same WiFi.

---

## Export Not Saving

Grant:

```text
Photos / Media Permission
```

when prompted.

---

# 🔮 Future Enhancements

### Planned Features

- Cloud synchronization
- CSV import/export
- XLSX support
- Charts and graphs
- Undo / Redo
- Formula autocomplete
- Freeze rows and columns
- Cell merging
- Password-protected sheets
- Real-time collaboration
- Firebase / Supabase integration

---

# 🎨 Customization

Global colors and styling are located in:

```text
src/constants/theme.js
```

Formula engine:

```text
src/utils/formulas.js
```

Storage layer:

```text
src/utils/storage.js
```

Auto sizing logic:

```text
src/utils/autofit.js
```

---

# 📄 License

MIT License

Copyright (c) 2026 Sheet Studio

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to deal in the Software without restriction.

---

# 👨‍💻 Author

**Sheet Studio**

Built using:

- React Native
- Expo SDK 54
- AsyncStorage
- ViewShot
- Expo Media Library

Made with ❤️ for mobile spreadsheet productivity.
