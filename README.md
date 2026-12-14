# Detroit Model Swapper (Desktop)

Offline desktop client for the [Deadray Model Swapper](https://deadray.com) web tool. 

I made this so you can swap models in *Detroit: Become Human* locally without opening a browser. instead of downloading and replacing `BigFile_PC.idx` manually every time, the app patches it directly in your game folder.

<img width="1247" height="701" alt="Detroit Model Swapper Desktop UI" src="https://github.com/user-attachments/assets/9f90c0a1-914d-4811-84f9-925fcb5fbd5a" />

## What's added on top of the web version
* **Direct patching:** Set your game folder once in **Settings** (or use **Locate File**), and the app edits `BigFile_PC.idx` directly.
* **Auto-backups:** Saves a backup of your original `.idx` in `AppData` before writing any changes.
* **Quick restore & presets:** Buttons to repair the `.idx` back to vanilla or save/load your modded setups (`SAVE MOD` / `REPAIR IDX`).
* **Better navigation:** Added a character search bar, favorites (star icon), auto-scroll, and 4 themes (System, Default, Light, Dark).
* **Bulk actions:** Added **Randomize All** and **Replace ALL** options.
* **Sound toggle:** Option to mute the UI clicks.

## Usage
1. Grab the latest `.exe` from **Releases**.
2. Open **Settings** to set your *Detroit: Become Human* folder, or click **Locate File** to pick `BigFile_PC.idx`.
3. Select the models you want to swap and click **Apply**.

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
* **Original web tool, logic & assets:** [Deadray](https://deadray.com) — all rights to the original tool belong to them. This is just an unofficial desktop wrapper.
* **Desktop wrapper & extra features:** Hatewow (Hate 6.0).

*Note: Modding game files can always break something. The app makes backups automatically, but use it at your own risk.*
