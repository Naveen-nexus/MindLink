const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');

// Get community posts
router.get('/posts', async (req, res) => {
  try {
    const { db } = require('../config/firebase');
    const { limit = 50 } = req.query;

    const postsSnapshot = await db.collection('communityPosts')
      .orderBy('timestamp', 'desc')
      .limit(parseInt(limit))
      .get();

    const posts = [];
    postsSnapshot.forEach(doc => {
      posts.push({ id: doc.id, ...doc.data() });
    });

    res.json({
      success: true,
      posts,
    });

  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ 
      error: 'Failed to fetch posts',
      message: error.message 
    });
  }
});

// Create a new post
router.post('/posts', [
  body('content').notEmpty().trim(),
  body('userId').notEmpty(),
  body('authorName').optional()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { content, userId, authorName } = req.body;

    // Content moderation - basic keyword filtering
    const toxicWords = [
      'hate', 'kill', 'violent', 'die', 'stupid', 'idiot', 
      'dumb', 'worst', 'terrible', 'horrible'
    ];
    
    const lowerContent = content.toLowerCase();
    const hasToxicContent = toxicWords.some(word => lowerContent.includes(word));

    if (hasToxicContent) {
      return res.status(400).json({
        error: 'Content moderation',
        message: 'Please keep your message positive and supportive.'
      });
    }

    const { db } = require('../config/firebase');
    
    const postData = {
      content,
      userId,
      authorName: authorName || 'Anonymous',
      timestamp: new Date().toISOString(),
      likes: [],
      likeCount: 0,
    };

    const docRef = await db.collection('communityPosts').add(postData);

    res.status(201).json({
      success: true,
      postId: docRef.id,
      post: { id: docRef.id, ...postData }
    });

  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ 
      error: 'Failed to create post',
      message: error.message 
    });
  }
});

// Like/Unlike a post
router.post('/posts/:postId/like', [
  body('userId').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { postId } = req.params;
    const { userId } = req.body;
    const { db } = require('../config/firebase');

    const postRef = db.collection('communityPosts').doc(postId);
    const postDoc = await postRef.get();

    if (!postDoc.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const postData = postDoc.data();
    const likes = postData.likes || [];
    const hasLiked = likes.includes(userId);

    if (hasLiked) {
      // Unlike
      const updatedLikes = likes.filter(id => id !== userId);
      await postRef.update({
        likes: updatedLikes,
        likeCount: updatedLikes.length,
      });
    } else {
      // Like
      likes.push(userId);
      await postRef.update({
        likes: likes,
        likeCount: likes.length,
      });
    }

    res.json({
      success: true,
      liked: !hasLiked,
      likeCount: hasLiked ? likes.length - 1 : likes.length,
    });

  } catch (error) {
    console.error('Error liking post:', error);
    res.status(500).json({ 
      error: 'Failed to like post',
      message: error.message 
    });
  }
});

module.exports = router;
