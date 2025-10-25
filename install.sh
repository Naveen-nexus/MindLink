#!/bin/bash

echo "================================================"
echo "  MindLink - Quick Installation Script"
echo "================================================"
echo ""

echo "[1/4] Installing Frontend Dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend installation failed!"
    exit 1
fi
echo "✓ Frontend dependencies installed successfully!"
echo ""

echo "[2/4] Installing Backend Dependencies..."
cd ../backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Backend installation failed!"
    exit 1
fi
echo "✓ Backend dependencies installed successfully!"
echo ""

echo "[3/4] Checking for .env files..."
cd ../frontend
if [ ! -f .env ]; then
    echo "⚠️  WARNING: Frontend .env file not found!"
    echo "Please copy .env.example to .env and fill in your Firebase credentials"
    echo ""
fi

cd ../backend
if [ ! -f .env ]; then
    echo "⚠️  WARNING: Backend .env file not found!"
    echo "Please copy .env.example to .env"
    echo ""
fi

echo "[4/4] Installation Complete!"
echo ""
echo "================================================"
echo "  Next Steps:"
echo "================================================"
echo ""
echo "1. Create a Firebase project at https://console.firebase.google.com"
echo "2. Copy .env.example to .env in both frontend and backend folders"
echo "3. Fill in your Firebase credentials in the .env files"
echo "4. Run 'npm run dev' in both frontend and backend folders"
echo ""
echo "For detailed setup instructions, see QUICKSTART.md"
echo ""
echo "================================================"
echo ""
echo "🎉 Ready to start! Run these commands in separate terminals:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend && npm run dev"
echo ""
echo "================================================"
