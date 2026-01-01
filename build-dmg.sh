#!/bin/bash

# Build Demo App
echo "🔨 Building Phishing Awareness Demo DMG..."
cd "/Users/joel/Desktop/Cyber Trics"

# Update package.json to point to demo main
jq '.main = "electron-main.js"' package.json > package.json.tmp && mv package.json.tmp package.json

# Build demo
npx electron-builder --config electron-builder-demo.json --publish=never

DEMO_RESULT=$?

# Build Admin App
echo ""
echo "🔨 Building Phishing Awareness Admin DMG..."

# Update package.json to point to admin main
jq '.main = "admin-main.js"' package.json > package.json.tmp && mv package.json.tmp package.json

# Build admin
npx electron-builder --config electron-builder-admin.json --publish=never

ADMIN_RESULT=$?

# Restore package.json to demo (default)
jq '.main = "electron-main.js"' package.json > package.json.tmp && mv package.json.tmp package.json

# Report results
echo ""
echo "=========================================="
if [ $DEMO_RESULT -eq 0 ]; then
    echo "✅ Demo DMG built successfully"
else
    echo "❌ Demo DMG build failed"
fi

if [ $ADMIN_RESULT -eq 0 ]; then
    echo "✅ Admin DMG built successfully"
else
    echo "❌ Admin DMG build failed"
fi
echo "=========================================="
echo ""
echo "📂 Built DMG files are in: dist/"
ls -lh dist/*.dmg 2>/dev/null || echo "No DMG files found"
