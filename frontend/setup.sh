#!/bin/bash

# Teacher Coordination System - Frontend Setup Script
# This script sets up the React frontend for the Teacher Coordination System

echo "🚀 Setting up Teacher Coordination System Frontend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not available. Please install npm."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create environment file
echo "⚙️ Setting up environment configuration..."
if [ ! -f .env ]; then
    cat > .env << EOF
# API Configuration
REACT_APP_API_URL=http://localhost:8000

# Environment
REACT_APP_ENV=development
EOF
    echo "✅ Created .env file"
else
    echo "ℹ️ .env file already exists"
fi

# Create build directory if it doesn't exist
mkdir -p build

echo ""
echo "🎉 Frontend setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Make sure your backend API is running on http://localhost:8000"
echo "2. Start the development server: npm start"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "🔧 Available commands:"
echo "  npm start     - Start development server"
echo "  npm build     - Build for production"
echo "  npm test      - Run tests"
echo "  npm run eject - Eject from Create React App"
echo ""
echo "📚 For more information, see README.md"
