#!/usr/bin/env node

/**
 * TEST SCRIPT - Verify Phishing Awareness Demo Setup
 * 
 * Run this script to verify all files and configuration are correct.
 * 
 * Usage: node verify-setup.js
 */

const fs = require('fs');
const path = require('path');

const RESET = '\x1b[0m';
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';

/**
 * Verify file exists
 */
function checkFile(filePath, description) {
    const fullPath = path.join(__dirname, filePath);
    const exists = fs.existsSync(fullPath);
    const status = exists ? `${GREEN}✓${RESET}` : `${RED}✗${RESET}`;
    const size = exists ? ` (${fs.statSync(fullPath).size} bytes)` : '';
    console.log(`${status} ${description}${size}`);
    return exists;
}

/**
 * Verify file contains specific text
 */
function checkContent(filePath, text, description) {
    const fullPath = path.join(__dirname, filePath);
    if (!fs.existsSync(fullPath)) {
        console.log(`${RED}✗${RESET} ${description} - File not found`);
        return false;
    }

    const content = fs.readFileSync(fullPath, 'utf8');
    const found = content.includes(text);
    const status = found ? `${GREEN}✓${RESET}` : `${RED}✗${RESET}`;
    console.log(`${status} ${description}`);
    return found;
}

/**
 * Verify directory exists
 */
function checkDir(dirPath, description) {
    const fullPath = path.join(__dirname, dirPath);
    const exists = fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory();
    const status = exists ? `${GREEN}✓${RESET}` : `${RED}✗${RESET}`;
    console.log(`${status} ${description}`);
    return exists;
}

/**
 * Run all checks
 */
function runTests() {
    console.clear();
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║          PHISHING AWARENESS DEMO - SETUP VERIFICATION          ║
╚════════════════════════════════════════════════════════════════╝
    `);

    let passed = 0;
    let failed = 0;

    // Core Files
    console.log(`\n${BLUE}📁 Core Files${RESET}`);
    if (checkFile('server.js', 'server.js - Main backend')) passed++; else failed++;
    if (checkFile('package.json', 'package.json - Dependencies')) passed++; else failed++;
    if (checkFile('README.md', 'README.md - Documentation')) passed++; else failed++;
    if (checkFile('.gitignore', '.gitignore - Git config')) passed++; else failed++;

    // Documentation
    console.log(`\n${BLUE}📚 Documentation${RESET}`);
    if (checkFile('QUICK_START.md', 'QUICK_START.md - Quick guide')) passed++; else failed++;
    if (checkFile('DEPLOYMENT.md', 'DEPLOYMENT.md - Deploy guide')) passed++; else failed++;
    if (checkFile('ETHICS.md', 'ETHICS.md - Compliance guide')) passed++; else failed++;

    // Frontend Files
    console.log(`\n${BLUE}🎨 Frontend Files${RESET}`);
    if (checkDir('public', 'public/ - Frontend directory')) passed++; else failed++;
    if (checkFile('public/index.html', 'index.html - Demo page')) passed++; else failed++;
    if (checkFile('public/admin.html', 'admin.html - Admin dashboard')) passed++; else failed++;
    if (checkFile('public/style.css', 'style.css - Styling')) passed++; else failed++;
    if (checkFile('public/script.js', 'script.js - Frontend logic')) passed++; else failed++;

    // Server Content Verification
    console.log(`\n${BLUE}🔍 Content Verification${RESET}`);
    if (checkContent('server.js', 'express', 'server.js imports Express')) passed++; else failed++;
    if (checkContent('server.js', 'POST /collect', 'server.js has /collect endpoint')) passed++; else failed++;
    if (checkContent('server.js', 'GET /admin', 'server.js has /admin endpoint')) passed++; else failed++;
    if (checkContent('public/index.html', 'Allow Demo', 'index.html has consent button')) passed++; else failed++;
    if (checkContent('public/script.js', 'getUserMedia', 'script.js has camera API')) passed++; else failed++;
    if (checkContent('public/admin.html', 'totalRecords', 'admin.html has data display')) passed++; else failed++;

    // Summary
    console.log(`
╔════════════════════════════════════════════════════════════════╗
    `);
    console.log(`${GREEN}✓ Passed: ${passed}${RESET}`);
    console.log(`${RED}✗ Failed: ${failed}${RESET}`);

    if (failed === 0) {
        console.log(`
${GREEN}All checks passed! ✨${RESET}

Next steps:
  1. npm install
  2. npm start
  3. Open http://localhost:3000
        `);
    } else {
        console.log(`
${YELLOW}Some checks failed. Please verify your setup.${RESET}
        `);
    }

    console.log(`╚════════════════════════════════════════════════════════════════╝
    `);

    return failed === 0;
}

// Run tests
const success = runTests();
process.exit(success ? 0 : 1);
