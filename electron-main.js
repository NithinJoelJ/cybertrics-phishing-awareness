/**
 * ============================================================================
 * ELECTRON MAIN PROCESS
 * ============================================================================
 * 
 * This file initializes the Electron application and runs the Express server
 * in the background. The UI is served from http://localhost:3000
 * 
 * Features:
 * - Starts Express server on a random available port
 * - Creates Electron window pointing to local Express server
 * - Handles videos and data storage using localStorage
 * - Provides IPC communication for window control
 * 
 * ============================================================================
 */

const { app, BrowserWindow, ipcMain, Menu, shell } = require('electron');
const path = require('path');
const express = require('express');
const fs = require('fs');
const os = require('os');

let mainWindow;
let expressApp;
let server;
let PORT = 3000;

/**
 * Create the Electron window
 */
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 900,
        minWidth: 800,
        minHeight: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            sandbox: true
        },
        icon: path.join(__dirname, 'build/icon.png')
    });

    // Load the app
    mainWindow.loadURL(`http://localhost:${PORT}`);

    // Open DevTools in development
    if (process.argv.includes('--dev')) {
        mainWindow.webContents.openDevTools();
    }

    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    // Create application menu
    createMenu();
}

/**
 * Create application menu
 */
function createMenu() {
    const template = [
        {
            label: 'File',
            submenu: [
                {
                    label: 'Exit',
                    accelerator: 'CmdOrCtrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Edit',
            submenu: [
                { role: 'undo' },
                { role: 'redo' },
                { type: 'separator' },
                { role: 'cut' },
                { role: 'copy' },
                { role: 'paste' }
            ]
        },
        {
            label: 'View',
            submenu: [
                { role: 'reload' },
                { role: 'forceReload' },
                { role: 'toggleDevTools' }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

/**
 * Start Express server on a random available port
 */
function startExpressServer() {
    return new Promise((resolve) => {
        expressApp = express();

        // Increase JSON payload limit for video data
        expressApp.use(express.json({ limit: '100mb' }));
        expressApp.use(express.urlencoded({ limit: '100mb', extended: true }));
        expressApp.use(express.static(path.join(__dirname, 'public')));

        // In-memory storage for demo data
        const demoData = [];

        /**
         * POST /collect - Receive data from the demo
         */
        expressApp.post('/collect', (req, res) => {
            const timestamp = new Date().toISOString();
            const data = {
                ...req.body,
                timestamp,
                id: `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
            };
            demoData.push(data);
            console.log(`[${timestamp}] Demo data collected. Total: ${demoData.length}`);
            res.json({ success: true, id: data.id });
        });

        /**
         * GET /api/admin/data - Return all collected data
         */
        expressApp.get('/api/admin/data', (req, res) => {
            res.json(demoData);
        });

        /**
         * GET /admin - Serve admin dashboard
         */
        expressApp.get('/admin', (req, res) => {
            res.sendFile(path.join(__dirname, 'public', 'admin.html'));
        });

        /**
         * GET / - Serve main page
         */
        expressApp.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, 'public', 'index.html'));
        });

        // Try to find an available port starting from 3000
        const tryPort = (port) => {
            server = expressApp.listen(port, 'localhost', () => {
                PORT = port;
                console.log(`✅ Express server running on http://localhost:${port}`);
                resolve();
            }).on('error', (err) => {
                if (err.code === 'EADDRINUSE') {
                    tryPort(port + 1);
                } else {
                    console.error('Server error:', err);
                }
            });
        };

        tryPort(3000);
    });
}

/**
 * IPC Handlers for window control and app functions
 */
ipcMain.handle('minimize-window', () => {
    if (mainWindow) mainWindow.minimize();
});

ipcMain.handle('maximize-window', () => {
    if (mainWindow) {
        if (mainWindow.isMaximized()) {
            mainWindow.unmaximize();
        } else {
            mainWindow.maximize();
        }
    }
});

ipcMain.handle('close-window', () => {
    if (mainWindow) mainWindow.close();
});

ipcMain.handle('get-storage-path', () => {
    return path.join(app.getPath('userData'), 'demo-data');
});

ipcMain.handle('save-video', async (event, filename, data) => {
    try {
        const storagePath = path.join(app.getPath('userData'), 'demo-data');
        if (!fs.existsSync(storagePath)) {
            fs.mkdirSync(storagePath, { recursive: true });
        }
        const filepath = path.join(storagePath, filename);
        fs.writeFileSync(filepath, Buffer.from(data, 'base64'));
        return { success: true, path: filepath };
    } catch (error) {
        console.error('Error saving video:', error);
        return { success: false, error: error.message };
    }
});

ipcMain.handle('list-videos', async () => {
    try {
        const storagePath = path.join(app.getPath('userData'), 'demo-data');
        if (!fs.existsSync(storagePath)) {
            return [];
        }
        const files = fs.readdirSync(storagePath);
        return files.filter(f => f.endsWith('.webm'));
    } catch (error) {
        console.error('Error listing videos:', error);
        return [];
    }
});

// Open the video storage folder in the OS file manager
ipcMain.handle('open-video-folder', async () => {
    try {
        const storagePath = path.join(app.getPath('userData'), 'demo-data');
        if (!fs.existsSync(storagePath)) {
            return { success: false, error: 'Storage folder does not exist', path: storagePath };
        }
        // Use shell.openPath to reveal the folder
        await shell.openPath(storagePath);
        return { success: true, path: storagePath };
    } catch (error) {
        console.error('Error opening video folder:', error);
        return { success: false, error: error.message };
    }
});

// Reveal a specific video file in the OS file manager
ipcMain.handle('reveal-video', async (event, filename) => {
    try {
        const storagePath = path.join(app.getPath('userData'), 'demo-data');
        const filepath = path.join(storagePath, filename);
        if (!fs.existsSync(filepath)) {
            return { success: false, error: 'File not found', path: filepath };
        }
        shell.showItemInFolder(filepath);
        return { success: true, path: filepath };
    } catch (error) {
        console.error('Error revealing video file:', error);
        return { success: false, error: error.message };
    }
});

// Open a specific video file with the default application
ipcMain.handle('open-video', async (event, filename) => {
    try {
        const storagePath = path.join(app.getPath('userData'), 'demo-data');
        const filepath = path.join(storagePath, filename);
        if (!fs.existsSync(filepath)) {
            return { success: false, error: 'File not found', path: filepath };
        }
        const res = await shell.openPath(filepath);
        // shell.openPath returns an empty string on success, otherwise an error message
        if (res) {
            return { success: false, error: res };
        }
        return { success: true, path: filepath };
    } catch (error) {
        console.error('Error opening video file:', error);
        return { success: false, error: error.message };
    }
});

/**
 * App event handlers
 */
app.on('ready', async () => {
    await startExpressServer();
    createWindow();
});

app.on('window-all-closed', () => {
    // Close server on app quit
    if (server) {
        server.close();
    }
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    }
});

app.on('before-quit', () => {
    if (server) {
        server.close();
    }
});
