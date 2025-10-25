# 🚀 Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js v16+ installed
- [ ] npm or yarn installed
- [ ] Firebase account created
- [ ] (Optional) OpenAI API key

## 5-Minute Setup

### Step 1: Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### Step 2: Firebase Setup (REQUIRED)

1. **Create Firebase Project:**
   - Go to https://console.firebase.google.com/
   - Click "Add Project"
   - Name it "MindLink" or anything you like
   - Disable Google Analytics (optional)

2. **Enable Authentication:**
   - In Firebase Console, go to "Authentication"
   - Click "Get Started"
   - Enable "Email/Password"
   - Enable "Google" (optional)

3. **Create Firestore Database:**
   - Go to "Firestore Database"
   - Click "Create Database"
   - Start in **Test Mode** (for development)
   - Choose a location

4. **Get Firebase Config:**
   - Go to Project Settings (gear icon) > General
   - Scroll to "Your apps" section
   - Click Web icon (</>)
   - Copy the config values

5. **Create Frontend `.env`:**
```bash
cd frontend
# Create .env file
```

Paste this and fill in your values:
```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=mindlink-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mindlink-xxx
VITE_FIREBASE_STORAGE_BUCKET=mindlink-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
VITE_API_BASE_URL=http://localhost:5000/api
```

6. **Get Service Account Key (for Backend):**
   - In Firebase Console, go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save as `serviceAccountKey.json` in `/backend` folder

7. **Create Backend `.env`:**
```bash
cd backend
# Create .env file
```

Paste this:
```env
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=sk-your_key_here_optional
```

### Step 3: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
You should see: `🚀 MindLink Backend Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:3000`

### Step 4: Open Browser

Go to http://localhost:3000 and you'll see the MindLink landing page!

## 🎯 Test the App

1. Click "Get Started Free"
2. Sign up with email/password
3. Check in your mood
4. Get AI suggestions
5. Chat with AI companion
6. Explore resources
7. Post to community

## ⚡ Optional: Add OpenAI for Enhanced AI

1. Go to https://platform.openai.com/
2. Create account and get API key
3. Add to both `.env` files:
   - Frontend: `VITE_OPENAI_API_KEY=sk-...`
   - Backend: `OPENAI_API_KEY=sk-...`

**Note:** App works without OpenAI using keyword-based fallbacks!

## 🐛 Common Issues

### "Firebase not initialized"
- Check `.env` file exists in `/frontend`
- Verify all Firebase config values are correct
- Restart dev server

### "CORS error"
- Backend must be running on port 5000
- Frontend must use `http://localhost:5000/api`
- Check backend console for errors

### "Module not found"
- Run `npm install` in both folders
- Delete `node_modules` and reinstall if needed

### Port already in use
- Frontend: Change port in `vite.config.js`
- Backend: Change port in `.env`

## 📱 Production Deployment

See main README.md for Vercel/Netlify/Render deployment instructions.

## 🎨 Customization

- **Colors:** Edit `tailwind.config.js`
- **Fonts:** Change in `index.html` and `tailwind.config.js`
- **Features:** Add routes in `App.jsx`

## 💡 Tips

- Use Chrome DevTools to debug
- Check browser console for errors
- Check terminal for backend errors
- Firebase Console shows real-time data

## 🆘 Need Help?

- Check main README.md
- Review Firebase documentation
- Open a GitHub issue

---

**You're all set! Enjoy building with MindLink! 🎉**
