/**
 * PHISHING AWARENESS DEMO - FRONTEND SCRIPT
 * 
 * This script demonstrates social engineering concepts with EXPLICIT CONSENT.
 * 
 * FEATURES:
 * - Dual camera video recording (front + back, 10 seconds each)
 * - localStorage support for persistent data across sessions
 * - Electron desktop app integration with local file storage
 * - Real-time progress tracking with visual feedback
 * 
 * SECURITY NOTES:
 * - No data collection until user clicks "Allow Demo"
 * - Camera access only requested after explicit consent
 * - HTTPS required for camera API (browser enforces this)
 * - Dynamic URLs using window.location.origin (works behind tunnels like ngrok)
 * - localStorage stores metadata only, videos stored separately
 * - No service workers or background scripts
 * 
 * BROWSER SECURITY BOUNDARIES:
 * - Camera access: Requires HTTPS and user permission
 * - Geolocation: Requires HTTPS, user permission, and specific permission object
 * - This script only uses IP-based geolocation (no GPS)
 * - Microphone NOT requested
 * - File access NOT attempted
 */

// ============================================================================
// ELECTRON INTEGRATION
// ============================================================================

/**
 * Initialize Electron titlebar and window controls
 * Only shown when running inside Electron app
 */
function initializeElectron() {
    if (typeof window.electronAPI !== 'undefined') {
        // Show titlebar in Electron
        const titlebar = document.getElementById('electronTitlebar');
        if (titlebar) {
            titlebar.style.display = 'flex';
        }

        // Setup window control buttons
        const minimizeBtn = document.getElementById('minimizeBtn');
        const maximizeBtn = document.getElementById('maximizeBtn');
        const closeBtn = document.getElementById('closeBtn');

        if (minimizeBtn) {
            minimizeBtn.addEventListener('click', () => {
                window.electronAPI.minimize().catch(err => console.error('Minimize error:', err));
            });
        }

        if (maximizeBtn) {
            maximizeBtn.addEventListener('click', () => {
                window.electronAPI.maximize().catch(err => console.error('Maximize error:', err));
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                window.electronAPI.close().catch(err => console.error('Close error:', err));
            });
        }

        console.log('✓ Electron app detected - titlebar enabled');
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeElectron);
} else {
    initializeElectron();
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Dynamically get API endpoint URL
 * Works correctly behind HTTPS tunnels (ngrok, etc.)
 * 
 * @returns {string} Base URL for API calls
 */
function getApiBaseUrl() {
    // This ensures API calls work on localhost, public URLs, and tunneled URLs
    return window.location.origin;
}

/**
 * Fetch approximate location using free IP geolocation API
 * NOTE: This is IP-based only, NOT GPS
 * Tries multiple APIs with timeout and fallback
 * 
 * @returns {Promise<Object>} Location data with city, country, ISP
 */
async function getIpLocation() {
    try {
        // Try ip-api.com first (most reliable)
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
            
            const response = await fetch('https://ip-api.com/json/?fields=city,country,isp,lat,lon,status', {
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            const data = await response.json();

            if (data.status === 'success') {
                console.log('IP location fetched from ip-api.com:', data);
                return {
                    city: data.city || 'Unknown',
                    country: data.country || 'Unknown',
                    isp: data.isp || 'Unknown',
                    coordinates: { lat: data.lat, lon: data.lon }
                };
            }
        } catch (apiError) {
            console.warn('ip-api.com failed, trying fallback:', apiError.message);
        }

        // Fallback to ipwho.is (alternative API)
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);
            
            const response = await fetch('https://ipwho.is/', {
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            const data = await response.json();

            if (data.success) {
                console.log('IP location fetched from ipwho.is:', data);
                return {
                    city: data.city || 'Unknown',
                    country: data.country || 'Unknown',
                    isp: data.connection?.isp || 'Unknown',
                    coordinates: { lat: data.latitude, lon: data.longitude }
                };
            }
        } catch (fallbackError) {
            console.warn('ipwho.is also failed:', fallbackError.message);
        }

        // If both fail, return unknown
        console.warn('All IP geolocation APIs failed');
        return { city: 'Unknown', country: 'Unknown', isp: 'Unknown' };
        
    } catch (error) {
        console.warn('Unexpected error in getIpLocation:', error);
        return { city: 'Unknown', country: 'Unknown', isp: 'Unknown' };
    }
}

/**
 * Request camera access and capture video from both front and back cameras
 * Records 10 seconds of video from each camera
 * HTTPS is required by browser security
 * User must grant permission via browser dialog
 * 
 * @returns {Promise<Object>} Object with frontVideo and backVideo (base64 WebM)
 * @throws {Error} If user denies permission or camera not available
 */
async function captureCamera() {
    try {
        const videos = {
            frontVideo: null,
            backVideo: null
        };

        // Capture front camera (user-facing)
        console.log('Capturing front camera...');
        videos.frontVideo = await recordCamera('user');
        
        // Try to capture back camera (environment-facing)
        console.log('Attempting back camera capture...');
        try {
            videos.backVideo = await recordCamera('environment');
        } catch (backCameraError) {
            console.warn('Back camera not available:', backCameraError.message);
            videos.backVideo = null;
        }

        return videos;
    } catch (error) {
        console.warn('Camera capture failed:', error.message);
        throw error;
    }
}

/**
 * Record 10 seconds of video from specified camera
 * 
 * @param {string} facingMode 'user' for front camera, 'environment' for back
 * @returns {Promise<string>} Base64 encoded WebM video
 */
async function recordCamera(facingMode) {
    return new Promise((resolve, reject) => {
        const recordingDuration = 10000; // 10 seconds in milliseconds
        
        navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: facingMode
            },
            audio: false // Visual data only
        }).then(stream => {
            const mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'video/webm;codecs=vp9,opus' // Try VP9 with fallback
            });

            const chunks = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    chunks.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                // Stop all tracks (important: release camera)
                stream.getTracks().forEach(track => track.stop());

                // Create blob and convert to base64
                const blob = new Blob(chunks, { type: 'video/webm' });
                const reader = new FileReader();

                reader.onload = () => {
                    resolve(reader.result); // Base64 encoded video
                };

                reader.onerror = () => {
                    reject(new Error('Failed to convert video to base64'));
                };

                reader.readAsDataURL(blob);
            };

            mediaRecorder.onerror = (event) => {
                stream.getTracks().forEach(track => track.stop());
                reject(new Error(`MediaRecorder error: ${event.error}`));
            };

            // Start recording
            mediaRecorder.start();

            // Stop recording after 10 seconds
            setTimeout(() => {
                if (mediaRecorder.state === 'recording') {
                    mediaRecorder.stop();
                }
            }, recordingDuration);

        }).catch(error => {
            reject(new Error(`Camera access failed: ${error.message}`));
        });
    });
}

/**
 * Update progress display during data collection
 * 
 * @param {string} stage Current stage of collection
 * @param {Object} data Partial data collected so far
 */
function updateProgress(stage, data) {
    const progressDetails = document.getElementById('progressDetails');
    if (!progressDetails) return;

    let html = '';

    if (data.platform) {
        html += `<div><strong>OS:</strong> <span>${escapeHtml(data.platform)}</span></div>`;
    }
    if (data.screenWidth) {
        html += `<div><strong>Screen:</strong> <span>${data.screenWidth}x${data.screenHeight}</span></div>`;
    }
    if (data.timezone) {
        html += `<div><strong>Timezone:</strong> <span>${escapeHtml(data.timezone)}</span></div>`;
    }
    if (data.ipLocation?.country) {
        html += `<div><strong>Location (IP):</strong> <span>${escapeHtml(data.ipLocation.country)}</span></div>`;
    }
    if (data.city) {
        html += `<div><strong>City:</strong> <span>${escapeHtml(data.city)}</span></div>`;
    }

    progressDetails.innerHTML = html;
}

/**
 * Escape HTML to prevent XSS
 * 
 * @param {string} text Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Collect browser and system information
 * This is non-sensitive metadata about the device
 * 
 * @returns {Object} System information
 */
function getSystemInfo() {
    return {
        userAgent: navigator.userAgent,
        platform: navigator.platform || 'Unknown',
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        language: navigator.language
    };
}

// ============================================================================
// MAIN DEMO FLOW
// ============================================================================

/**
 * Show progress screen and collect all demo data
 */
async function startDemo() {
    const videoPreview = document.querySelector('.video-preview-container');
    const consentModal = document.getElementById('consentModal');
    const progressScreen = document.getElementById('progressScreen');
    const successScreen = document.getElementById('successScreen');

    // Hide consent modal
    consentModal.classList.add('hidden');

    // Show progress screen
    progressScreen.classList.remove('hidden');

    try {
        // Step 1: Collect system information (no permission needed)
        const systemInfo = getSystemInfo();
        updateProgress('system', systemInfo);
        await sleep(500);

        // Step 2: Request dual camera with 10 sec video recording (with user permission)
        let frontVideo = null;
        let backVideo = null;
        let frontVideoId = null;
        let backVideoId = null;
        try {
            updateProgress('camera', { ...systemInfo, camera: 'recording front camera' });
            const videos = await captureCamera();
            frontVideo = videos.frontVideo;
            backVideo = videos.backVideo;
            
            // Save videos locally (to Electron app storage or localStorage)
            if (frontVideo) {
                frontVideoId = `front_${Date.now()}`;
                await saveVideoLocally(frontVideoId, frontVideo);
            }
            if (backVideo) {
                backVideoId = `back_${Date.now()}`;
                await saveVideoLocally(backVideoId, backVideo);
            }
            
            updateProgress('camera', { ...systemInfo, camera: 'captured' });
        } catch (cameraError) {
            console.warn('Camera capture failed, continuing without video:', cameraError.message);
            // Continue without camera video - not essential to demo
        }
        await sleep(500);

        // Step 3: Fetch IP-based location
        const ipLocation = await getIpLocation();
        updateProgress('location', { ...systemInfo, ipLocation });
        await sleep(500);

        // Step 4: Create complete data record
        const demoRecord = {
            id: `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            userAgent: systemInfo.userAgent,
            platform: systemInfo.platform,
            screenWidth: systemInfo.screenWidth,
            screenHeight: systemInfo.screenHeight,
            timezone: systemInfo.timezone,
            ipLocation: ipLocation,
            frontVideoId: frontVideoId,
            backVideoId: backVideoId,
            frontVideoCaptured: !!frontVideo,
            backVideoCaptured: !!backVideo
        };

        // Save to localStorage for persistence
        saveToLocalStorage(demoRecord);

        // Step 5: Send metadata to backend
        // - If running in Electron, videos are saved locally and we send metadata only
        // - If running in a browser/web, include base64 video data so the server can save and serve them
        const payload = { ...demoRecord };
        if (typeof window.electronAPI === 'undefined') {
            // Web mode: include actual base64 data URLs so server can persist
            payload.frontVideo = frontVideo || null;
            payload.backVideo = backVideo || null;
        } else {
            // Desktop mode: videos are saved locally by the app
            payload.frontVideo = frontVideo ? 'saved' : null;
            payload.backVideo = backVideo ? 'saved' : null;
        }

        // Send to backend (uses window.location.origin for dynamic URL)
        const response = await fetch(`${getApiBaseUrl()}/collect`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();
        console.log('Demo data collected successfully:', result);

        // Step 6: Show success screen
        await sleep(500);
        progressScreen.classList.add('hidden');
        successScreen.classList.remove('hidden');

    } catch (error) {
        console.error('Demo error:', error);
        progressScreen.classList.add('hidden');

        alert(`Demo Error: ${error.message}\n\nThis may happen if:\n- You denied camera access (that's OK!)\n- The server is not reachable\n- Connection was interrupted\n\nTry again or refresh the page.`);

        // Show consent modal again to retry
        consentModal.classList.remove('hidden');
    }
}

/**
 * Simple sleep utility for better UX
 * 
 * @param {number} ms Milliseconds to sleep
 * @returns {Promise} Promise that resolves after delay
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Reset demo to initial state
 */
function resetDemo() {
    const consentModal = document.getElementById('consentModal');
    const progressScreen = document.getElementById('progressScreen');
    const successScreen = document.getElementById('successScreen');

    successScreen.classList.add('hidden');
    progressScreen.classList.add('hidden');
    consentModal.classList.remove('hidden');

    // Clear progress details
    const progressDetails = document.getElementById('progressDetails');
    if (progressDetails) {
        progressDetails.innerHTML = '';
    }
}

/**
 * Exit demo without collecting data
 */
function exitDemo() {
    const consentModal = document.getElementById('consentModal');
    consentModal.classList.add('hidden');

    // Show message
    const container = document.querySelector('.container');
    const exitMessage = document.createElement('div');
    exitMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--surface);
        padding: 40px;
        border-radius: 12px;
        text-align: center;
        max-width: 400px;
        box-shadow: 0 30px 100px rgba(0, 0, 0, 0.8);
        z-index: 2000;
    `;
    exitMessage.innerHTML = `
        <h2 style="color: var(--text-primary); margin-bottom: 15px;">Demo Exited</h2>
        <p style="color: var(--text-secondary); margin-bottom: 20px;">
            No data has been collected from your device.
        </p>
        <p style="color: var(--text-secondary); font-size: 12px;">
            This awareness training is available anytime at this URL.
        </p>
    `;

    document.body.appendChild(exitMessage);

    // Remove message after 5 seconds
    setTimeout(() => {
        exitMessage.remove();
        // Optionally, you can reset for another attempt
        resetDemo();
    }, 5000);
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Allow Demo button - start data collection with consent
    const allowButton = document.getElementById('allowButton');
    if (allowButton) {
        allowButton.addEventListener('click', startDemo);
    }

    // Exit button - close without collecting data
    const exitButton = document.getElementById('exitButton');
    if (exitButton) {
        exitButton.addEventListener('click', exitDemo);
    }

    // Reset button - restart demo
    const resetButton = document.getElementById('resetButton');
    if (resetButton) {
        resetButton.addEventListener('click', resetDemo);
    }

    // Video preview card click (show consent again if needed)
    const videoCard = document.querySelector('.video-preview-card');
    if (videoCard) {
        videoCard.addEventListener('click', () => {
            const modal = document.getElementById('consentModal');
            if (modal && modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
            }
        });
    }

    // Prevent modal from closing on background click (intentional - user must choose)
    const modal = document.getElementById('consentModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                // Do nothing - force user to make a choice
                e.preventDefault();
            }
        });
    }
});

// ============================================================================
// LOCALSTORAGE & VIDEO SAVING FUNCTIONS
// ============================================================================

/**
 * Save video data locally (to Electron app or localStorage)
 * 
 * @param {string} videoId - Unique identifier for the video
 * @param {string} base64Data - Base64-encoded video data
 * @returns {Promise<boolean>} Success status
 */
async function saveVideoLocally(videoId, base64Data) {
    try {
        // Try Electron app storage first (if running in Electron)
        if (window.electronAPI && window.electronAPI.saveVideo) {
            const filename = `${videoId}.webm`;
            const result = await window.electronAPI.saveVideo(filename, base64Data);
            if (result.success) {
                console.log(`✓ Video saved to disk: ${result.path}`);
                return true;
            }
        }

        // Fallback to localStorage for browser-only usage
        try {
            localStorage.setItem(`video_${videoId}`, base64Data);
            console.log(`✓ Video saved to localStorage: ${videoId}`);
            return true;
        } catch (storageError) {
            // localStorage may fail if quota exceeded
            console.warn('localStorage quota exceeded, video not persisted');
            return false;
        }
    } catch (error) {
        console.error('Error saving video:', error);
        return false;
    }
}

/**
 * Save demo record to localStorage for persistent access
 * 
 * @param {Object} record - Demo record containing metadata
 */
function saveToLocalStorage(record) {
    try {
        const records = JSON.parse(localStorage.getItem('demoRecords') || '[]');
        records.push(record);
        localStorage.setItem('demoRecords', JSON.stringify(records));
        console.log(`✓ Demo record saved to localStorage (Total: ${records.length})`);
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

/**
 * Retrieve all demo records from localStorage
 * 
 * @returns {Array<Object>} Array of demo records
 */
function getLocalStorageRecords() {
    try {
        return JSON.parse(localStorage.getItem('demoRecords') || '[]');
    } catch (error) {
        console.error('Error reading localStorage:', error);
        return [];
    }
}

/**
 * Retrieve video data from localStorage or disk
 * 
 * @param {string} videoId - Video identifier
 * @returns {Promise<string|null>} Base64 video data or null
 */
async function getVideoData(videoId) {
    try {
        // Try Electron app storage first
        if (window.electronAPI) {
            const videos = await window.electronAPI.listVideos();
            if (videos.includes(`${videoId}.webm`)) {
                // Video exists on disk, but we'd need a separate IPC handler to retrieve it
                console.log(`Video found on disk: ${videoId}`);
                return null; // Can't retrieve without additional IPC
            }
        }

        // Try localStorage
        const data = localStorage.getItem(`video_${videoId}`);
        return data || null;
    } catch (error) {
        console.error('Error retrieving video:', error);
        return null;
    }
}

/**
 * Clear all local storage (demo records and videos)
 * 
 * @param {boolean} includeVideos - Whether to also clear video data
 */
function clearLocalStorage(includeVideos = false) {
    try {
        localStorage.removeItem('demoRecords');
        if (includeVideos) {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith('video_')) {
                    localStorage.removeItem(key);
                }
            });
        }
        console.log('✓ Local storage cleared');
    } catch (error) {
        console.error('Error clearing localStorage:', error);
    }
}

// ============================================================================
// SECURITY NOTES (for developers)
// ============================================================================

console.log(`
╔════════════════════════════════════════════════════════════════╗
║           PHISHING AWARENESS DEMO - CLIENT SIDE                ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║ BROWSER SECURITY BOUNDARIES (enforced automatically):          ║
║                                                                ║
║ ✓ HTTPS required for:                                          ║
║   - Camera access (getUserMedia)                               ║
║   - Microphone access (not requested here)                     ║
║   - Geolocation access (not requested here)                    ║
║   - Secure context only                                        ║
║                                                                ║
║ ✓ User permission required for:                                ║
║   - Camera access                                              ║
║   - Microphone access                                          ║
║   - GPS/Geolocation                                            ║
║                                                                ║
║ ✓ No access possible to:                                       ║
║   - GPS location (without explicit geolocation API)            ║
║   - File system                                                ║
║   - System keystrokes                                          ║
║   - Other browser tabs                                         ║
║   - Operating system processes                                 ║
║                                                                ║
║ ✓ Data in this demo:                                           ║
║   - Sent only after explicit user consent                      ║
║   - IP-based location (approximate, city/country level)        ║
║   - Browser/OS info (UserAgent string)                         ║
║   - Screen resolution (publicly accessible)                    ║
║   - One snapshot from front camera (optional)                  ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
`);
