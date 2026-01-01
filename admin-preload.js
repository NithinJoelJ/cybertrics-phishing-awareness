/**
 * ============================================================================
 * ELECTRON PRELOAD SCRIPT - ADMIN DASHBOARD
 * ============================================================================
 * 
 * This script provides secure IPC communication for the admin dashboard.
 * 
 * Exposed APIs:
 * - window.electronAPI.minimize()
 * - window.electronAPI.maximize()
 * - window.electronAPI.close()
 * - window.electronAPI.getStoragePath()
 * 
 * ============================================================================
 */

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    minimize: () => ipcRenderer.invoke('minimize-window'),
    maximize: () => ipcRenderer.invoke('maximize-window'),
    close: () => ipcRenderer.invoke('close-window'),
    getStoragePath: () => ipcRenderer.invoke('get-storage-path')
});
