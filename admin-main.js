/**
 * ============================================================================
 * ELECTRON MAIN PROCESS - ADMIN DASHBOARD
 * ============================================================================
 * 
 * This file initializes the Electron application for the admin dashboard.
 * Runs the Express server in the background and serves the admin dashboard.
 * 
 * Features:
 * - Starts Express server on a random available port
 * - Creates Electron window pointing to admin dashboard
 * - Handles data loading from server/localStorage
 * - Provides IPC communication for window control
 * 
 * ============================================================================
 */

const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const express = require('express');
const fs = require('fs');

let mainWindow;
let expressApp;
let server;
let PORT = 3000;

/**
 * Create the Electron window
 */
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 900,
        minHeight: 600,
        webPreferences: {
            preload: path.join(__dirname, 'admin-preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            sandbox: true
        },
        icon: path.join(__dirname, 'build/icon.png')
    });

    // Load the admin dashboard
    mainWindow.loadURL(`http://localhost:${PORT}/admin`);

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
