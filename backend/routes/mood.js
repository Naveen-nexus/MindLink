const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const OpenAI = require('openai');

// Initialize OpenAI (optional)
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Analyze mood from text
router.post('/analyze', [
  body('text').notEmpty().trim(),
  body('userId').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { text, userId } = req.body;
    let emotion = 'neutral';
    let suggestion = '';

    if (openai) {
      // Use OpenAI for sentiment analysis
      try {
        const response = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are an empathetic AI that analyzes emotional states. Respond with ONLY a JSON object containing: {"emotion": "happy|sad|anxious|calm|stressed", "suggestion": "a brief, supportive wellness suggestion"}. Keep suggestions under 150 characters.'
            },
            {
              role: 'user',
              content: `Analyze this emotional state: "${text}"`
            }
          ],
          temperature: 0.7,
          max_tokens: 150,
        });

        const result = JSON.parse(response.choices[0].message.content);
        emotion = result.emotion || 'neutral';
        suggestion = result.suggestion || getDefaultSuggestion(emotion);
      } catch (aiError) {
        console.error('OpenAI error:', aiError);
        // Fallback to keyword-based analysis
        emotion = analyzeEmotionKeywords(text);
        suggestion = getDefaultSuggestion(emotion);
      }
    } else {
      // Keyword-based analysis
      emotion = analyzeEmotionKeywords(text);
      suggestion = getDefaultSuggestion(emotion);
    }

    res.json({
      success: true,
      emotion,
      suggestion,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Error analyzing mood:', error);
    res.status(500).json({ 
      error: 'Failed to analyze mood',
      message: error.message 
    });
  }
});

// Keyword-based emotion analysis (fallback)
function analyzeEmotionKeywords(text) {
  const lowerText = text.toLowerCase();
  
  const emotionKeywords = {
    happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'love', 'blessed', 'grateful', 'good'],
    sad: ['sad', 'down', 'depressed', 'unhappy', 'miserable', 'cry', 'tears', 'upset', 'hurt'],
    anxious: ['anxious', 'worried', 'nervous', 'stress', 'overwhelmed', 'panic', 'fear', 'scared', 'tense'],
    calm: ['calm', 'peaceful', 'relaxed', 'serene', 'tranquil', 'content', 'balanced'],
    stressed: ['stressed', 'pressure', 'deadline', 'busy', 'hectic', 'chaos', 'overwhelm'],
  };

  let maxScore = 0;
  let detectedEmotion = 'neutral';

  for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
    const score = keywords.filter(keyword => lowerText.includes(keyword)).length;
    if (score > maxScore) {
      maxScore = score;
      detectedEmotion = emotion;
    }
  }

  return detectedEmotion;
}

// Default suggestions for each emotion
function getDefaultSuggestion(emotion) {
  const suggestions = {
    happy: "Wonderful! Keep spreading positivity. Consider journaling about what made you happy today.",
    calm: "Great to hear you're feeling peaceful. A 5-minute meditation can maintain this serenity.",
    neutral: "Sometimes neutral is okay. Try a short walk or light stretching to energize yourself.",
    anxious: "Try the 4-7-8 breathing: inhale for 4, hold for 7, exhale for 8. Repeat 3 times.",
    sad: "I'm here for you. It's okay to feel this way. Consider talking to someone you trust.",
    stressed: "Take a deep breath. Try progressive muscle relaxation or a short walk outside.",
  };
  return suggestions[emotion] || "Take a moment to breathe deeply and be kind to yourself.";
}

// Get mood history for a user
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { db } = require('../config/firebase');
    
    const moodsSnapshot = await db.collection('moods')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .limit(30)
      .get();

    const moods = [];
    moodsSnapshot.forEach(doc => {
      moods.push({ id: doc.id, ...doc.data() });
    });

    res.json({
      success: true,
      moods,
    });

  } catch (error) {
    console.error('Error fetching mood history:', error);
    res.status(500).json({ 
      error: 'Failed to fetch mood history',
      message: error.message 
    });
  }
});

module.exports = router;
