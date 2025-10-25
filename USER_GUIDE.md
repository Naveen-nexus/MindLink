# 🎯 MindLink - User Flow & Features Guide

## 🚀 User Journey

### New User Flow

```
Landing Page
    ↓
[Get Started] → Sign Up
    ↓
Dashboard (Welcome!)
    ↓
[First Mood Check-in] → Mood Analyzer
    ↓
Emotion Detected + AI Suggestion
    ↓
[Talk to AI] → Chat Companion
    ↓
Wellness Tips & Guidance
    ↓
[Explore Resources] → Resource Hub
    ↓
Watch Videos & Read Articles
    ↓
[Join Community] → Community Feed
    ↓
Share Positivity & Earn Badges 🏆
```

---

## 📱 Page-by-Page Breakdown

### 1. 🏠 Landing Page
**URL:** `/`

**What Users See:**
- Hero section with app name and tagline
- Features showcase (4 key features)
- How it works (3 steps)
- Call-to-action buttons

**Actions:**
- ✅ Sign Up
- ✅ Sign In

**Design:**
- Animated blob background
- Gradient text effects
- Feature cards with icons
- Responsive layout

---

### 2. 📝 Sign Up Page
**URL:** `/signup`

**What Users See:**
- App logo (Sparkles icon)
- Signup form
- Google sign-in option

**Form Fields:**
- Name (text input)
- Email (email input)
- Password (password input, min 6 chars)
- Confirm Password

**Actions:**
- ✅ Create account with email
- ✅ Sign up with Google
- ✅ Navigate to login

**Validation:**
- Passwords must match
- Email format check
- Required field validation

**On Success:**
- Creates user profile in Firestore
- Redirects to Dashboard

---

### 3. 🔐 Login Page
**URL:** `/login`

**What Users See:**
- App logo
- Login form
- Google sign-in option

**Form Fields:**
- Email
- Password

**Actions:**
- ✅ Sign in with email/password
- ✅ Sign in with Google
- ✅ Navigate to signup

**On Success:**
- Loads user profile
- Redirects to Dashboard

---

### 4. 📊 Dashboard
**URL:** `/dashboard`

**What Users See:**

#### Header
- App logo and name
- User greeting
- Logout button

#### Stats Cards (3 cards)
1. **Current Streak** 🔥
   - Shows consecutive days
   - Orange flame icon

2. **Total Check-ins** 📅
   - Lifetime mood entries
   - Green calendar icon

3. **Badges Earned** 🏆
   - Achievement count
   - Purple award icon

#### Mood Trend Chart
- Line chart (last 7 days)
- X-axis: Dates
- Y-axis: Mood score (1-5)
- Tooltip on hover
- Empty state if no data

#### Quick Actions (4 cards)
1. **Mood Check-in** 😊
   - Blue gradient
   - Navigate to mood analyzer

2. **AI Companion** 💬
   - Green gradient
   - Navigate to chat

3. **Resources** 📚
   - Purple gradient
   - Navigate to resources

4. **Community** 👥
   - Orange gradient
   - Navigate to community

**Features:**
- Real-time data updates
- Smooth animations
- Hover effects
- Responsive grid

---

### 5. 😊 Mood Check-in
**URL:** `/mood-check`

#### Step 1: Input Feelings

**What Users See:**
- Back button to dashboard
- Sparkles icon
- Large textarea
- Submit button

**User Actions:**
- Type feelings/thoughts
- Click "Analyze My Mood"

**Loading State:**
- Spinner animation
- "Analyzing..." text

#### Step 2: Results

**What Users See:**
- Large emotion emoji (animated)
- Emotion name (e.g., "Happy")
- Color-coded background
- AI suggestion card
- Action buttons

**Emotion Colors:**
- Happy: Yellow-Orange 😊
- Calm: Blue-Cyan 😌
- Neutral: Gray 😐
- Anxious: Purple-Pink 😰
- Sad: Blue-Indigo 😢
- Stressed: Red-Orange 😫

**Actions:**
- ✅ Talk to AI Companion
- ✅ Back to Dashboard
- ✅ Check in again

**Backend:**
- Saves mood to Firestore
- Updates user stats
- Increments check-in count

---

### 6. 💬 AI Chat Companion
**URL:** `/chat`

**What Users See:**

#### Header
- Back button
- Bot icon
- "AI Wellness Companion" title

#### Chat Messages
- Bot messages (left, white background)
- User messages (right, blue gradient)
- Timestamps
- Bot/User avatars

#### Quick Prompts (scrollable)
- 🧘 Breathing exercise
- 📝 Journaling prompt
- 🎵 Meditation tips
- 💪 Stress relief

#### Input Area
- Text input (expandable)
- Send button
- Typing indicator when AI responds

**AI Capabilities:**
- Breathing exercises
- Meditation guidance
- Journaling prompts
- Stress relief tips
- Anxiety management
- Sleep advice
- Self-care suggestions

**Features:**
- Real-time chat
- Context awareness
- Smooth scrolling
- Mobile-friendly

---

### 7. 📚 Resource Hub
**URL:** `/resources`

**What Users See:**

#### Header
- Back button
- Book icon
- Search bar

#### Category Tabs (5 tabs)
- All Resources
- Stress Relief
- Better Sleep
- Focus & Clarity
- Anxiety Management

#### Resource Grid
- Video cards (with thumbnails)
- Article cards (with icons)
- Duration tags
- Play icons
- Hover effects

#### Video Modal
- Full-width video player
- YouTube embed
- Title and description
- Close button

**Resources Included:**
- 4 guided meditation videos
- 2 wellness articles
- Categorized by topic
- Searchable

**Features:**
- Filter by category
- Search by keyword
- Modal video player
- Responsive grid

---

### 8. 🌟 Community Feed
**URL:** `/community`

**What Users See:**

#### Header
- Back button
- Sparkles icon
- "Positivity Feed" title

#### Create Post Card
- Heart icon
- Text area (max 1000 chars)
- "Post to Community" button
- Tips reminder

#### Feed Posts
- Colorful avatar circles
- Author name (or "Anonymous")
- Post content
- Timestamp
- Like button with count

**Post Display:**
- Newest first
- Colorful avatars (5 colors)
- Author shows for own posts
- "Anonymous" for others

**Actions:**
- ✅ Create post
- ✅ Like/unlike posts
- ✅ View timestamps

**Moderation:**
- Toxic word filtering
- Character limit
- Positive message validation

**Badges:**
- First post → Community Contributor badge

---

## 🎨 Visual Elements

### Color System

**Primary Emotions:**
- Happy: `#FCD34D` → `#F97316` (Yellow-Orange)
- Calm: `#38BDF8` → `#06B6D4` (Blue-Cyan)
- Neutral: `#9CA3AF` → `#6B7280` (Gray)
- Anxious: `#C084FC` → `#EC4899` (Purple-Pink)
- Sad: `#3B82F6` → `#6366F1` (Blue-Indigo)

**UI Colors:**
- Primary: `#0EA5E9` (Blue)
- Mint: `#22C55E` (Green)
- Lavender: `#A855F7` (Purple)
- Orange: `#F97316` (Accent)

### Icons Used

| Feature | Icon | Library |
|---------|------|---------|
| Branding | Sparkles ✨ | Lucide React |
| Wellness | Heart ❤️ | Lucide React |
| Mood | Smile/Frown 😊😢 | Lucide React |
| Chat | MessageCircle 💬 | Lucide React |
| Resources | Book 📚 | Lucide React |
| Community | Users 👥 | Lucide React |
| Streak | Flame 🔥 | Lucide React |
| Stats | TrendingUp 📈 | Lucide React |
| Badges | Award 🏆 | Lucide React |

---

## 🎯 Key Interactions

### Emotion Detection Flow
```
User types message
    ↓
Click "Analyze"
    ↓
Loading state (spinner)
    ↓
Call backend API
    ↓
OpenAI analyzes OR keyword fallback
    ↓
Return emotion + suggestion
    ↓
Display results with animation
    ↓
Save to Firestore
    ↓
Update user stats
```

### Chat Flow
```
User types message
    ↓
Click send OR press Enter
    ↓
Message appears in chat
    ↓
Typing indicator shows
    ↓
Call backend API
    ↓
OpenAI responds OR rule-based fallback
    ↓
AI message appears
    ↓
Scroll to bottom
```

### Community Post Flow
```
User types message
    ↓
Content moderation check
    ↓
If toxic → Alert user
    ↓
If clean → Post to Firestore
    ↓
Award badge (first post)
    ↓
Refresh feed
    ↓
Post appears at top
```

---

## 📊 Database Structure

### Firestore Collections

#### users
```javascript
{
  uid: "user123",
  email: "user@example.com",
  name: "John Doe",
  createdAt: "2025-10-25T10:00:00Z",
  badges: ["community-contributor"],
  streak: 7,
  lastCheckIn: "2025-10-25",
  totalCheckIns: 15
}
```

#### moods
```javascript
{
  userId: "user123",
  emotion: "happy",
  message: "Had a great day!",
  timestamp: "2025-10-25T14:30:00Z"
}
```

#### communityPosts
```javascript
{
  userId: "user123",
  authorName: "John Doe",
  content: "Grateful for today!",
  timestamp: "2025-10-25T15:00:00Z",
  likes: ["user456", "user789"],
  likeCount: 2
}
```

---

## 🎮 Gamification Details

### Streak System
- Counts consecutive days with check-ins
- Resets if a day is missed
- Displayed on dashboard with flame icon

### Badge System
**Current Badges:**
- Community Contributor (first post)

**Future Badges:**
- 7-Day Streak
- 30-Day Streak
- 100 Check-ins
- Daily Journalist
- Meditation Master

### Stats Tracking
- Total check-ins (lifetime)
- Current streak (consecutive days)
- Last check-in date
- Badges earned count

---

## 🔒 Security Features

### Authentication
- Firebase Auth handles sessions
- Protected routes require login
- JWT tokens for API calls

### Data Access
- Users can only read/write their own data
- Community posts readable by all authenticated users
- Firestore security rules enforce access control

### Content Moderation
- Keyword filtering for toxic content
- Character limits on posts
- Validation on all inputs

---

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (1 column)
- **Tablet:** 640px - 1024px (2 columns)
- **Desktop:** > 1024px (3-4 columns)

---

## ✨ Animation Details

### Page Transitions
- Fade in on mount
- Slide up from bottom
- Duration: 0.3s

### Hover Effects
- Cards: lift + shadow increase
- Buttons: slight lift + shadow
- Duration: 0.2s

### Loading States
- Spinner for API calls
- Typing dots for chat
- Skeleton screens possible

---

## 🎯 Success Metrics

**User Engagement:**
- Daily active users
- Average check-ins per user
- Streak lengths
- Community posts per day

**Feature Usage:**
- Most used emotion
- Chat message count
- Resources viewed
- Community likes

---

**This guide covers all user-facing features and interactions in MindLink!**
