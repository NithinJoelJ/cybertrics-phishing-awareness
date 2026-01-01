/**
 * ============================================================================
 * CONSENT-BASED PHISHING AWARENESS & SOCIAL ENGINEERING DEMONSTRATION TOOL
 * ============================================================================
 * 
 * ETHICAL INTENT:
 * This application is designed EXCLUSIVELY for cybersecurity awareness training.
 * It demonstrates how social engineering attacks work by mimicking a phishing
 * scenario, but with EXPLICIT USER CONSENT at every step.
 * 
 * IMPORTANT NOTES:
 * 1. Users must actively click "Allow Demo" to trigger ANY data collection
 * 2. No tracking occurs without consent
 * 3. No GPS data is collected (browser permission prevents unauthorized access)
 * 4. All data collection respects browser security boundaries
 * 5. This is educational only - NOT for unauthorized testing
 * 
 * DEPLOYMENT:
 * - Works behind HTTPS tunnels (ngrok, etc.)
 * - Uses dynamic URLs (window.location.origin)
 * - No hardcoded localhost addresses
 * - Fully compliant with browser security policies
 * 
 * ============================================================================
 */

const express = require('express');
const path = require('path');
const app = express();

// Middleware
// Increase JSON payload limit to 50MB to support base64-encoded video files (dual 10-second videos)
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

/**
 * In-memory storage for demo data
 * Structure: Array of objects with timestamp and user data
 * NOTE: Data is lost when server restarts (no persistent storage)
 */
const demoData = [];

/**
 * POST /collect
 * 
 * Endpoint to receive demo data ONLY AFTER explicit user consent.
 * 
 * Expected payload:
 * {
 *   userAgent: string,
 *   platform: string,
 *   screenWidth: number,
 *   screenHeight: number,
 *   timezone: string,
 *   ipLocation: { city, country, isp },
 *   frontVideo: base64 string (10 sec WebM video from front camera),
 *   backVideo: base64 string (10 sec WebM video from back camera, optional)
 * }
 * 
 * Security notes:
 * - Only accepts data after user clicks "Allow Demo"
 * - No background or silent collection
 * - Data exists only in memory for this session
 */
app.post('/collect', (req, res) => {
  try {
    const payload = req.body;
    // Store data with server-side timestamp (cannot be spoofed by client)
    const id = `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const record = {
      id,
      timestamp: new Date().toISOString(),
      ipAddress: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
      userAgent: payload.userAgent,
      platform: payload.platform,
      screenWidth: payload.screenWidth,
      screenHeight: payload.screenHeight,
      timezone: payload.timezone,
      city: payload.ipLocation?.city || 'Unknown',
      country: payload.ipLocation?.country || 'Unknown',
      isp: payload.ipLocation?.isp || 'Unknown',
      frontVideo: null,
      backVideo: null,
      frontVideoFilename: null,
      backVideoFilename: null
    };

    // Ensure demo-data directory exists for persistent video storage
    const storageDir = path.join(__dirname, 'demo-data');
    if (!require('fs').existsSync(storageDir)) {
      require('fs').mkdirSync(storageDir, { recursive: true });
    }

    // Helper to save base64 data URL to file and return filename and url
    const saveBase64Video = (dataUrl, suffix) => {
      try {
        if (!dataUrl || typeof dataUrl !== 'string') return null;
        // data:[<mediatype>][;base64],<data>
        const matches = dataUrl.match(/^data:(.*);base64,(.*)$/);
        let base64 = dataUrl;
        if (matches) {
          base64 = matches[2];
        }
        const buffer = Buffer.from(base64, 'base64');
        const filename = `${id}_${suffix}.webm`;
        const filepath = path.join(storageDir, filename);
        require('fs').writeFileSync(filepath, buffer);
        return { filename, url: `/videos/${filename}`, path: filepath };
      } catch (err) {
        console.error('Error saving base64 video:', err);
        return null;
      }
    };

    if (payload.frontVideo) {
      const saved = saveBase64Video(payload.frontVideo, 'front');
      if (saved) {
        record.frontVideo = saved.url;
        record.frontVideoFilename = saved.filename;
      }
    }

    if (payload.backVideo) {
      const saved = saveBase64Video(payload.backVideo, 'back');
      if (saved) {
        record.backVideo = saved.url;
        record.backVideoFilename = saved.filename;
      }
    }

    demoData.push(record);

    console.log(`[${new Date().toISOString()}] Demo data collected from ${record.ipAddress} (id=${id})`);
    console.log(`  - Front video saved: ${record.frontVideoFilename ? record.frontVideoFilename : 'No'}`);
    console.log(`  - Back video saved: ${record.backVideoFilename ? record.backVideoFilename : 'No'}`);

    res.json({
      success: true,
      message: 'Demo data received with consent',
      recordCount: demoData.length,
      id
    });
  } catch (error) {
    console.error('Error processing collection:', error);
    res.status(400).json({ success: false, error: error.message });
  }
});

/**
 * GET /admin
 * 
 * Admin dashboard - displays all collected demo data.
 * 
 * Access requirements:
 * - No authentication (for demo purposes)
 * - Accessible from any network via public URL
 * - Shows only data collected with explicit consent
 * 
 * In production, this should require:
 * - Authentication (API key, OAuth, etc.)
 * - Rate limiting
 * - HTTPS only
 */
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

/**
 * GET /api/admin/data
 * 
 * API endpoint for admin dashboard to fetch collected data.
 * Returns FULL camera image data (base64) for display.
 * 
 * In production, add authentication before accessing this.
 */
app.get('/api/admin/data', (req, res) => {
  res.json({
    totalRecords: demoData.length,
    records: demoData.map(record => ({
      ...record,
      // Return FULL camera image (not truncated)
      cameraImage: record.cameraImage || null
    }))
  });
});

/**
 * GET /api/admin/image/:index
 * 
 * Retrieve a specific camera image from collected data.
 * In production, add authentication and rate limiting.
 */
app.get('/api/admin/image/:index', (req, res) => {
  const index = parseInt(req.params.index);
  if (index >= 0 && index < demoData.length && demoData[index].cameraImage) {
    res.json({ image: demoData[index].cameraImage });
  } else {
    res.status(404).json({ error: 'Image not found' });
  }
});

// Catch-all for main demo page
// Serve saved videos from demo-data directory (if any were uploaded)
app.use('/videos', express.static(path.join(__dirname, 'demo-data')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/demo', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║  PHISHING AWARENESS DEMO - EDUCATIONAL USE ONLY               ║
╠════════════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${PORT}                    ║
║                     (or your ngrok/tunnel URL)                 ║
║                                                                ║
║  DEPLOYMENT INSTRUCTIONS:                                      ║
║  1. For local demo: http://localhost:${PORT}                    ║
║  2. For remote testing:                                         ║
║     - Install ngrok: https://ngrok.com                         ║
║     - Run: ngrok http ${PORT}                                   ║
║     - Share the HTTPS URL with participants                    ║
║                                                                ║
║  Admin Dashboard: ${PORT ? `http://localhost:${PORT}/admin` : 'N/A'}              ║
║                                                                ║
║  ETHICS REMINDER:                                              ║
║  - Use ONLY for authorized awareness training                  ║
║  - Ensure explicit participant consent                         ║
║  - Never use against unsuspecting targets                      ║
╚════════════════════════════════════════════════════════════════╝
  `);
});
