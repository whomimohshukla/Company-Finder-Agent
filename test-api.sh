#!/bin/bash

# Test script for Company Finder Agent

echo "🧪 Testing Company Finder Agent..."
echo ""

# Check if server is running
if ! curl -s http://localhost:3000/health > /dev/null; then
    echo "❌ Server is not running!"
    echo "Please start the server first with: npm start"
    exit 1
fi

echo "✅ Server is running"
echo ""
echo "📄 Sending request to find companies..."
echo ""

# Make the API request
curl -X POST http://localhost:3000/api/agent/find-companies \
  -H "Content-Type: application/json" \
  -s | jq '.' || curl -X POST http://localhost:3000/api/agent/find-companies \
  -H "Content-Type: application/json"

echo ""
echo ""
echo "✨ Done!"
