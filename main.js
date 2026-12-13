const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('path');
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    let reqUrl = decodeURIComponent(req.url.split('?')[0]);
    if (reqUrl === '/') reqUrl = '/index.html';
    const filePath = path.join(__dirname, 'detroit', reqUrl);

    fs.readFile(filePath, (err, data) => {
        if (err) { res.writeHead(404); res.end('Not Found'); return; }
        const ext = path.extname(filePath).toLowerCase();
        const mimeTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.otf': 'font/otf', '.ogg': 'audio/ogg' };
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(data);
    });
});

server.listen(0, '127.0.0.1', () => {
    const port = server.address().port;
    
    app.whenReady().then(() => {
        const userDataPath = app.getPath('userData');
        const configPath = path.join(userDataPath, 'config.json');

        // 1. ЧТЕНИЕ НАСТРОЕК
        ipcMain.handle('get-settings', () => {
            if (fs.existsSync(configPath)) {
                try {
                    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
                } catch (e) {
                    console.error("Error reading config:", e);
                    return null;
                }
            }
            return null;
        });

        // 2. СОХРАНЕНИЕ НАСТРОЕК
        ipcMain.handle('save-settings', (event, settings) => {
            try {
                fs.writeFileSync(configPath, JSON.stringify(settings, null, 4), 'utf-8');
                return true;
            } catch (e) {
                console.error("Error saving config:", e);
                return false;
            }
        });

        // 3. ВЫБОР ПАПКИ С ИГРОЙ
        ipcMain.handle('select-game-folder', async () => {
            const result = await dialog.showOpenDialog({ properties: ['openDirectory'], title: 'Select Detroit Become Human Folder' });
            return result.canceled ? null : result.filePaths[0];
        });

        // 4. ЗАПИСЬ МОДА В ПАПКУ С ИГРОЙ
        ipcMain.handle('write-game-file', async (event, { raw, gamePath }) => {
            try {
                const filePath = path.join(gamePath, 'BigFile_PC.idx');
                fs.writeFileSync(filePath, Buffer.from(raw));
                return { success: true };
            } catch (e) {
                return { success: false, error: e.message };
            }
        });

        // 5. ЗАПИСЬ БЭКАПА В APPDATA
        ipcMain.handle('write-backup-file', async (event, { raw, filename }) => {
            try {
                const backupDir = path.join(userDataPath, 'Backups');
                if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
                const filePath = path.join(backupDir, filename);
                fs.writeFileSync(filePath, Buffer.from(raw));
                return { success: true, path: filePath };
            } catch (e) {
                return { success: false, error: e.message };
            }
        });

        // СОЗДАНИЕ ОКНА
        const win = new BrowserWindow({
            width: 1280, 
            height: 720, 
            title: "Detroit Model Swapper", 
            autoHideMenuBar: true,
            webPreferences: { 
                nodeIntegration: false, 
                contextIsolation: true, 
                preload: path.join(__dirname, 'preload.js') 
            }
        });
        win.loadURL(`http://127.0.0.1:${port}`);
    });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });