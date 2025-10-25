# 🚀 Deployment Guide

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd frontend
vercel
```

3. **Add Environment Variables:**
   - Go to Vercel Dashboard > Project > Settings > Environment Variables
   - Add all `VITE_*` variables from `.env`
   - Update `VITE_API_BASE_URL` to your backend URL

4. **Deploy Production:**
```bash
vercel --prod
```

### Option 2: Netlify

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Build:**
```bash
cd frontend
npm run build
```

3. **Deploy:**
```bash
netlify deploy --prod --dir=dist
```

4. **Add Environment Variables:**
   - Go to Netlify Dashboard > Site Settings > Environment Variables
   - Add all `VITE_*` variables

### Option 3: Firebase Hosting

1. **Install Firebase CLI:**
```bash
npm install -g firebase-tools
```

2. **Login:**
```bash
firebase login
```

3. **Initialize:**
```bash
cd frontend
firebase init hosting
# Select existing project
# Public directory: dist
# Single-page app: Yes
# Overwrites: No
```

4. **Build & Deploy:**
```bash
npm run build
firebase deploy --only hosting
```

---

## Backend Deployment

### Option 1: Render (Recommended)

1. **Create Render Account:** https://render.com

2. **Create New Web Service:**
   - Connect your GitHub repository
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **Add Environment Variables:**
   ```
   NODE_ENV=production
   PORT=10000
   OPENAI_API_KEY=your_key
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_PRIVATE_KEY_ID=your_private_key_id
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   FIREBASE_CLIENT_EMAIL=your_client_email
   FIREBASE_CLIENT_ID=your_client_id
   ```

4. **Deploy:** Render auto-deploys on git push

5. **Update Frontend:**
   - Update `VITE_API_BASE_URL` to Render URL
   - Redeploy frontend

### Option 2: Heroku

1. **Install Heroku CLI:**
```bash
npm install -g heroku
```

2. **Login:**
```bash
heroku login
```

3. **Create App:**
```bash
cd backend
heroku create mindlink-api
```

4. **Add Environment Variables:**
```bash
heroku config:set NODE_ENV=production
heroku config:set OPENAI_API_KEY=your_key
heroku config:set FIREBASE_PROJECT_ID=your_project_id
# ... add all Firebase variables
```

5. **Deploy:**
```bash
git push heroku main
```

### Option 3: Railway

1. **Go to:** https://railway.app
2. **Create New Project** from GitHub repo
3. **Add Environment Variables**
4. **Railway auto-deploys**

---

## Firebase Configuration for Production

### Update Firestore Rules

1. Go to Firebase Console > Firestore > Rules

2. **Replace with:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Moods collection
    match /moods/{moodId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    
    // Community posts
    match /communityPosts/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null 
                    && request.resource.data.userId == request.auth.uid
                    && request.resource.data.content.size() > 0
                    && request.resource.data.content.size() < 1000;
      allow update: if request.auth != null && resource.data.userId == request.auth.uid;
      allow delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

3. **Publish** the rules

### Configure Authentication

1. **Add Authorized Domains:**
   - Firebase Console > Authentication > Settings
   - Add your production domain (e.g., `mindlink.vercel.app`)

2. **OAuth Redirect URIs:**
   - Add production URLs for Google sign-in

---

## Environment Variables Checklist

### Frontend (.env)
```env
✓ VITE_FIREBASE_API_KEY
✓ VITE_FIREBASE_AUTH_DOMAIN
✓ VITE_FIREBASE_PROJECT_ID
✓ VITE_FIREBASE_STORAGE_BUCKET
✓ VITE_FIREBASE_MESSAGING_SENDER_ID
✓ VITE_FIREBASE_APP_ID
✓ VITE_API_BASE_URL (production backend URL)
```

### Backend (.env)
```env
✓ NODE_ENV=production
✓ PORT=10000 (or your provider's PORT)
✓ OPENAI_API_KEY (optional)
✓ FIREBASE_PROJECT_ID
✓ FIREBASE_PRIVATE_KEY_ID
✓ FIREBASE_PRIVATE_KEY
✓ FIREBASE_CLIENT_EMAIL
✓ FIREBASE_CLIENT_ID
```

---

## Post-Deployment Checklist

- [ ] Frontend loads correctly
- [ ] Backend API responds at `/api/health`
- [ ] Sign up works
- [ ] Login works
- [ ] Mood check-in saves to database
- [ ] AI chat responds
- [ ] Community posts visible
- [ ] Resources load
- [ ] No CORS errors
- [ ] No console errors
- [ ] Firebase rules active
- [ ] Environment variables set
- [ ] HTTPS enabled

---

## Custom Domain Setup

### Vercel
1. Dashboard > Project > Settings > Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Dashboard > Domain Management
2. Add custom domain
3. Configure DNS

### Firebase
```bash
firebase hosting:site:create your-site-name
# Update firebase.json with site name
firebase deploy
```

---

## Monitoring & Analytics

### Add Google Analytics (Optional)

**Frontend:**
```bash
npm install @analytics/google-analytics
```

### Error Monitoring (Optional)

**Sentry:**
```bash
npm install @sentry/react @sentry/vite-plugin
```

---

## Performance Optimization

1. **Enable Gzip Compression** (Vercel/Netlify do this automatically)

2. **Add CDN** (automatic on Vercel/Netlify)

3. **Optimize Images:**
   - Use WebP format
   - Lazy loading

4. **Code Splitting:**
   - Vite handles this automatically

5. **Caching:**
   - Set proper cache headers

---

## Security Best Practices

✓ All secrets in environment variables
✓ HTTPS only
✓ Firebase rules configured
✓ CORS properly set
✓ Input validation on all endpoints
✓ Rate limiting (add express-rate-limit if needed)
✓ Content moderation active

---

## Troubleshooting Production Issues

### "Firebase initialization failed"
- Check environment variables are set
- Verify values don't have quotes or spaces
- Check Firestore rules allow access

### "API not responding"
- Check backend logs
- Verify backend URL is correct
- Test `/api/health` endpoint

### "CORS errors"
- Add frontend URL to backend CORS config
- Check both HTTP and HTTPS

### "Authentication fails"
- Add domain to Firebase authorized domains
- Check OAuth credentials

---

## Cost Estimation

**Free Tier (Development):**
- Vercel: Free for personal projects
- Render: Free tier available (500 hours/month)
- Firebase: Free tier (50K reads/day)
- OpenAI: Pay-as-you-go (~$0.002 per request)

**Estimated Monthly Cost (Low Traffic):**
- Hosting: $0 (free tiers)
- Firebase: $0 (free tier sufficient)
- OpenAI: $5-20 (depending on usage)

**Total: $5-20/month for moderate usage**

---

## Scaling Considerations

For production scale:
1. Upgrade to Firebase Blaze plan
2. Use Render paid tier or AWS
3. Add Redis for caching
4. Implement rate limiting
5. Add monitoring (Datadog, New Relic)
6. Set up CI/CD pipeline

---

**You're ready to deploy! 🚀**

Questions? Check the main README or open an issue.
