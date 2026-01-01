# Deployment Guide - Phishing Awareness Demo

## Quick Reference

| Scenario | Command | Access |
|----------|---------|--------|
| Local dev | `npm start` | `http://localhost:3000` |
| Remote (ngrok) | `ngrok http 3000` | `https://abc123.ngrok.io` |
| Custom port | `PORT=8080 npm start` | `http://localhost:8080` |

---

## 🌍 Deployment Scenarios

### 1. Local Network Only (Same Office, Same WiFi)

```bash
# Terminal 1
npm start
# Server at http://localhost:3000

# Share internally
# - Send link to team members on same network
# - Use computer's local IP: ipconfig getifaddr en0 (macOS)
# - Access: http://192.168.1.100:3000
```

**Pros:** Simple, no external dependencies  
**Cons:** Only works on same network, camera requires HTTPS (unavailable locally)

---

### 2. Remote Access with ngrok (Recommended)

#### 2a. Install ngrok

**macOS (Homebrew):**
```bash
brew install ngrok/ngrok/ngrok
ngrok config add-authtoken YOUR_AUTHTOKEN
```

**macOS (Manual):**
1. Download: https://ngrok.com/download
2. Unzip and move to `/usr/local/bin`
3. Run: `ngrok config add-authtoken YOUR_AUTHTOKEN`

**Windows:**
1. Download: https://ngrok.com/download
2. Unzip
3. Run: `ngrok.exe config add-authtoken YOUR_AUTHTOKEN`

**Linux:**
```bash
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.zip
unzip ngrok-v3-stable-linux-amd64.zip
./ngrok config add-authtoken YOUR_AUTHTOKEN
```

#### 2b. Create Tunnel

```bash
# Terminal 1: Start server
npm start

# Terminal 2: Create tunnel
ngrok http 3000

# Output:
# Session Status                online
# Account                       your@email.com
# Version                       3.3.0
# Region                        United States (us)
# Latency                       72ms
# Web Interface                 http://127.0.0.1:4040
# Forwarding                    https://abc123def456.ngrok.io -> http://localhost:3000
```

**Share the HTTPS URL:** `https://abc123def456.ngrok.io`

#### 2c. Monitor ngrok Traffic

Open: `http://127.0.0.1:4040` (local inspect interface)

---

### 3. CloudFlare Tunnel (Free Alternative)

#### 3a. Install Cloudflared

**macOS:**
```bash
brew install cloudflare/cloudflare/cloudflared
```

**Windows/Linux:**
```bash
# Download from: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
```

#### 3b. Create Tunnel

```bash
# Terminal 1: Start server
npm start

# Terminal 2: Create tunnel
cloudflared tunnel --url http://localhost:3000

# Output:
# Your quick tunnel has been created! Visit it at:
# https://a1b2c3d4e5f6.trycloudflarecom
```

**Pros:** Free, reliable, no account required  
**Cons:** URL changes each time (use `--name` for persistent)

---

### 4. Docker Deployment

#### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

#### Build and Run

```bash
docker build -t phishing-demo .
docker run -p 3000:3000 phishing-demo
```

#### Deploy with Docker Compose

```yaml
version: '3'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

```bash
docker-compose up
```

---

### 5. Heroku Deployment

#### 5a. Install Heroku CLI

```bash
brew tap heroku/brew && brew install heroku
heroku login
```

#### 5b. Deploy

```bash
heroku create your-app-name
git init
git add .
git commit -m "Initial commit"
git push heroku main

# Access at: https://your-app-name.herokuapp.com
```

#### 5c. Update port for Heroku

**In server.js:**
```javascript
const PORT = process.env.PORT || 3000;  // Heroku sets PORT automatically
```

---

### 6. AWS EC2 Deployment

#### 6a. Launch EC2 Instance

```bash
# 1. AWS Console → EC2 → Launch Instance
# 2. Select: Ubuntu 22.04 LTS
# 3. Instance type: t3.micro (free tier eligible)
# 4. Security Group: Allow inbound HTTP (80), HTTPS (443), SSH (22)
# 5. Create key pair, download .pem file
```

#### 6b. Connect & Deploy

```bash
# SSH into instance
ssh -i "your-key.pem" ubuntu@your-instance-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone or upload project
git clone your-repo
cd Cyber\ Trics
npm install

# Install PM2 (process manager)
npm install -g pm2
pm2 start server.js --name "phishing-demo"
pm2 startup
pm2 save

# Install Nginx (reverse proxy)
sudo apt-get install -y nginx
sudo systemctl start nginx
```

#### 6c. Nginx Configuration

**Create `/etc/nginx/sites-available/default`:**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo nginx -t
sudo systemctl restart nginx
```

#### 6d. Enable HTTPS with Let's Encrypt

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

### 7. DigitalOcean App Platform (PaaS)

#### 7a. GitHub Setup

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-repo
git push -u origin main
```

#### 7b. Deploy via Dashboard

1. DigitalOcean Dashboard → Apps → Create App
2. Connect GitHub repository
3. Auto-detects Node.js
4. Configure:
   - Build command: `npm install`
   - Run command: `npm start`
   - Port: `3000`
5. Deploy

**Access at:** `https://your-app.ondigitalocean.app`

---

## 🔐 HTTPS Configuration

### Why HTTPS is Required
- Camera API (`getUserMedia`) requires secure context
- Admin dashboard needs secure connection
- Data in transit should be encrypted

### Local Development (No HTTPS)
```bash
npm start
# http://localhost:3000 (camera unavailable)
```

### Production (HTTPS Required)

#### Option 1: ngrok (Automatic)
```bash
ngrok http 3000
# https://abc123.ngrok.io (automatic HTTPS)
```

#### Option 2: Self-Signed Certificate (Testing)
```bash
# Generate certificate
openssl req -x509 -newkey rsa:4096 -nodes -out cert.pem -keyout key.pem -days 365

# Update server.js
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

https.createServer(options, app).listen(443);
```

#### Option 3: Let's Encrypt (Production)
```bash
sudo certbot certonly --standalone -d yourdomain.com
# Certificates in /etc/letsencrypt/live/yourdomain.com/
```

---

## 📊 Environment Variables

Create `.env` file:

```bash
NODE_ENV=production
PORT=3000
API_KEY=your-secret-key
MAX_REQUESTS_PER_MINUTE=100
```

Update `server.js`:

```javascript
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;
```

Install dotenv:
```bash
npm install dotenv
```

---

## 🔍 Monitoring & Logging

### Option 1: PM2

```bash
npm install -g pm2

# Start
pm2 start server.js --name "phishing-demo"

# Monitor
pm2 monit

# Logs
pm2 logs phishing-demo

# Restart
pm2 restart phishing-demo
```

### Option 2: Systemd (Linux)

Create `/etc/systemd/system/phishing-demo.service`:

```ini
[Unit]
Description=Phishing Awareness Demo
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/home/user/Cyber\ Trics
ExecStart=/usr/bin/npm start
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable phishing-demo
sudo systemctl start phishing-demo
sudo systemctl status phishing-demo
```

---

## 🛡️ Production Checklist

- [ ] HTTPS enabled (ngrok, Let's Encrypt, or reverse proxy)
- [ ] API authentication configured (if sharing admin link)
- [ ] Rate limiting enabled
- [ ] CORS configured appropriately
- [ ] Environment variables set (no hardcoded secrets)
- [ ] Process manager running (PM2, systemd, Docker)
- [ ] Logs being collected
- [ ] Database/file storage if needed
- [ ] Backup strategy
- [ ] Monitoring/alerting configured
- [ ] Data retention policy set
- [ ] Compliance check (GDPR, CCPA, local laws)

---

## 🧪 Testing Deployment

```bash
# Test locally first
npm start
# Open http://localhost:3000

# Test with ngrok
ngrok http 3000
# Share https://abc123.ngrok.io with test user

# Verify endpoints
curl -X GET http://localhost:3000/
curl -X GET http://localhost:3000/admin
curl -X GET http://localhost:3000/api/admin/data

# Test POST /collect
curl -X POST http://localhost:3000/collect \
  -H "Content-Type: application/json" \
  -d '{
    "userAgent": "Test",
    "platform": "Test",
    "screenWidth": 1920,
    "screenHeight": 1080,
    "timezone": "UTC",
    "ipLocation": {"city": "Test", "country": "Test", "isp": "Test"},
    "cameraImage": null
  }'
```

---

## 🚀 Scaling Tips

For many concurrent users:

1. **Load balancing** (multiple server instances)
2. **Persistent storage** (database instead of memory)
3. **CDN** for static assets
4. **Caching** for frequently accessed data
5. **Rate limiting** per IP
6. **Database** for durability

---

**Need help? Check the main README.md or server logs!**
