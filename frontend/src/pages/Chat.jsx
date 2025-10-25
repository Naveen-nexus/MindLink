import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { Send, Bot, User, ArrowLeft, Sparkles } from 'lucide-react';
import api from '../services/api';

const Chat = () => {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hi ${userProfile?.name || 'there'}! 👋 I'm your AI wellness companion. I'm here to support you with personalized suggestions for breathing exercises, journaling prompts, meditation tips, and more. How can I help you today?`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickPrompts = [
    { text: '🧘 Breathing exercise', prompt: 'Can you guide me through a breathing exercise?' },
    { text: '📝 Journaling prompt', prompt: 'Give me a journaling prompt for self-reflection' },
    { text: '🎵 Meditation tips', prompt: 'What are some meditation techniques for beginners?' },
    { text: '💪 Stress relief', prompt: 'How can I relieve stress quickly?' },
  ];

  const handleSend = async (messageText = input) => {
    if (!messageText.trim()) return;

    const userMessage = {
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Call backend API
      const response = await api.post('/chat', {
        message: messageText,
        userId: currentUser.uid,
        history: messages.slice(-5), // Send last 5 messages for context
      });

      const aiMessage = {
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Fallback response
      const fallbackMessage = {
        role: 'assistant',
        content: getFallbackResponse(messageText),
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, fallbackMessage]);
    } finally {
      setLoading(false);
    }
  };

  const getFallbackResponse = (message) => {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('breathing') || lowerMsg.includes('breathe')) {
      return "Let's try the 4-7-8 breathing technique:\n\n1. Breathe in through your nose for 4 seconds\n2. Hold your breath for 7 seconds\n3. Exhale slowly through your mouth for 8 seconds\n4. Repeat 3-4 times\n\nThis technique helps activate your body's relaxation response. How do you feel?";
    } else if (lowerMsg.includes('journal')) {
      return "Here's a meaningful journaling prompt:\n\n'What are three things that brought you joy this week, no matter how small? Describe one in detail and why it mattered to you.'\n\nTake 10 minutes to reflect on this. Journaling helps process emotions and builds gratitude.";
    } else if (lowerMsg.includes('meditat')) {
      return "Here are some beginner-friendly meditation tips:\n\n1. **Start small**: Begin with just 5 minutes\n2. **Find a quiet space**: Minimize distractions\n3. **Focus on breath**: Notice your natural breathing\n4. **Be kind to yourself**: It's okay if your mind wanders\n5. **Use guided apps**: Try Headspace or Calm\n\nConsistency matters more than duration. Would you like a quick guided meditation?";
    } else if (lowerMsg.includes('stress') || lowerMsg.includes('anxious')) {
      return "I understand you're feeling stressed. Here are quick stress relief techniques:\n\n1. **Deep breathing**: Try 3 slow, deep breaths\n2. **Progressive muscle relaxation**: Tense and release each muscle group\n3. **5-4-3-2-1 grounding**: Notice 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste\n4. **Step outside**: Fresh air and nature help\n5. **Move your body**: Even a 5-minute walk helps\n\nWhat resonates with you?";
    } else {
      return "I'm here to support your wellness journey. I can help with:\n\n• Breathing exercises for calm\n• Journaling prompts for reflection\n• Meditation guidance\n• Stress management techniques\n• Positive affirmations\n\nWhat would you like to explore?";
    }
  };

  const handleQuickPrompt = (prompt) => {
    handleSend(prompt);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-lavender-50 flex flex-col">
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
              <Bot className="w-6 h-6 text-primary-500" />
              <h1 className="text-xl font-bold text-gradient">AI Wellness Companion</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}
                
                <div className={`max-w-[70%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                  <div className={`rounded-2xl px-4 py-3 ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white' 
                      : 'bg-white shadow-md'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 px-2">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-mint-400 to-mint-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </motion.div>
            ))}

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white rounded-2xl px-4 py-3 shadow-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="border-t border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {quickPrompts.map((item, index) => (
              <button
                key={index}
                onClick={() => handleQuickPrompt(item.prompt)}
                className="px-4 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-full text-sm font-medium whitespace-nowrap transition-colors"
              >
                {item.text}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:outline-none resize-none"
              rows={1}
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              className="btn-primary px-6 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
