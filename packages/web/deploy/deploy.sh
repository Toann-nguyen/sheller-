#!/bin/bash

# ==============================================================================
# Deployment Script for Web Package
# ==============================================================================

# Target Server Configuration
REMOTE_USER="root"
REMOTE_HOST="103.149.29.17"
REMOTE_PATH="/root/seller/reseller_fe" # Destination path on the VPS

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# Path to the build directory (packages/web/dist) - REMOVED trailing slash
LOCAL_DIST_PATH="$SCRIPT_DIR/../dist"

echo "------------------------------------------------------------"
echo "🚀 Deploying 'dist' contents to ${REMOTE_USER}@${REMOTE_HOST}"
echo "📍 Destination: ${REMOTE_PATH}"
echo "📂 Local Source: $LOCAL_DIST_PATH"
echo "------------------------------------------------------------"

# Ensure we are in the directory where the script is located
cd "$(dirname "$0")"

# Check if dist directory exists
if [ ! -d "$LOCAL_DIST_PATH" ]; then
    echo "❌ Error: LOCAL_DIST_PATH '$LOCAL_DIST_PATH' does not exist."
    echo "Please run 'pnpm build' first from packages/web."
    exit 1
fi

# Create remote directory first (ensure parent folders exist)
echo "📁 Ensuring remote directory exists: ${REMOTE_PATH}"
ssh "${REMOTE_USER}@${REMOTE_HOST}" "mkdir -p ${REMOTE_PATH}"

if [ $? -ne 0 ]; then
    echo "❌ Error: Could not create remote directory. Check your SSH connection/permissions."
    exit 1
fi

# Run rsync
# -a: archive mode
# -v: verbose
# -z: compress
# --delete: sync exactly (remove files on remote if they don't exist locally)
rsync -avz --delete --progress "$LOCAL_DIST_PATH" "${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}"

if [ $? -eq 0 ]; then
    echo "------------------------------------------------------------"
    echo "✅ Deployment successful!"
    echo "------------------------------------------------------------"
    
    # Restart all PM2 processes on the VPS
    echo "🔄 Restarting all PM2 processes on server..."
    ssh "${REMOTE_USER}@${REMOTE_HOST}" "pm2 restart all"
    
    if [ $? -eq 0 ]; then
        echo "✅ All PM2 processes restarted successfully."
    else
        echo "⚠️  RSYNC succeeded but PM2 restart failed. Please check the server manually."
    fi
else
    echo "------------------------------------------------------------"
    echo "❌ Deployment failed. Please check your SSH connection."
    echo "------------------------------------------------------------"
    exit 1
fi
