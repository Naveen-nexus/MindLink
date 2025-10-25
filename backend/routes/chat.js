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

// Chat endpoint
router.post('/', [
  body('message').notEmpty().trim(),
  body('userId').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { message, userId, history = [] } = req.body;
    let response = '';

    if (openai) {
      // Use OpenAI for intelligent responses
      try {
        const messages = [
          {
            role: 'system',
            content: `You are a compassionate AI wellness companion. Provide supportive, empathetic responses focused on mental health and wellness. Offer practical advice for breathing exercises, meditation, journaling, stress relief, and emotional support. Keep responses concise (under 200 words), warm, and actionable. Never provide medical advice - suggest professional help when appropriate.`
          },
          ...history.slice(-5).map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: msg.content
          })),
          {
            role: 'user',
            content: message
          }
        ];

        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: messages,
          temperature: 0.7,
          max_tokens: 250,
        });

        response = completion.choices[0].message.content;
      } catch (aiError) {
        console.error('OpenAI error:', aiError);
        // Fallback to rule-based responses
        response = getRuleBasedResponse(message);
      }
    } else {
      // Rule-based responses
      response = getRuleBasedResponse(message);
    }

    res.json({
      success: true,
      response,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({ 
      error: 'Failed to process chat message',
      message: error.message 
    });
  }
});

// Rule-based response generator (fallback)
function getRuleBasedResponse(message) {
  const lowerMsg = message.toLowerCase();

  // Breathing exercises
  if (lowerMsg.includes('breathing') || lowerMsg.includes('breathe')) {
    return `Let's practice the 4-7-8 breathing technique together:\n\n1️⃣ Breathe in through your nose for 4 seconds\n2️⃣ Hold your breath for 7 seconds\n3️⃣ Exhale slowly through your mouth for 8 seconds\n4️⃣ Repeat 3-4 times\n\nThis technique activates your body's natural relaxation response. Take it slow and notice how you feel afterward. Would you like to try it now?`;
  }

  // Journaling
  if (lowerMsg.includes('journal')) {
    return `Journaling is a wonderful practice! Here's a prompt to get you started:\n\n"What are three things that brought you joy this week, no matter how small? Choose one and describe it in detail - what made it special?"\n\nTake 10 minutes to write freely without judgment. Journaling helps process emotions and builds gratitude. How does that sound?`;
  }

  // Meditation
  if (lowerMsg.includes('meditat')) {
    return `Meditation is incredibly beneficial! Here are tips for beginners:

🧘 Start with just 5 minutes daily
🕊️ Find a quiet, comfortable space
🫁 Focus on your natural breathing
💭 Let thoughts pass without judgment
📱 Try apps like Headspace or Calm

Consistency matters more than duration. Even 5 minutes daily can make a difference. Would you like a quick guided meditation to start?`;
  }

  // Stress management
  if (lowerMsg.includes('stress') || lowerMsg.includes('overwhelm')) {
    return `I understand you're feeling stressed. Here are quick techniques to help:\n\n✨ Deep breathing: 3 slow, deep breaths\n💪 Progressive muscle relaxation: tense and release each muscle group\n🌍 5-4-3-2-1 grounding: notice 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste\n🚶 Take a short walk outside\n💧 Drink water and stretch\n\nWhich of these would you like to try first?`;
  }

  // Anxiety
  if (lowerMsg.includes('anxious') || lowerMsg.includes('anxiety') || lowerMsg.includes('worry')) {
    return `Anxiety can feel overwhelming, but you're not alone. Here's what can help:

🫁 Practice grounding: Feel your feet on the floor, notice 5 things you can see
📝 Write down your worries - getting them out of your head helps
🎯 Focus on what you can control right now
💬 Talk to someone you trust
🧘 Try the 4-7-8 breathing technique

If anxiety persists or affects daily life, consider reaching out to a mental health professional. You deserve support. How are you feeling right now?`;
  }

  // Sleep
  if (lowerMsg.includes('sleep') || lowerMsg.includes('insomnia')) {
    return `Good sleep is essential for wellbeing. Here are evidence-based tips:

🌙 Keep a consistent sleep schedule
📵 Avoid screens 1 hour before bed
🛀 Create a relaxing bedtime routine
🌡️ Keep your room cool and dark
☕ Limit caffeine after 2 PM
🧘 Try a body scan meditation

Would you like me to guide you through a sleep meditation technique?`;
  }

  // Depression/sadness
  if (lowerMsg.includes('sad') || lowerMsg.includes('depress') || lowerMsg.includes('down')) {
    return `I hear you, and it's okay to feel this way. Your feelings are valid. Here are gentle suggestions:\n\n💛 Be kind to yourself - you're doing your best\n🌅 Try to get some sunlight and fresh air\n🚶 Even a 5-minute walk can help\n📞 Reach out to someone you trust\n📝 Journal your thoughts without judgment\n💧 Stay hydrated and eat nourishing food\n\nIf these feelings persist for more than 2 weeks, please consider talking to a mental health professional. You don't have to go through this alone. I'm here to listen.`;
  }

  // Gratitude
  if (lowerMsg.includes('grateful') || lowerMsg.includes('gratitude') || lowerMsg.includes('thank')) {
    return `Gratitude is a powerful practice! Here's how to cultivate it:\n\n🌟 Each morning, think of 3 things you're grateful for\n📔 Keep a gratitude journal\n💌 Tell someone you appreciate them\n🌸 Notice small joys throughout your day\n🙏 Reflect on challenges that helped you grow\n\nGratitude rewires our brains for positivity. What's one thing you're grateful for right now?`;
  }

  // Self-care
  if (lowerMsg.includes('self-care') || lowerMsg.includes('self care')) {
    return `Self-care isn't selfish - it's essential! Here are meaningful practices:

🛀 Physical: rest, movement, nourishing food, water
🧠 Mental: reading, learning, puzzles, creativity
❤️ Emotional: journaling, therapy, boundaries, self-compassion
🤝 Social: connecting with loved ones, community
🌱 Spiritual: meditation, nature, values, purpose

What aspect of self-care would you like to focus on today?`;
  }

  // Default response
  return `I'm here to support your wellness journey! I can help with:\n\n🫁 Breathing exercises for calm and focus\n📝 Journaling prompts for self-reflection\n🧘 Meditation guidance for beginners\n💪 Stress management techniques\n😌 Anxiety relief strategies\n💤 Better sleep habits\n💛 Emotional support and encouragement\n\nWhat would you like to explore together?`;
}

module.exports = router;
