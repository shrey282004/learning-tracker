#!/bin/bash

# Daily Learning Streak Tracker - Quick Start Script

echo "🚀 Starting Daily Learning Streak Tracker..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "🏃 Starting development server..."
echo "📱 Open http://localhost:3000 in your browser"
echo "🛑 Press Ctrl+C to stop the server"
echo ""

npm run dev
