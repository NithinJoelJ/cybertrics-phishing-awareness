# Building the Electron Desktop App

This guide explains how to build and package the Phishing Awareness Demo as a macOS `.dmg` file using Electron and electron-builder.

## Prerequisites

1. **Node.js** (v14+): https://nodejs.org/
2. **macOS** (for building `.dmg`): The app is built with Electron on macOS
3. **Git**: For version control

## Installation

1. Navigate to the project directory:
```bash
cd "/Users/joel/Desktop/Cyber Trics"
```

2. Install dependencies (including Electron and electron-builder):
```bash
npm install
```

This will install:
- `electron`: Desktop app framework
- `electron-builder`: Packaging and distribution tool
- `express`: Backend server (already installed)

## Building the App

### Option 1: Build for macOS (.dmg)

```bash
npm run build:mac
```

This creates:
- A `.dmg` installer file in `dist/` directory
- Installable macOS application

### Option 2: Build for All Platforms

```bash
npm run build
```

Electron-builder will auto-detect your platform and build accordingly.

## Running Locally (Development)

To test the Electron app without building:

```bash
npm start
```

This will:
1. Start the Express server on port 3000
2. Open the Electron window
3. Show the demo app in the window
4. No terminal or browser needed

To run in development mode with DevTools:

```bash
npm run dev
```

## App Features

### Desktop App Advantages

✅ **No Terminal Required**: Users just double-click the app
✅ **No Browser Needed**: Runs in a native window
✅ **Local File Storage**: Videos automatically saved to disk
✅ **localStorage Support**: Persistent data across sessions
✅ **Professional Look**: Native macOS app with titlebar controls
✅ **System Integration**: Can be launched from Launchpad, Spotlight, etc.

### Data Storage

- **Videos**: Saved in `~/Library/Application Support/phishing-awareness-demo/demo-data/`
- **Metadata**: Stored in browser localStorage
- **Admin Dashboard**: http://localhost:3000/admin (within the app)

## File Structure

```
/Users/joel/Desktop/Cyber Trics/
├── electron-main.js          # Main Electron process
├── preload.js                # Secure IPC bridge
├── server.js                 # Express backend (runs in Electron)
├── public/
│   ├── index.html            # Demo page (with Electron titlebar)
│   ├── admin.html            # Admin dashboard (with localStorage)
│   ├── script.js             # Frontend logic + Electron integration
│   ├── style.css             # Styles + Electron titlebar styles
│   └── ...
├── package.json              # Electron build config + dependencies
├── build/                    # Build assets (icon.icns, etc.)
└── dist/                     # Generated app & DMG installer
```

## Troubleshooting

### "Port 3000 already in use"
The Express server may already be running:
```bash
# Kill existing process
lsof -i :3000 | grep -v COMMAND | awk '{print $2}' | xargs kill -9

# Try again
npm start
```

### "Electron not found"
Make sure you ran `npm install`:
```bash
npm install
electron
```

### Videos not saving
Check permissions:
```bash
ls -la ~/Library/Application\ Support/
```

Ensure the `phishing-awareness-demo` folder exists and is writable.

### App won't open on macOS
If you get "App is damaged" error:
```bash
# Grant permissions
xattr -rd com.apple.quarantine /Applications/Phishing\ Awareness\ Demo.app
```

## Distribution

### Sharing the `.dmg` File

1. Build the app:
```bash
npm run build:mac
```

2. Find the DMG file:
```bash
ls -lh dist/*.dmg
```

3. Share the DMG file with users:
   - Users can download it
   - Double-click to mount the DMG
   - Drag the app to `/Applications`
   - Launch from Applications or Spotlight

### Signing (Optional but Recommended)

For distribution, you may want to code-sign the app:

1. Get a Developer ID from Apple
2. Update `package.json` build config:
```json
"build": {
  "mac": {
    "certificateFile": "path/to/certificate.p12",
    "certificatePassword": "password"
  }
}
```

3. Build:
```bash
npm run build:mac
```

## Architecture

### Main Process (electron-main.js)
- Starts Express server on available port
- Creates Electron window
- Manages IPC communication
- Handles file operations for video storage

### Renderer Process (HTML/JavaScript)
- Runs in the Electron window
- Makes API calls to Express server
- Manages UI and user interactions
- Uses IPC to communicate with main process

### Express Backend (server.js)
- Runs inside the Electron app
- Provides `/collect` endpoint for demo data
- Provides `/api/admin/data` endpoint for dashboard
- No public network exposure (internal to app)

## Security Considerations

✅ **Context Isolation**: Renderer can't access Node.js APIs directly
✅ **Preload Script**: Secure IPC bridge between processes
✅ **localStorage**: Data isolated per user on their machine
✅ **No Remote Code**: All code bundled, nothing downloaded at runtime
✅ **File Permissions**: Videos stored in user's Application Support folder

## Performance

- App startup: ~2 seconds
- Demo recording: ~20 seconds (2x10-sec videos)
- Memory usage: ~150-200 MB (typical Electron app)
- Data transfer: All local, no network dependency

## Next Steps

1. **Test locally**: `npm start`
2. **Build DMG**: `npm run build:mac`
3. **Share with participants**: Give them the `.dmg` file
4. **Run app**: They double-click and it works with no setup
5. **Check dashboard**: Navigate to `http://localhost:3000/admin` in the app

## Support

For issues with:
- **Electron**: https://www.electronjs.org/docs
- **electron-builder**: https://www.electron.build/
- **Express**: https://expressjs.com/

---

**Last Updated**: December 15, 2025
**Status**: Ready for production use
