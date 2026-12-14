# Detroit Model Swapper (Desktop)

Offline desktop client for the [Deadray Model Swapper](https://deadray.com) web tool. 

I made this so you can swap models in *Detroit: Become Human* locally without relying on a browser. Since the original site can be unavailable in some regions or go down, having a standalone app keeps the tool usable offline.

<img width="1247" height="701" alt="изображение" src="https://github.com/user-attachments/assets/9f90c0a1-914d-4811-84f9-925fcb5fbd5a" />

## What's added on top of the web version
* **Direct patching:** Set your game folder once in Settings, and the app edits `BigFile_PC.idx` directly instead of making you download and replace the file manually every time.
* **Auto-backups:** Saves a backup of your original `.idx` in `AppData` before writing any changes.
* **Quick restore:** One button to revert back to vanilla or re-apply your modded setup.
* **Better navigation:** Added a character search bar, favorites, auto-scroll, and 4 themes (System, Default, Light, Dark).
* **Bulk actions:** Added "Randomize All" and "Replace ALL" buttons.
* **Sound toggle:** Option to mute the UI clicks.

## Usage
1. Grab the latest `.exe` from **Releases**.
2. Open **Settings** and point the app to your *Detroit: Become Human* folder (where `BigFile_PC.idx` is located).
3. Load the `.idx` file, pick the models you want to swap, and click **Apply**.

## Building from source
```bash
git clone https://github.com
cd your-repo
npm install
npm start
```

To build a portable `.exe` (output goes to `dist/`):
```bash
npm run build-builder
```

## Credits
* **Original web tool, logic & assets:** [Deadray](https://deadray.com) — all rights to the original tool belong to them. This is just an unofficial fan wrapper for convenience and preservation.
* **Desktop wrapper & extra features:** Hatewow (Hate 6.0).

*Note: Modding game files can always break something. The app makes backups automatically, but use it at your own risk.*
