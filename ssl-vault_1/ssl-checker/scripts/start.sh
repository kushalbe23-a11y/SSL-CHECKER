#!/bin/bash

# SSL Vault - Quick Start Script
echo "🔐 Starting SSL Vault..."
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from https://nodejs.org"
    exit 1
fi

# Install backend deps if needed
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

echo "✅ Node.js $(node -v) found"
echo "🚀 Starting API server on http://localhost:3001"
echo ""

# Start backend
cd backend
node server.js &
BACKEND_PID=$!
cd ..

sleep 1

# Open frontend
echo "🌐 Opening frontend..."
if command -v xdg-open &> /dev/null; then
    xdg-open frontend/index.html
elif command -v open &> /dev/null; then
    open frontend/index.html
else
    echo "📂 Open frontend/index.html in your browser"
fi

echo ""
echo "SSL Vault is running!"
echo "  API:      http://localhost:3001"
echo "  Frontend: frontend/index.html"
echo ""
echo "Press Ctrl+C to stop..."

trap "kill $BACKEND_PID; echo 'Stopped.'" INT
wait $BACKEND_PID
