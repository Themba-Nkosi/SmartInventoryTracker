#!/bin/bash
# Build script for cPanel deployment

echo "Building SKS Business Solutions for cPanel..."

# Create public directory
mkdir -p public

# Build frontend (you'll need to run this locally)
echo "To complete the build:"
echo "1. Run 'npm install' in the frontend folder"
echo "2. Run 'npm run build' in the frontend folder"
echo "3. Copy frontend/dist/* to public/"

# Build backend
cd backend
echo "Building backend..."
npm run build

echo "Build complete!"
echo "Upload the entire cpanel-deployment folder to your cPanel hosting."