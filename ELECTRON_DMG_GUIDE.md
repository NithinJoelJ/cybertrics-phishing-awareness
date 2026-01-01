# Electron DMG Build Guide

## Overview

This project includes two Electron apps packaged as DMG files for macOS:

1. **Phishing Awareness Demo** - The participant-facing demo app
2. **Phishing Awareness Admin** - The admin dashboard for viewing collected data

Both apps are self-contained and include their own Express server.

## Setup

### Prerequisites

- Node.js 14+ and npm
- macOS for building DMG files
- XCode command line tools (for signing)

### Install Dependencies

```bash
cd "/Users/joel/Desktop/Cyber Trics"
npm install
```

## Development

### Run Demo App (with hot reload)

```bash
npm run dev
```

This launches the participant-facing demo at `http://localhost:3000`

### Run Admin App (with hot reload)

```bash
npm run dev:admin
```

This launches the admin dashboard at `http://localhost:3000/admin`

## Building DMG Files

### Build Both Apps

```bash
npm run build
```

This creates:
- `dist/Phishing Awareness Demo-1.0.0.dmg`
- `dist/Phishing Awareness Admin-1.0.0.dmg`

### Build Demo Only

```bash
npm run build:demo
```

### Build Admin Only

```bash
npm run build:admin
```

## Installation for End Users

### Demo App
1. Open `Phishing Awareness Demo-1.0.0.dmg`
2. Drag "Phishing Awareness Demo" to Applications
3. Open from Applications folder
4. Share the local/network URL with participants

### Admin App
1. Open `Phishing Awareness Admin-1.0.0.dmg`
2. Drag "Phishing Awareness Admin" to Applications
3. Open from Applications folder
4. Connect to the same server as the demo app

## File Structure

```
/Users/joel/Desktop/Cyber Trics/
├── electron-main.js           # Demo app main process
├── preload.js                 # Demo app preload script
├── admin-main.js              # Admin app main process
├── admin-preload.js           # Admin app preload script
├── electron-builder-demo.json # Demo build config
├── electron-builder-admin.json # Admin build config
├── package.json               # Project dependencies
├── public/
│   ├── index.html            # Demo UI
│   ├── admin.html            # Admin dashboard
│   ├── script.js             # Demo logic + localStorage
│   └── style.css             # Shared styles
├── server.js                 # Legacy Express server (not used in Electron)
└── build/
    ├── icon.svg              # Icon source
    ├── icon.png              # Icon (512x512)
    └── icon.icns             # macOS icon
```

## Features

### Demo App
- Dual camera video recording (10 seconds each)
- Browser info collection (UserAgent, screen size, timezone)
- IP-based geolocation
- localStorage persistence
- Embedded Express server
- No terminal/command line needed

### Admin App
- Real-time data dashboard
- Merges server data + localStorage data
- Displays participant information
- Shows collected metadata
- Video file references (saved locally)
- Embedded Express server
- No terminal/command line needed

## Data Storage

### Demo App
- **In-Memory:** Server-side data (cleared on restart)
- **localStorage:** Participant records persist across sessions
- **Disk:** Videos saved to `~/Library/Application Support/Phishing Awareness Demo/demo-data/`

### Admin App
- **In-Memory:** Server-side data (cleared on restart)
- **localStorage:** Shared with demo app
- **Dashboard:** Displays both sources

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, the app automatically tries 3001, 3002, etc.

### localStorage Not Working
localStorage is sandboxed per app. To share data:
- Run both apps and they'll connect to the same server
- OR use the shared localStorage on disk

### Icons Not Showing
Ensure `build/icon.icns` exists. If missing:
```bash
# Convert PNG to ICNS (requires ImageMagick)
sips -s format icns build/icon.png -o build/icon.icns
```

## Deployment

### For Instructors
1. Download the Demo DMG and install
2. Launch the app
3. Share the displayed URL (works across networks with ngrok)
4. Participants complete the demo
5. Download the Admin DMG and install
6. View results in the admin dashboard

### For Remote Testing
1. Use ngrok to tunnel the local server:
```bash
# After launching demo app
ngrok http 3000
```
2. Share the HTTPS URL with participants

## Security Notes

- All data collection requires explicit user consent
- No audio/microphone recording
- No GPS data (IP-based location only)
- HTTPS required for camera access (browser enforces)
- Each app has its own data store
- localStorage is browser-sandboxed

## Building on Windows/Linux

The current config is macOS-focused. To build for other platforms:

```bash
# Windows
npm run build:win

# Linux
npm run build:linux
```

These require the appropriate build tools to be installed.
