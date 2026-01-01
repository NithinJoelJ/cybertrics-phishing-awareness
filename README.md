# Consent-Based Phishing Awareness & Social Engineering Demonstration Tool

## 🎯 Overview

A complete, ethical cybersecurity awareness application that demonstrates how phishing attacks work **with explicit user consent**. Designed for educational training, this tool allows administrators to send a single shareable link to participants, which can work across different networks using HTTPS tunnels (ngrok, CloudFlare Tunnel, etc.).

**Key Feature:** Users see a generic video preview page, click a button, read explicit consent terms, and choose to participate. Only after consent is data collected.

---

## ⚖️ Ethical Framework

This application is **strictly for authorized cybersecurity awareness training** and includes multiple layers of ethical safeguards:

### What It Does
- ✅ Demonstrates social engineering concepts in a safe, controlled environment
- ✅ Requires **explicit written consent** before ANY data collection
- ✅ Collects only non-sensitive, device-level metadata
- ✅ Respects all browser security boundaries
- ✅ Provides clear educational context

### What It Does NOT Do
- ❌ No hidden or background tracking
- ❌ No GPS location collection (IP-based only, city/country level)
- ❌ No keylogging or behavioral monitoring
- ❌ No auto-permission requests
- ❌ No persistent storage (memory only)
- ❌ No unauthorized access to camera, microphone, or files

### Data Collected (Only With Consent)
- Browser and OS information (UserAgent)
- Screen resolution
- Timezone
- IP-based approximate location (city, country, ISP)
- One optional camera snapshot

### Legal & Compliance Notes
- **Use cases:** Internal awareness training, university labs, security workshops
- **Requirements:** Explicit authorization from participants
- **Not suitable for:** Unauthorized testing, security research on external systems
- **Recommendation:** Require written consent and inform participants in advance

---

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ ([Download](https://nodejs.org/))
- npm (included with Node.js)

### Installation & Running

```bash
# Navigate to the project directory
cd "/Users/joel/Desktop/Cyber Trics"

# Install dependencies
npm install

# Start the server
npm start

# Server runs at http://localhost:3000
```

### Local Testing

1. Open browser: `http://localhost:3000`
2. You'll see a video preview page (the phishing simulation)
3. Click anywhere to see the consent modal
4. Choose "Allow Demo" to participate or "Exit" to decline
5. View admin dashboard: `http://localhost:3000/admin`

---

## 🌐 Remote Deployment (ngrok)

### What is ngrok?
ngrok creates a secure tunnel from your local server to a public HTTPS URL, perfect for sharing demos across different networks.

### Installation

```bash
# Install ngrok from https://ngrok.com/download
# Or via Homebrew (macOS)
brew install ngrok/ngrok/ngrok

# Authenticate (one-time setup)
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

### Running the Demo Remotely

```bash
# Terminal 1: Start the Node.js server
npm start
# Server runs at http://localhost:3000

# Terminal 2: Create ngrok tunnel
ngrok http 3000

# ngrok will output something like:
# https://abc123def456.ngrok.io -> http://localhost:3000
```

### Share the URL

```
Public Demo Link: https://abc123def456.ngrok.io
Admin Dashboard: https://abc123def456.ngrok.io/admin
```

Share via WhatsApp, SMS, or email. Users on different networks can access it!

---

## 📁 Project Structure

```
Cyber Trics/
├── server.js              # Express backend with API endpoints
├── package.json           # Node.js dependencies
├── README.md              # This file
└── public/
    ├── index.html         # Main demo page (video preview)
    ├── admin.html         # Admin dashboard
    ├── style.css          # Responsive styling
    └── script.js          # Frontend logic (consent, camera, data)
```

---

## 🔧 Configuration

### Change Port Number

Edit the last line of `server.js`:

```javascript
const PORT = process.env.PORT || 3000;  // Change 3000 to any port
```

Or run with environment variable:

```bash
PORT=8080 npm start
```

### Disable Camera Request

Edit `script.js`, function `captureCamera()`:

```javascript
// Set cameraImage to null to skip camera access
cameraImage = null;
```

### Change Geolocation API

Currently uses `ip-api.com` (free tier). Alternatives:

```javascript
// Option 1: ipstack.com (requires API key)
const response = await fetch('https://api.ipstack.com/...');

// Option 2: GeoIP (no API key, less detailed)
const response = await fetch('https://geolocation-db.com/json/...');
```

---

## 🛡️ Security & Browser Boundaries

All browser security mechanisms are **respected automatically**:

### HTTPS Requirement
- Camera access (`getUserMedia`) **requires HTTPS**
- Microphone access **requires HTTPS**
- When using ngrok, HTTPS is automatic
- Local testing uses HTTP (camera unavailable locally)

### User Permissions
Browser shows explicit permission dialogs:
- "Allow [domain] to use your camera?" → User controls this
- No way to bypass without user action
- User can revoke permissions anytime in browser settings

### No Access Without Permission
- ❌ GPS/Geolocation: Requires explicit geolocation permission
- ❌ Microphone: Only if explicitly requested in `getUserMedia()`
- ❌ File system: Cannot access files
- ❌ System processes: Cannot access OS-level data
- ❌ Other tabs: Cannot see other browser tabs

---

## 📊 API Endpoints

### POST /collect
Receives demo data after user consent.

**Request:**
```json
{
  "userAgent": "Mozilla/5.0...",
  "platform": "MacIntel",
  "screenWidth": 1920,
  "screenHeight": 1080,
  "timezone": "America/New_York",
  "ipLocation": {
    "city": "New York",
    "country": "United States",
    "isp": "Verizon"
  },
  "cameraImage": "data:image/jpeg;base64,..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Demo data received with consent",
  "recordCount": 42
}
```

### GET /api/admin/data
Fetch all collected records for dashboard.

**Response:**
```json
{
  "totalRecords": 42,
  "records": [
    {
      "timestamp": "2025-12-15T10:30:00Z",
      "ipAddress": "203.0.113.42",
      "userAgent": "Mozilla/5.0...",
      "platform": "MacIntel",
      "city": "New York",
      "country": "United States",
      "cameraImage": "data:image/jpeg;base64,..."
    }
  ]
}
```

### GET /api/admin/image/:index
Get a specific camera image by record index.

---

## 📚 Educational Learning Points

Participants learn about:

1. **Phishing Tactics**
   - Generic landing pages that appear legitimate
   - Vague calls-to-action ("You're Just One Click Away...")
   - Social engineering psychology

2. **Permission Risks**
   - Why browsers ask for permissions
   - What data websites can access
   - How attackers exploit trust

3. **Data Sensitivity**
   - What's visible to websites (UserAgent, screen size)
   - What requires explicit permission (camera, location)
   - IP-based vs. GPS-based location

4. **Defenses**
   - Always read consent modals
   - Check browser permission dialogs
   - Verify URLs before interacting
   - Be skeptical of urgent requests

---

## 🧪 Testing Scenarios

### Scenario 1: Full Demo (With Camera)
```
1. Open demo link
2. Read consent modal
3. Click "Allow Demo"
4. Grant camera permission when prompted
5. See data collected on admin dashboard
```

### Scenario 2: No Camera
```
1. Open demo link
2. Click "Allow Demo"
3. DENY camera permission
4. Data still collected (without image)
5. Admin shows "Camera: Not captured"
```

### Scenario 3: Exit Early
```
1. Open demo link
2. Read consent modal
3. Click "Exit (No Data Collected)"
4. No data appears on admin dashboard
```

### Scenario 4: Multiple Networks
```
Terminal 1 (Network A): npm start
Terminal 2: ngrok http 3000
→ Share HTTPS URL with users on Network B
→ Users see demo, data collected in memory
→ Admin views all records regardless of network
```

---

## 🐛 Troubleshooting

### "Camera access not working"
- Camera only works over HTTPS
- Local testing: Camera unavailable on `http://localhost:3000`
- Solution: Use ngrok tunnel (automatic HTTPS)

### "Module not found: express"
```bash
npm install
```

### "Port 3000 already in use"
```bash
PORT=8080 npm start
```

### "ngrok tunnel timing out"
- Check firewall/network
- Verify `http://localhost:3000` works locally first
- Restart ngrok tunnel

### "Admin dashboard shows no data"
- Ensure someone clicked "Allow Demo" first
- Check browser console for errors
- Verify API endpoint: `http://localhost:3000/api/admin/data`

---

## 🔐 Production Deployment

For real-world security awareness training:

### Recommended Additions
1. **Authentication for admin dashboard**
   ```javascript
   // Add API key or OAuth
   if (!req.headers['x-api-key'] === process.env.API_KEY) {
     return res.status(401).json({ error: 'Unauthorized' });
   }
   ```

2. **Rate limiting**
   ```bash
   npm install express-rate-limit
   ```

3. **CORS configuration**
   ```javascript
   const cors = require('cors');
   app.use(cors());
   ```

4. **Environment variables**
   ```bash
   PORT=3000
   API_KEY=your-secret-key
   ```

5. **Persistent storage** (if needed)
   - PostgreSQL, MongoDB, or Firebase
   - Currently: In-memory only (lost on restart)

---

## 📝 Example Deployment Steps

### For Company Awareness Training

1. **Prepare participants**
   - Email: "You'll receive a security awareness demo link"
   - Inform: "This is an authorized educational exercise"
   - Set expectations: "You'll be asked to grant camera permission"

2. **Deploy the demo**
   ```bash
   npm start
   ngrok http 3000
   ```

3. **Share URL**
   - Internal: `https://your-company.ngrok.io`
   - Slack/Email: `https://your-company.ngrok.io`

4. **Monitor participation**
   - Check `/admin` dashboard
   - See real-time data collection
   - Share results in post-training debrief

5. **Debrief**
   - Show participants admin dashboard
   - Discuss what was collected and why
   - Teach defenses

---

## 📞 Support & Contributing

### Reporting Issues
- Check browser console: `F12` → Console tab
- Review server logs in terminal
- Ensure Node.js and npm are up-to-date

### Customization
- Modify consent message: `public/index.html` → `.consent-box`
- Change styling: `public/style.css`
- Adjust data collection: `public/script.js`

---

## 📄 License

MIT License - Free for educational and authorized use.

---

## ⚠️ Final Ethics Reminder

**This tool is only appropriate for:**
- ✅ Authorized internal awareness training
- ✅ University cybersecurity labs with student consent
- ✅ Security workshops with explicit participant approval

**DO NOT use for:**
- ❌ Unauthorized testing on external organizations
- ❌ Deceiving users without consent
- ❌ Collecting data for purposes other than education
- ❌ Bypassing security mechanisms
- ❌ Violating terms of service or regulations (GDPR, CCPA, etc.)

**You are responsible for:**
- ✅ Obtaining written consent from all participants
- ✅ Complying with local data protection regulations
- ✅ Ensuring appropriate use within your organization
- ✅ Securely handling collected data

---

## 🎓 Learn More

- [OWASP: Phishing Prevention](https://owasp.org/www-community/attacks/Phishing)
- [NIST: Cybersecurity Awareness](https://csrc.nist.gov/)
- [WebAuthn: Browser Security APIs](https://webauthn.io/)
- [MDN: getUserMedia API](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

---

**Built with ❤️ for cybersecurity education. Stay secure! 🔒**
