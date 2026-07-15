# 📊 Sheet Studio

### Smart Spreadsheet Management on Mobile

<div align="center">

![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?style=for-the-badge\&logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?style=for-the-badge\&logo=react)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**A modern Excel-style spreadsheet application built with Expo and React Native.**

Create, edit, format, save, and export spreadsheets directly from your mobile device with a smooth, offline-first experience.

</div>

---

## ✨ Overview

Sheet Studio brings spreadsheet functionality to mobile devices with an intuitive touch-first interface inspired by Microsoft Excel and Google Sheets.

Whether you're managing expenses, taking quick notes, creating calculations, or organizing data, Sheet Studio provides a lightweight and elegant solution.

---

## 📸 Screenshots

<p align="center">
  <img src="./assets/screenshots/home.png" width="250"/>
  <img src="./assets/screenshots/editor.png" width="250"/>
  <img src="./assets/screenshots/export.png" width="250"/>
</p>

> Replace these images with your actual screenshots.

---

# 🚀 Features

## 📑 Spreadsheet Grid

* Excel-inspired spreadsheet interface
* Dynamic rows and columns
* Letter-based columns (A, B, C…)
* Numbered rows (1, 2, 3…)
* Smooth scrolling experience
* Multiple sheet support

---

## 🧮 Formula Engine

Supports common spreadsheet formulas:

```excel
=SUM(A1:A10)
=AVERAGE(B1:B10)
=MIN(C1:C10)
=MAX(D1:D10)
=COUNT(D1:D20)
```

### Supported Features

✅ Cell References

```excel
=A1
=B5
```

✅ Cell Ranges

```excel
=A1:A10
```

✅ Nested Calculations

```excel
=SUM(A1:A5)+10
```

---

## 🎨 Cell Formatting

Professional spreadsheet editing tools:

* Bold Text
* Italic Text
* Text Alignment
* Text Color
* Background Color
* Zoom Controls
* Auto-fit Columns
* Auto-fit Rows
* Manual Resize Handles

---

## 💾 Offline First

All sheets are stored locally on the device using:

```text
AsyncStorage
```

Features include:

* Save unlimited sheets
* Load saved sheets
* Delete sheets
* Works completely offline
* Fast local performance

---

## 🖼 Export to JPG

Export spreadsheets as high-quality images.

### Export Flow

```text
Spreadsheet
      ↓
Capture View
      ↓
Generate JPG
      ↓
Save To Gallery
```

Images are automatically saved inside:

```text
Gallery
└── Sheet Studio Album
```

---

# 🏗 Architecture

```text
UI Layer
    ↓
Spreadsheet Engine
    ↓
Formula Processor
    ↓
Local Storage Layer
    ↓
Export Engine
```

---

# 📂 Project Structure

```text
SheetStudio
│
├── App.js
├── app.json
├── babel.config.js
├── package.json
│
└── src
    │
    ├── constants
    │   └── theme.js
    │
    ├── utils
    │   ├── formulas.js
    │   ├── storage.js
    │   └── autofit.js
    │
    ├── components
    │   ├── Cell.js
    │   ├── SpreadsheetGrid.js
    │   ├── Toolbar.js
    │   ├── FormulaBar.js
    │   ├── ColorPickerModal.js
    │   ├── SheetListModal.js
    │   └── NamePromptModal.js
    │
    └── screens
        └── HomeScreen.js
```

---

# ⚙️ Tech Stack

| Technology             | Purpose                      |
| ---------------------- | ---------------------------- |
| React Native           | Mobile Application Framework |
| Expo SDK 54            | Development Platform         |
| AsyncStorage           | Local Database               |
| React Native View Shot | Screen Capture               |
| Expo Media Library     | Save Images                  |
| JavaScript             | Application Logic            |

---

# 📦 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/SheetStudio.git
cd SheetStudio
```

---

## Install Dependencies

```bash
npm install
```

Install Expo compatible packages:

```bash
npx expo install --fix
```

---

## Start Development Server

```bash
npx expo start
```

or

```bash
npx expo start --tunnel
```

---

# 📱 Running Application

### Android

```bash
npm run android
```

or scan QR code using:

* Expo Go App

---

### iOS

```bash
npm run ios
```

or scan using:

* Camera Application

---

# 🛠 Available Scripts

```bash
npm start
npm run android
npm run ios
npm run web
```

---

# 🧑‍💻 Usage Guide

## Creating Spreadsheet

1. Open application
2. Tap any cell
3. Enter values or formulas

Example:

```excel
A1 = 100
A2 = 200
A3 = =SUM(A1:A2)
```

Result:

```excel
300
```

---

## Managing Sheets

### New Sheet

Creates an empty spreadsheet.

### Save Sheet

Stores spreadsheet locally.

### Load Sheet

Loads previously saved spreadsheets.

### Delete Sheet

Removes selected sheet permanently.

---

# 🎨 Theme & Customization

Global styling:

```text
src/constants/theme.js
```

Formula Engine:

```text
src/utils/formulas.js
```

Storage Layer:

```text
src/utils/storage.js
```

Auto Fit Logic:

```text
src/utils/autofit.js
```

---

# 🔒 Permissions

The application requires:

### Android

```xml
READ_MEDIA_IMAGES
WRITE_EXTERNAL_STORAGE
```

### iOS

```xml
NSPhotoLibraryUsageDescription
NSPhotoLibraryAddUsageDescription
```

These permissions are only used for exporting JPG files.

---

# ⚠ Troubleshooting

## Expo Version Mismatch

```bash
npx expo install --fix
```

---

## QR Code Not Working

Run:

```bash
npx expo start --tunnel
```

Ensure:

* Same WiFi Network
* Firewall Disabled
* Updated Expo Go

---

## Export Fails

Allow:

```text
Photo Library Permission
```

inside device settings.

---

# 🚀 Future Roadmap

### Planned Features

* XLSX Import / Export
* CSV Support
* Formula Suggestions
* Undo / Redo
* Charts & Graphs
* Cloud Synchronization
* Google Drive Integration
* Firebase Sync
* Supabase Backend
* Real-Time Collaboration
* Sheet Sharing
* Password Protection
* Pivot Tables
* Conditional Formatting
* Freeze Rows & Columns

---

# 🤝 Contributing

Contributions are welcome.

```bash
Fork → Create Branch → Commit → Push → Pull Request
```

---

# 📄 License

Distributed under the MIT License.

See:

```text
LICENSE
```

for more information.

---

<div align="center">

## 📊 Sheet Studio

**Create. Calculate. Organize. Anywhere.**

Built with ❤️ using **Expo + React Native**

</div>
