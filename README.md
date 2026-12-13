# Detroit Model Swapper - Desktop Edition

An unofficial, standalone desktop wrapper for the **[Deadray Model Swapper](https://www.deadray.com/detroit)** web tool. 

This project was created to provide an offline, native-feeling alternative for modding *Detroit: Become Human*. Since the original website can be blocked in some regions or taken down, this app ensures you can always change your game models locally.
<img width="1247" height="701" alt="изображение" src="https://github.com/user-attachments/assets/9f90c0a1-914d-4811-84f9-925fcb5fbd5a" />

## ✨ Features (What's new?)
We didn't just wrap the website; we heavily improved it:
*   **Direct File Writing:** Select your game folder once in Settings, and the app will apply mods directly to `BigFile_PC.idx` without asking for a save path every time.
*   **Native Backups:** Automatically creates backups in your `AppData` folder before applying mods.
*   **Restore Button:** One click to restore the original file or revert back to the modded one.
*   **UI/UX Improvements:** 
    *   Search bar for finding characters instantly.
    *   Favorites system (⭐).
    *   4 Themes (System, Default, Light, Dark).
    *   Auto-scroll (like in modern browsers).
*   **Mass Actions:** Buttons for "Randomize All" and "Replace ALL" models.
*   **Sound Toggle:** Mute the UI sounds if they get annoying.
*   **Fixed Customization:** The Character Customization tab now works flawlessly without CSS glitches.

## 🚀 How to Use
1. Download the latest `.exe` from the **Releases** tab.
2. Open the app and go to **Settings**.
3. Select your **Game Folder** (where `BigFile_PC.idx` is located).
4. Load your `.idx` file, select the models you want to swap, and hit **Apply**!

## 🛠️ Build from Source
If you want to build the app yourself:
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Run `npm start` to run in development mode.
4. Run `npm run build-builder` to compile the portable `.exe` file (it will appear in the `dist` folder).

## ⚖️ Credits & Legal
*   **Original Web Tool, Logic & Assets:** Created by **Deadray** (deadray.com). All original rights belong to them. This repository is a fan-made wrapper for preservation and convenience.
*   **Desktop Wrapper, UI Improvements & Backend:** Developed by **Hatewow (Hate 6.0)**.

*Disclaimer: Modding can break your game. Always keep backups (which the app does automatically). Use at your own risk.*
