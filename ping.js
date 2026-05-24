/**
 * Render Keep-Alive Ping Script
 * Features:
 * - Timezone-aware active hours validation
 * - Randomized offsets to emulate natural user traffic
 * - Configurable active windows
 */

const https = require('https');

// ─── CONFIGURATION ──────────────────────────────────────────────────────────

// Your deployed Render API root health URL (no trailing slash)
const TARGET_URL = process.env.RENDER_URL || 'https://prepforge-api.onrender.com/api/health';

// Target Timezone (e.g., 'Asia/Kolkata', 'America/New_York', 'UTC')
const TIMEZONE = process.env.TIMEZONE || 'Asia/Kolkata';

// Active hours windows (Start Hour to End Hour, 24-hour format)
// Currently configured to meet your exact requested schedule:
// - Window 1: 8:00 AM to 12:00 PM (8 to 12)
// - Window 2: 5:00 PM to 2:00 AM next day (17 to 2)
const ACTIVE_WINDOWS = [
  { start: 8, end: 12 },
  { start: 17, end: 2 } // 17 is 5 PM, 2 is 2 AM next day
];

// Random delay range in milliseconds (0 to 4 minutes)
const MIN_DELAY_MS = 0;
const MAX_DELAY_MS = 4 * 60 * 1000; // 4 minutes in ms

// ─── HELPER FUNCTIONS ────────────────────────────────────────────────────────

function getLocalHour(timezone) {
  const options = { hour: 'numeric', hour12: false, timeZone: timezone };
  const formatter = new Intl.DateTimeFormat('en-US', options);
  return parseInt(formatter.format(new Date()), 10);
}

function isInsideActiveWindows(hour) {
  return ACTIVE_WINDOWS.some(({ start, end }) => {
    if (start < end) {
      // Standard window (e.g. 8 to 12)
      return hour >= start && hour < end;
    } else {
      // Over-midnight window (e.g. 17 to 2)
      return hour >= start || hour < end;
    }
  });
}

function sendPing(url) {
  console.log(`📡 Sending ping to: ${url}`);
  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      console.log(`✅ Success! Response status code: ${res.statusCode}`);
      console.log(`💬 Response body: ${data}`);
    });
  }).on('error', (err) => {
    console.error(`❌ Error sending request: ${err.message}`);
  });
}

// ─── EXECUTION FLOW ──────────────────────────────────────────────────────────

const currentHour = getLocalHour(TIMEZONE);
console.log(`🕒 Current local hour in ${TIMEZONE}: ${currentHour}:00`);

if (!isInsideActiveWindows(currentHour)) {
  console.log('💤 Outside active hour windows. Sleeping container is allowed. Exiting.');
  process.exit(0);
}

// Calculate random delay to prevent fixed-interval finger-printing
const delay = Math.floor(Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS + 1) + MIN_DELAY_MS);
const delayMinutes = (delay / 1000 / 60).toFixed(2);

console.log(`⏳ Inside active hours! Initiating random delay: ${delayMinutes} minutes before ping...`);

setTimeout(() => {
  sendPing(TARGET_URL);
}, delay);
