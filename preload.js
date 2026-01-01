/**
 * ============================================================================
 * ELECTRON PRELOAD SCRIPT
 * ============================================================================
 * 
 * This script provides secure IPC communication between the renderer and main
 * process while maintaining security boundaries (contextIsolation enabled).
 * 
 * Exposed APIs:
 * - window.electronAPI.minimize()
 * - window.electronAPI.maximize()
 * - window.electronAPI.close()
 * - window.electronAPI.saveVideo(filename, data)
 * - window.electronAPI.listVideos()
 * - window.electronAPI.getStoragePath()
 * 
 * ============================================================================
 */

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    minimize: () => ipcRenderer.invoke('minimize-window'),
    maximize: () => ipcRenderer.invoke('maximize-window'),
    close: () => ipcRenderer.invoke('close-window'),
    saveVideo: (filename, data) => ipcRenderer.invoke('save-video', filename, data),
    listVideos: () => ipcRenderer.invoke('list-videos'),
    getStoragePath: () => ipcRenderer.invoke('get-storage-path')
    ,
    openVideoFolder: () => ipcRenderer.invoke('open-video-folder')
    ,
    revealVideo: (filename) => ipcRenderer.invoke('reveal-video', filename),
    openVideo: (filename) => ipcRenderer.invoke('open-video', filename)
});
