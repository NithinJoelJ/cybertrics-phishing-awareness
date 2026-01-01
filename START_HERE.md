# Getting Started Visual Guide

## 🎯 60 Second Start

```
┌─────────────────────────────────────────┐
│  Step 1: Navigate to project            │
│  $ cd "/Users/joel/Desktop/Cyber Trics" │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Step 2: Install dependencies           │
│  $ npm install                          │
│  (Takes ~30 seconds)                    │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Step 3: Start server                   │
│  $ npm start                            │
│  ✓ Server at http://localhost:3000      │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Step 4: Open browser                   │
│  → http://localhost:3000                │
│  → Click demo link and test!            │
│  → Check /admin dashboard               │
└─────────────────────────────────────────┘
```

---

## 🌐 Share Remotely (90 Seconds Extra)

```
┌─────────────────────────────────────────┐
│  Already running: npm start             │
│  ✓ Server at http://localhost:3000      │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Terminal 2: Create tunnel              │
│  $ ngrok http 3000                      │
│                                         │
│  You'll see:                            │
│  Forwarding:                            │
│  https://abc123def456.ngrok.io →       │
│  http://localhost:3000                  │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Copy & share HTTPS URL                 │
│  https://abc123def456.ngrok.io          │
│                                         │
│  ✓ Anyone, anywhere can access          │
│  ✓ Works on different networks          │
│  ✓ Camera works (HTTPS enabled)         │
└─────────────────────────────────────────┘
```

---

## 📱 User Flow Diagram

```
USER PERSPECTIVE:
                        ┌──────────────────┐
                        │  Clicks Demo Link│
                        │   (looks normal) │
                        └────────┬─────────┘
                                 ↓
                        ┌──────────────────┐
                        │ Consent Modal    │
                        │ - Reads notice   │
                        │ - Understands    │
                        │   what happens   │
                        └────────┬─────────┘
                                 ↓
                    ┌────────────────────────────┐
                    │       User Chooses         │
              ┌─────┴─────┐            ┌────────┴─────┐
              │            │            │               │
              ↓            ↓            ↓               ↓
         ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌──────────┐
         │ Allow   │  │ Deny    │  │ Exit    │  │ Granted? │
         │ Demo    │  │ Camera  │  │ (exit)  │  │ (browser)│
         └────┬────┘  └────┬────┘  └────┬────┘  └──────────┘
              │             │            │
              ├─────────────┼────────────┤
              ↓             ↓            ↓
         SUCCESS SCREEN    DATA COLLECTED    NO DATA
         ✓ Completed       ✓ Sent to admin   ✓ Exit clean
```

---

## 🔧 Admin Perspective

```
ADMIN WORKFLOW:

1. SETUP (One time)
   ┌──────────────────────────┐
   │ npm install              │
   │ npm start                │
   │ ngrok http 3000          │
   └──────────────┬───────────┘
                  │
   2. SHARE URL
   ┌──────────────────────────┐
   │ Copy HTTPS URL:          │
   │ https://abc123.ngrok.io  │
   │ Share via email/Slack    │
   └──────────────┬───────────┘
                  │
   3. MONITOR LIVE (During training)
   ┌──────────────────────────┐
   │ Open /admin dashboard    │
   │ Watch data arrive        │
   │ See stats update         │
   └──────────────┬───────────┘
                  │
   4. DEBRIEF (After)
   ┌──────────────────────────┐
   │ Show participants data   │
   │ Discuss findings         │
   │ Teach defenses           │
   └──────────────┬───────────┘
                  │
   5. CLEANUP
   ┌──────────────────────────┐
   │ Server restarts          │
   │ Data automatically        │
   │ deleted (in-memory)      │
   └──────────────────────────┘
```

---

## 📊 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                          │
│  ┌───────────────────────────────────────────────────────┐   │
│  │ 1. User visits demo page                              │   │
│  │ 2. Sees consent modal                                 │   │
│  │ 3. Clicks "Allow Demo"                                │   │
│  │ 4. Browser requests camera permission                 │   │
│  │    (User sees permission dialog - THEY CONTROL THIS)  │   │
│  │ 5. Collects: Browser info, screen size, timezone      │   │
│  │ 6. Fetches: IP-based location (ip-api.com)            │   │
│  │ 7. Captures: One camera image (if permission granted) │   │
│  └──────────────────┬──────────────────────────────────┘   │
│                     │                                         │
│                POST /collect                                  │
│                     │ (JSON)                                  │
│                     ↓                                         │
└──────────────────────────────────────────────────────────────┘
                      │
                      │
        ┌─────────────▼──────────────┐
        │    SERVER (Node.js)         │
        │  ┌───────────────────────┐  │
        │  │ 1. Receives POST      │  │
        │  │ 2. Stores in memory   │  │
        │  │    (array)            │  │
        │  │ 3. Returns success    │  │
        │  │    response           │  │
        │  └───────────────────────┘  │
        │           ▲                  │
        │           │                  │
        │   ┌───────┴────────┐        │
        │   │ /admin endpoint│        │
        │   │ Serves live    │        │
        │   │ dashboard HTML │        │
        │   └─────────────────┘        │
        │                              │
        └──────────────────────────────┘
                      △
                      │
     ┌────────────────▼──────────────┐
     │  ADMIN DASHBOARD (Browser)    │
     │ ┌──────────────────────────┐  │
     │ │ GET /api/admin/data      │  │
     │ │ (fetches all records)    │  │
     │ │                          │  │
     │ │ Displays:                │  │
     │ │ • Total participants     │  │
     │ │ • Camera captures        │  │
     │ │ • Each record with data  │  │
     │ │ • Camera images inline   │  │
     │ │                          │  │
     │ │ Auto-refreshes every 5s  │  │
     │ └──────────────────────────┘  │
     └───────────────────────────────┘
```

---

## 🚀 Deployment Comparison

```
LOCAL TESTING
┌─────────────────────────────────┐
│ npm start                       │
│ http://localhost:3000           │
│                                 │
│ ✓ Quick                         │
│ ✓ Local testing                 │
│ ✗ No HTTPS (camera won't work)  │
│ ✗ Only accessible from your    │
│   computer                      │
└─────────────────────────────────┘

NGROK (RECOMMENDED)
┌─────────────────────────────────┐
│ ngrok http 3000                 │
│ https://abc123.ngrok.io         │
│                                 │
│ ✓ HTTPS automatic               │
│ ✓ Remote access                 │
│ ✓ Different networks            │
│ ✓ Camera works                  │
│ ✓ Easiest setup                 │
│ ✗ URL changes (but can persist) │
│ ✗ Ngrok outage affects you      │
└─────────────────────────────────┘

CLOUD DEPLOY (AWS/Heroku/etc)
┌─────────────────────────────────┐
│ See DEPLOYMENT.md               │
│                                 │
│ ✓ Permanent URL                 │
│ ✓ Professional                  │
│ ✓ Your domain                   │
│ ✗ More setup required           │
│ ✗ May have costs                │
└─────────────────────────────────┘
```

---

## 📋 Checklist: Am I Ready?

```
BEFORE RUNNING:
☐ Node.js installed (run: node --version)
☐ npm available (run: npm --version)
☐ Files extracted to /Users/joel/Desktop/Cyber Trics
☐ Internet connection available

BEFORE SHARING WITH USERS:
☐ Tested locally (http://localhost:3000)
☐ Clicked "Allow Demo" and completed flow
☐ Checked /admin dashboard
☐ Read consent message (customize if needed)
☐ Prepared ngrok tunnel or cloud deployment
☐ Tested remote access on different device
☐ Reviewed ETHICS.md for compliance
☐ Notified participants in advance
☐ Have backup of code

DURING TRAINING:
☐ Server running (npm start)
☐ ngrok tunnel active (if remote)
☐ Admin dashboard on projector/screen
☐ Participants have correct URL
☐ Participants understand they're learning
☐ Recording participation (optional)
☐ Taking notes on observations

AFTER TRAINING:
☐ Saved admin dashboard screenshot (optional)
☐ Collected participant feedback
☐ Deleted data (server will auto-delete on restart)
☐ Sent thank you email
☐ Sent follow-up resources
☐ Documented lessons learned
```

---

## 🔑 Key Files Reference

```
WHAT DO YOU NEED?          WHERE IS IT?
─────────────────────────────────────────────────
Get started in 60s         → QUICK_START.md
Full reference             → README.md
Deploy to cloud            → DEPLOYMENT.md
Legal/compliance           → ETHICS.md
Teaching lesson plans      → INSTRUCTOR_GUIDE.md
Understand the code        → server.js (comments)
Customize the UI           → public/index.html
Customize styling          → public/style.css
Understand the frontend    → public/script.js
Troubleshoot issues        → README.md (section)
Check setup is correct     → node verify-setup.js
Project overview           → PROJECT_OVERVIEW.md
This visual guide          → START_HERE.md
```

---

## 🎯 First Time Setup Checklist

### Terminal 1: Start Server
```bash
cd "/Users/joel/Desktop/Cyber Trics"
npm install                    # Installs express
npm start                      # Starts server
# You'll see:
# Server running at: http://localhost:3000
# (Keep this terminal open)
```

### Browser: Test Demo
```
1. Open: http://localhost:3000
2. You'll see: "Video preview" page
3. Click anywhere: Consent modal appears
4. Click "Allow Demo": Demo starts
5. Click "Deny" when asked for camera (first time)
6. See: Success screen
7. Go to: http://localhost:3000/admin
8. See: 1 record with your data
```

### (Optional) Terminal 2: Go Remote
```bash
# In a new terminal:
ngrok http 3000
# You'll see the HTTPS URL to share
```

---

## 💡 Tip: Quick Reference

```
MOST USEFUL COMMANDS:

npm start
└─ Start the server (http://localhost:3000)

node verify-setup.js
└─ Check all files are correct

ngrok http 3000
└─ Create remote URL (run in separate terminal)

curl http://localhost:3000/api/admin/data
└─ Test API endpoint in terminal
```

---

## ⚡ Quick Troubleshooting

| Problem | Quick Fix |
|---------|-----------|
| "command not found: npm" | Install Node.js |
| "Port 3000 in use" | `PORT=8080 npm start` |
| "Cannot GET /" | Check browser URL is correct |
| "Module not found" | Run `npm install` |
| "Camera not working" | Use ngrok (adds HTTPS) |
| "Admin shows no data" | Someone must click "Allow Demo" first |
| "ngrok not found" | Install ngrok from ngrok.com |

---

## 📞 Need More Help?

```
WHAT DO YOU NEED?
┌─────────────────────────────────────┐
│ I want to START RIGHT NOW           │
│ → Run: npm install && npm start    │
│ → Go to: http://localhost:3000     │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ I need DETAILED INFORMATION         │
│ → Read: README.md                   │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ I need to DEPLOY REMOTELY           │
│ → Read: DEPLOYMENT.md (ngrok section) │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ I'm a TEACHER                       │
│ → Read: INSTRUCTOR_GUIDE.md         │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ I have LEGAL/COMPLIANCE questions   │
│ → Read: ETHICS.md                   │
└─────────────────────────────────────┘
```

---

## ✅ Success Looks Like This

```
✓ Terminal shows: "Server running at http://localhost:3000"
✓ Browser shows: Generic video preview page
✓ Click works: Consent modal appears
✓ Admin works: Dashboard shows your data
✓ Remote works: ngrok URL shows same page
✓ Teaching works: Multiple users on dashboard
```

---

## 🎉 You're Ready!

```
npm install && npm start

Then:

1. Open http://localhost:3000
2. Click the demo
3. Click "Allow Demo"
4. Check /admin
5. See the data
6. Start teaching!
```

**That's it! You've got a complete phishing awareness training tool.** 🚀

---

**Questions? Check README.md or the inline code comments!**

**Ready? Let's go!** 💪
