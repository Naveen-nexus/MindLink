import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smile, Frown, Meh, Cloud, Zap, 
  Send, Sparkles, ArrowLeft, Heart
} from 'lucide-react';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../services/firebase';
import api from '../services/api';

const MoodCheck = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [detectedEmotion, setDetectedEmotion] = useState(null);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const emotions = [
    { name: 'happy', icon: Smile, color: 'from-yellow-400 to-orange-400', emoji: '😊' },
    { name: 'calm', icon: Cloud, color: 'from-blue-400 to-cyan-400', emoji: '😌' },
    { name: 'neutral', icon: Meh, color: 'from-gray-400 to-gray-500', emoji: '😐' },
    { name: 'anxious', icon: Zap, color: 'from-purple-400 to-pink-400', emoji: '😰' },
    { name: 'sad', icon: Frown, color: 'from-blue-500 to-indigo-500', emoji: '😢' },
  ];

  const analyzeEmotion = async () => {
    if (!message.trim()) return;

    setLoading(true);
    try {
      // Call backend API for emotion analysis
      const response = await api.post('/mood/analyze', {
        text: message,
        userId: currentUser.uid,
      });

      const { emotion, suggestion } = response.data;
      
      setDetectedEmotion(emotion);
      setAiSuggestion(suggestion);
      setStep(2);

      // Save mood to Firestore
      await addDoc(collection(db, 'moods'), {
        userId: currentUser.uid,
        emotion: emotion,
        message: message,
        timestamp: new Date().toISOString(),
      });

      // Update user stats
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, {
        totalCheckIns: increment(1),
        lastCheckIn: new Date().toISOString(),
      });

    } catch (error) {
      console.error('Error analyzing emotion:', error);
      // Fallback: simple keyword-based detection
      const lowercaseMsg = message.toLowerCase();
      let emotion = 'neutral';
      
      if (lowercaseMsg.includes('happy') || lowercaseMsg.includes('great') || lowercaseMsg.includes('good')) {
        emotion = 'happy';
      } else if (lowercaseMsg.includes('sad') || lowercaseMsg.includes('down')) {
        emotion = 'sad';
      } else if (lowercaseMsg.includes('anxious') || lowercaseMsg.includes('worried') || lowercaseMsg.includes('nervous')) {
        emotion = 'anxious';
      } else if (lowercaseMsg.includes('calm') || lowercaseMsg.includes('peaceful')) {
        emotion = 'calm';
      }

      setDetectedEmotion(emotion);
      setAiSuggestion(getDefaultSuggestion(emotion));
      setStep(2);

      // Save mood to Firestore (fallback)
      await addDoc(collection(db, 'moods'), {
        userId: currentUser.uid,
        emotion: emotion,
        message: message,
        timestamp: new Date().toISOString(),
      });

      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, {
        totalCheckIns: increment(1),
        lastCheckIn: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  const getDefaultSuggestion = (emotion) => {
    const suggestions = {
      happy: "That's wonderful! Keep spreading positivity. Consider journaling about what made you happy today to remember this feeling.",
      calm: "Great to hear you're feeling peaceful. Try a 5-minute meditation to maintain this serenity.",
      neutral: "Sometimes neutral is perfectly okay. Why not try a short walk or some light stretching to energize yourself?",
      anxious: "I understand you're feeling anxious. Try the 4-7-8 breathing technique: inhale for 4, hold for 7, exhale for 8. Repeat 3 times.",
      sad: "I'm here for you. Remember that it's okay to feel this way. Consider talking to someone you trust or try journaling your thoughts.",
    };
    return suggestions[emotion] || "Take a moment to breathe deeply and be kind to yourself.";
  };

  const getEmotionData = (emotionName) => {
    return emotions.find(e => e.name === emotionName) || emotions[2];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-lavender-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-primary-500" />
              <h1 className="text-xl font-bold text-gradient">Mood Check-in</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="card max-w-2xl mx-auto"
            >
              <div className="text-center mb-8">
                <Sparkles className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">How are you feeling today?</h2>
                <p className="text-gray-600">Share your thoughts and let AI understand your emotions</p>
              </div>

              <div className="space-y-4">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="I'm feeling... (e.g., 'I'm feeling anxious about work tomorrow' or 'I had a great day today!')"
                  className="input-field min-h-[150px] resize-none"
                  rows={6}
                />

                <button
                  onClick={analyzeEmotion}
                  disabled={!message.trim() || loading}
                  className="btn-primary w-full disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Analyze My Mood
                    </>
                  )}
                </button>
              </div>

              <div className="mt-8 p-4 bg-primary-50 rounded-xl">
                <p className="text-sm text-primary-800">
                  <strong>💡 Tip:</strong> Be honest and specific about your feelings. 
                  The more you share, the better AI can understand and help you.
                </p>
              </div>
            </motion.div>
          )}

          {step === 2 && detectedEmotion && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {/* Detected Emotion Card */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="card max-w-2xl mx-auto text-center"
              >
                <h3 className="text-lg font-semibold mb-6">AI Detected Emotion</h3>
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.6 }}
                  className={`w-32 h-32 bg-gradient-to-br ${getEmotionData(detectedEmotion).color} rounded-full flex items-center justify-center mx-auto mb-6`}
                >
                  <span className="text-6xl">{getEmotionData(detectedEmotion).emoji}</span>
                </motion.div>

                <h2 className="text-3xl font-bold capitalize mb-2">{detectedEmotion}</h2>
                <p className="text-gray-600">We detected you're feeling {detectedEmotion} today</p>
              </motion.div>

              {/* AI Suggestion Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card max-w-2xl mx-auto"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-mint-400 to-mint-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">AI Wellness Suggestion</h3>
                    <p className="text-gray-700 leading-relaxed">{aiSuggestion}</p>
                  </div>
                </div>
              </motion.div>

              {/* Actions */}
              <div className="flex gap-4 max-w-2xl mx-auto">
                <button
                  onClick={() => navigate('/chat')}
                  className="btn-primary flex-1"
                >
                  Talk to AI Companion
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="btn-secondary flex-1"
                >
                  Back to Dashboard
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center max-w-2xl mx-auto"
              >
                <button
                  onClick={() => {
                    setMessage('');
                    setDetectedEmotion(null);
                    setAiSuggestion('');
                    setStep(1);
                  }}
                  className="text-primary-600 hover:underline"
                >
                  Check in again
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MoodCheck;
