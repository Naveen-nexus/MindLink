# 🧠 MindLink - AI Wellness and Community Support Companion

MindLink is a modern, full-stack AI-powered mental health and emotional support web application. It helps users track their moods, receive personalized AI suggestions, connect with a supportive community, and access wellness resources.

![MindLink Banner](https://img.shields.io/badge/MindLink-AI%20Wellness%20Companion-blue?style=for-the-badge)

## ✨ Features

### 🔐 Authentication
- Email/password signup and login
- Google OAuth integration
- Secure session management with Firebase Auth

### 😊 Mood Analyzer
- Text-based emotion detection
- AI-powered sentiment analysis (OpenAI GPT-3.5)
- Fallback keyword-based analysis
- Real-time emotion visualization with emojis
- Personalized wellness suggestions

### 📊 Wellness Dashboard
- Daily mood trend charts (Recharts)
- Streak tracking for consistent check-ins
- Gamification with badges and achievements
- Beautiful data visualizations

### 💬 AI Chat Companion
- Conversational AI chatbot
- Personalized wellness suggestions
- Breathing exercise guides
- Meditation tips and techniques
- Journaling prompts
- Stress management advice

### 📚 Resource Hub
- Curated YouTube meditation videos
- Categorized wellness content (Stress, Sleep, Focus, Anxiety)
- Search and filter functionality
- Embedded video player

### 🌟 Community Positivity Feed
- Anonymous motivational posts
- Gratitude notes sharing
- Like/reaction system
- AI-powered content moderation
- Toxic content filtering

### 🎮 Gamification
- Daily check-in streaks
- Achievement badges
- Community contributor rewards

### 🎨 Modern UI/UX
- Responsive mobile-first design
- Calming color palette (blues, greens, purples)
- Smooth animations with Framer Motion
- Tailwind CSS styling
- Poppins font for modern typography

## 🛠️ Tech Stack

### Frontend
- **React** 18.2 - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Firebase** - Authentication & Firestore database
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Firebase Admin SDK** - Database & auth management
- **OpenAI API** - AI-powered features
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing

### Database
- **Firebase Firestore** - NoSQL cloud database
- **Firebase Authentication** - User management

### AI Integration
- **OpenAI GPT-3.5** - Emotion detection & chat responses
- **Fallback algorithms** - Keyword-based analysis when API unavailable

## 📁 Project Structure

```
Project_1/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MoodCheck.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── Resources.jsx
│   │   │   └── Community.jsx
│   │   ├── contexts/         # React contexts
│   │   │   └── AuthContext.jsx
│   │   ├── services/         # API services
│   │   │   ├── firebase.js
│   │   │   └── api.js
│   │   ├── config/           # Configuration files
│   │   │   └── firebase.js
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/
│   ├── routes/
│   │   ├── mood.js           # Mood analysis endpoints
│   │   ├── chat.js           # AI chat endpoints
│   │   └── community.js      # Community feed endpoints
│   ├── config/
│   │   └── firebase.js       # Firebase Admin setup
│   ├── server.js             # Express server
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account
- OpenAI API key (optional but recommended)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Project_1
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** (Email/Password and Google)
4. Create a **Firestore Database** (Start in test mode)
5. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll to "Your apps" and click Web icon
   - Copy the config object

6. Download Service Account Key (for backend):
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save as `serviceAccountKey.json` in `/backend` folder

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file in `/frontend`:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_BASE_URL=http://localhost:5000/api
VITE_OPENAI_API_KEY=sk-your_openai_key (optional)
```

Start frontend dev server:
```bash
npm run dev
```

Frontend will run on http://localhost:3000

### 4. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in `/backend`:
```env
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=sk-your_openai_key_here
```

Start backend server:
```bash
npm run dev
```

Backend API will run on http://localhost:5000

### 5. OpenAI API Setup (Optional but Recommended)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account or sign in
3. Go to API Keys section
4. Create a new API key
5. Add to both frontend and backend `.env` files

**Note:** The app works without OpenAI using fallback keyword-based analysis, but AI features are limited.

## 🎯 Usage Flow

### New User Journey:
1. **Sign Up** → Create account with email/password or Google
2. **Dashboard** → View welcome screen and stats
3. **Mood Check-in** → Share feelings and get AI analysis
4. **AI Suggestion** → Receive personalized wellness tips
5. **Chat with AI** → Get breathing exercises, meditation tips
6. **Explore Resources** → Watch wellness videos
7. **Community Feed** → Post positive messages
8. **Earn Badges** → Get rewards for consistent use

## 📱 API Endpoints

### Mood Analysis
```
POST /api/mood/analyze
Body: { text, userId }
Response: { emotion, suggestion }

GET /api/mood/history/:userId
Response: { moods: [...] }
```

### AI Chat
```
POST /api/chat
Body: { message, userId, history }
Response: { response }
```

### Community
```
GET /api/community/posts
Response: { posts: [...] }

POST /api/community/posts
Body: { content, userId, authorName }
Response: { postId, post }

POST /api/community/posts/:postId/like
Body: { userId }
Response: { liked, likeCount }
```

## 🎨 Design System

### Colors
- **Primary (Blue)**: Calm, trustworthy
- **Mint (Green)**: Growth, healing
- **Lavender (Purple)**: Peace, creativity
- **Accent**: Warm oranges for energy

### Typography
- **Font**: Poppins (300, 400, 500, 600, 700)
- **Headings**: Bold, gradient text
- **Body**: Clean, readable

### Components
- Cards with rounded-2xl borders
- Gradient buttons with hover effects
- Glass morphism effects
- Smooth transitions and animations

## 🚢 Deployment

### Frontend (Vercel/Netlify)

**Vercel:**
```bash
cd frontend
npm run build
vercel --prod
```

**Netlify:**
```bash
cd frontend
npm run build
netlify deploy --prod --dir=dist
```

### Backend (Render/Heroku)

**Render:**
1. Connect your GitHub repo
2. Create a new Web Service
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add environment variables

**Heroku:**
```bash
cd backend
heroku create mindlink-api
git subtree push --prefix backend heroku main
```

### Full Firebase Hosting (Alternative)
```bash
firebase init hosting
firebase deploy
```

## 🔒 Security Best Practices

- Environment variables for all sensitive data
- Firebase Security Rules configured
- Input validation on all endpoints
- Content moderation for user posts
- HTTPS only in production
- CORS properly configured

## 🧪 Testing

### Manual Testing Checklist:
- [ ] User can sign up with email
- [ ] User can sign in with Google
- [ ] Mood check-in saves to database
- [ ] AI returns emotion and suggestion
- [ ] Dashboard shows mood chart
- [ ] Chat provides relevant responses
- [ ] Community posts are visible
- [ ] Content moderation blocks toxic posts
- [ ] Resources load and filter correctly
- [ ] Badges are awarded correctly

## 🐛 Troubleshooting

### Firebase Connection Issues
- Check Firebase config in `.env`
- Verify Firestore security rules
- Ensure service account key is correct

### OpenAI API Errors
- Verify API key is valid
- Check API usage limits
- App falls back to keyword analysis if API fails

### CORS Errors
- Check backend CORS configuration
- Verify frontend API URL in `.env`

## 📄 License

MIT License - Feel free to use this project for learning or production.

## 👥 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- Firebase for backend infrastructure
- Tailwind CSS team
- Framer Motion for animations
- Mental health awareness community

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Email: support@mindlink.example

---

**Built with ❤️ for mental wellness and community support**

🌟 Star this repo if you find it helpful!
