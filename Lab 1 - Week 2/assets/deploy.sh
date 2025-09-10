#!/bin/bash

# Stop script if any command fails
set -e

echo "Starting deployment process..."

echo "1. Building the react app..."
npm run build

echo "2. Adding changes to git..."
git add .

echo "3. Committing changes..."
# shellcheck disable=SC2162
read -p "Enter commit message: " commitMessage
if [ -z "$commitMessage" ]; then
    commitMessage="Deploying changes"
fi
git commit -m "$commitMessage"

echo "4. Pushing to GitHub.."
git push origin main

echo "Deployment process complete!"
echo "Check Netlify for your live site."