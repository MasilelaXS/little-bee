#!/bin/bash

# Little Bee Deployment Script
# This script builds the frontend and prepares it for deployment
# alongside the PHP API in the same public_html directory

echo "🚀 Starting Little Bee deployment build..."

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build for production
echo "🔨 Building frontend for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "📁 Deployment structure:"
    echo "   public_html/"
    echo "   ├── api/           (PHP backend files)"
    echo "   ├── assets/        (Built CSS/JS assets)"
    echo "   ├── images/        (Static images)"
    echo "   ├── pdfs/          (PDF documents)"
    echo "   └── index.html     (Main application)"
    echo ""
    echo "📋 Next steps:"
    echo "1. Copy contents of 'dist/' folder to your public_html directory"
    echo "2. Copy 'api/' folder to public_html/api/"
    echo "3. Copy 'assets/' folder to public_html/assets/"
    echo "4. Ensure PHP is configured with proper CORS headers"
    echo "5. Test the deployment at your domain"
    echo ""
    echo "🔧 Environment configuration:"
    echo "   - VITE_USE_API=true (production)"
    echo "   - API endpoints will resolve to /api/ (same domain)"
    echo "   - No CORS issues as frontend and backend share domain"
else
    echo "❌ Build failed!"
    exit 1
fi
