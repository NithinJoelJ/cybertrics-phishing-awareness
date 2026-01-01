# 🚀 Quick Start Guide

## Installation (30 seconds)

```bash
cd "/Users/joel/Desktop/Cyber Trics"
npm install
npm start
```

Browser opens to: `http://localhost:3000`

---

## Share Remotely (60 seconds)

### Option A: ngrok (Recommended)

```bash
# Terminal 1
npm start

# Terminal 2
ngrok http 3000
```

Share the HTTPS URL with anyone, anywhere:
```
https://abc123def456.ngrok.io
```

### Option B: CloudFlare Tunnel

```bash
# Terminal 1
npm start

# Terminal 2
cloudflared tunnel --url http://localhost:3000
```

---

## Directory Structure

```
Cyber Trics/
├── server.js           ← Backend logic
├── package.json        ← Dependencies
├── README.md           ← Full documentation
├── DEPLOYMENT.md       ← Deployment guide
├── QUICK_START.md      ← This file
└── public/
    ├── index.html      ← Demo page
    ├── admin.html      ← Admin dashboard
    ├── style.css       ← Styling
    └── script.js       ← Frontend logic
```

---

## Key URLs

| URL | Purpose |
|-----|---------|
| `/` or `/demo` | Demo landing page |
| `/admin` | Admin dashboard |
| `POST /collect` | Data collection endpoint |
| `GET /api/admin/data` | API for dashboard data |

---

## How It Works (User Flow)

1. **User clicks demo link** → Sees generic "video preview" (phishing simulation)
2. **User clicks to play** → Consent modal appears
3. **User reads & chooses:**
   - ✅ "Allow Demo" → Data collection begins
   - ❌ "Exit" → No data collected
4. **If consent granted:**
   - Browser asks for camera permission
   - System info collected
   - Location fetched (IP-based)
   - One camera image captured
5. **Admin sees data** on `/admin` dashboard

---

## Customization Shortcuts

### Change Port
```bash
PORT=8080 npm start
```

### Disable Camera
Edit `public/script.js`, line ~130:
```javascript
let cameraImage = null;  // Skip camera
```

### Change Consent Message
Edit `public/index.html`, search for "Allow Demo"

### Adjust IP Location API
Edit `public/script.js`, function `getIpLocation()`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port in use | `PORT=8080 npm start` |
| Camera not working | Use ngrok (requires HTTPS) |
| Module not found | Run `npm install` |
| Can't reach server remotely | Use ngrok or check firewall |

---

## Data Collected (With Consent Only)

✅ Collected:
- Browser/OS info
- Screen resolution
- Timezone
- IP-based location (city/country)
- One camera snapshot (optional)

❌ NOT collected:
- GPS location
- Keystrokes
- Passwords
- Files
- Microphone audio
- Browsing history

---

## Admin Dashboard

Access: `http://localhost:3000/admin`

Shows:
- Total participants
- Camera captures
- Unique countries
- Full records with timestamps
- Camera images

Data auto-refreshes every 5 seconds.

---

## For Instructors

1. **Before class:** Deploy with ngrok
2. **In class:** Share HTTPS URL
3. **Students:** Open link, see demo, grant consent
4. **During demo:** Show `/admin` dashboard live
5. **Debrief:** Discuss what was collected and why

---

## Security Notes

✅ HTTPS required for camera
✅ User controls permissions
✅ No hidden data collection
✅ Data in memory only (lost on restart)
✅ All browser security enforced

---

## Next Steps

- Read `README.md` for full documentation
- Read `DEPLOYMENT.md` for production setup
- Customize consent message in `index.html`
- Test with multiple users
- Share your experience!

---

**Questions? Check README.md or review inline code comments!**

```
npm start → http://localhost:3000 → Done! 🎉
```
