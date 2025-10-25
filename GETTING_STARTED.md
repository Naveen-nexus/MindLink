# 🎉 Getting Started with MindLink

Welcome to MindLink! This guide will help you get the application running in just a few minutes.

## 📋 What You'll Need

Before starting, make sure you have:
- ✅ Node.js v16 or higher installed ([Download here](https://nodejs.org/))
- ✅ A code editor (VS Code recommended)
- ✅ A Firebase account (free tier is fine)
- ✅ 15-20 minutes of setup time

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies

**Windows Users:**
```bash
# Double-click the install.bat file
# OR run in Command Prompt/PowerShell:
install.bat
```

**Mac/Linux Users:**
```bash
# Make the script executable
chmod +x install.sh

# Run the installation
./install.sh
```

**Manual Installation:**
```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

---

### Step 2: Set Up Firebase

#### A. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `MindLink` (or any name you like)
4. Disable Google Analytics (optional, for faster setup)
5. Click **"Create project"**

#### B. Enable Authentication

1. In your Firebase project, click **"Authentication"** in the left sidebar
2. Click **"Get started"**
3. Enable **"Email/Password"** sign-in method
4. (Optional) Enable **"Google"** sign-in for OAuth

#### C. Create Firestore Database

1. Click **"Firestore Database"** in the left sidebar
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select a location (choose closest to you)
5. Click **"Enable"**

#### D. Get Firebase Configuration

1. Click the **gear icon** (⚙️) next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon** (`</>`)
5. Register app name: `MindLink Frontend`
6. Click **"Register app"**
7. **Copy the configuration** - you'll need these values!

It should look like this:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

#### E. Get Service Account Key (for Backend)

1. Still in **Project Settings**
2. Click **"Service accounts"** tab
3. Click **"Generate new private key"**
4. Click **"Generate key"** in the popup
5. A JSON file will download
6. **Rename it to** `serviceAccountKey.json`
7. **Move it to** the `backend` folder of your project

---

### Step 3: Configure Environment Variables

#### A. Frontend Environment

1. Navigate to the `frontend` folder
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` in your code editor
4. Fill in your Firebase config values from Step 2D:

```env
VITE_FIREBASE_API_KEY=AIza...your_actual_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
VITE_API_BASE_URL=http://localhost:5000/api
```

#### B. Backend Environment

1. Navigate to the `backend` folder
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` in your code editor
4. Basic configuration:

```env
PORT=5000
NODE_ENV=development
```

5. (Optional) Add OpenAI API key for enhanced AI features:
```env
OPENAI_API_KEY=sk-your_openai_key_here
```

> **Note:** The app works without OpenAI using fallback algorithms!

---

### Step 4: Run the Application

You need **TWO separate terminal windows**:

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

✅ You should see:
```
🚀 MindLink Backend Server running on port 5000
📡 API URL: http://localhost:5000/api
```

#### Terminal 2 - Frontend Development Server

```bash
cd frontend
npm run dev
```

✅ You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

### Step 5: Open the Application

1. Open your browser
2. Go to: **http://localhost:3000**
3. You should see the **MindLink landing page**!

---

## 🧪 Test the Application

### Test 1: Sign Up
1. Click **"Get Started Free"**
2. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
3. Click **"Sign Up"**
4. ✅ You should be redirected to the dashboard

### Test 2: Mood Check-in
1. Click **"Mood Check-in"** card
2. Type: `I'm feeling happy and grateful today!`
3. Click **"Analyze My Mood"**
4. ✅ You should see emotion detected and AI suggestion

### Test 3: AI Chat
1. Go back to Dashboard
2. Click **"AI Companion"**
3. Type: `Can you teach me a breathing exercise?`
4. Click send
5. ✅ AI should respond with breathing instructions

### Test 4: Community
1. Go back to Dashboard
2. Click **"Community"**
3. Type a positive message
4. Click **"Post to Community"**
5. ✅ Your post should appear in the feed

### Test 5: Resources
1. Go back to Dashboard
2. Click **"Resources"**
3. ✅ You should see wellness videos and articles

---

## ✅ Verification Checklist

- [ ] Backend runs without errors
- [ ] Frontend loads at http://localhost:3000
- [ ] Can create an account
- [ ] Can log in
- [ ] Dashboard displays
- [ ] Mood check-in works
- [ ] AI chat responds
- [ ] Community posts visible
- [ ] Resources load

---

## 🐛 Troubleshooting

### Problem: "Firebase not initialized"

**Solution:**
- Check that `.env` file exists in `frontend` folder
- Verify all Firebase config values are filled in
- Make sure there are no extra quotes or spaces
- Restart the frontend dev server

### Problem: "CORS error"

**Solution:**
- Make sure backend is running on port 5000
- Check that `VITE_API_BASE_URL=http://localhost:5000/api` in frontend `.env`
- Restart both servers

### Problem: "Module not found"

**Solution:**
```bash
# Delete node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install

cd ../backend
rm -rf node_modules package-lock.json
npm install
```

### Problem: "Port already in use"

**Solution:**
- Frontend: Change port in `vite.config.js`
- Backend: Change `PORT=5001` in backend `.env`

### Problem: "OpenAI API error"

**Solution:**
- The app works without OpenAI! It uses fallback responses
- If you want AI features, add a valid OpenAI API key
- Get one at https://platform.openai.com/

---

## 🎨 Optional: Enhance AI Features

To enable advanced AI features:

1. Create OpenAI account at https://platform.openai.com/
2. Go to API Keys section
3. Create new API key
4. Add to **both** `.env` files:

Frontend `.env`:
```env
VITE_OPENAI_API_KEY=sk-...
```

Backend `.env`:
```env
OPENAI_API_KEY=sk-...
```

5. Restart both servers

---

## 📚 Next Steps

Now that MindLink is running:

1. **Explore the features** - Try all pages and features
2. **Read the documentation**:
   - `README.md` - Full documentation
   - `FEATURES.md` - Complete feature list
   - `DEPLOYMENT.md` - Deploy to production
   - `DESIGN_SYSTEM.md` - UI/UX guidelines

3. **Customize**:
   - Change colors in `tailwind.config.js`
   - Add new features
   - Modify AI prompts

4. **Deploy**:
   - Follow `DEPLOYMENT.md` for production setup
   - Deploy frontend to Vercel/Netlify
   - Deploy backend to Render/Heroku

---

## 💡 Tips

- **Chrome DevTools**: Use for debugging (F12)
- **Browser Console**: Check for errors
- **Terminal**: Watch for backend errors
- **Firebase Console**: View database in real-time

---

## 🆘 Need Help?

- 📖 Check `README.md` for detailed info
- 🚀 See `QUICKSTART.md` for rapid setup
- 🏗️ Read `DEPLOYMENT.md` for production
- 📋 Review `FEATURES.md` for feature details

---

## 🎉 You're All Set!

Congratulations! MindLink is now running on your local machine.

**Enjoy building a wellness companion that helps people! 💙**

---

### Quick Command Reference

```bash
# Start Backend
cd backend && npm run dev

# Start Frontend
cd frontend && npm run dev

# Install Dependencies
npm install

# Build for Production
npm run build
```

---

**Happy Coding! 🚀**
