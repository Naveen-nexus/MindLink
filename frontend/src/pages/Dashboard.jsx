import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  Smile, Frown, Meh, Wind, Zap, 
  Award, Flame, Calendar, TrendingUp,
  MessageCircle, Book, Users, LogOut
} from 'lucide-react';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [moodData, setMoodData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCheckIns: 0,
    streak: 0,
    badges: [],
  });

  useEffect(() => {
    loadDashboardData();
  }, [currentUser]);

  const loadDashboardData = async () => {
    if (!currentUser) return;

    try {
      // Load mood entries
      const moodsRef = collection(db, 'moods');
      const q = query(
        moodsRef,
        where('userId', '==', currentUser.uid),
        orderBy('timestamp', 'desc'),
        limit(7)
      );
      
      const snapshot = await getDocs(q);
      const moods = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Transform for chart
      const chartData = moods.reverse().map(mood => ({
        date: new Date(mood.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        score: getMoodScore(mood.emotion),
        emotion: mood.emotion,
      }));

      setMoodData(chartData);

      // Set stats from user profile
      if (userProfile) {
        setStats({
          totalCheckIns: userProfile.totalCheckIns || 0,
          streak: userProfile.streak || 0,
          badges: userProfile.badges || [],
        });
      }

      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
    }
  };

  const getMoodScore = (emotion) => {
    const scores = {
      happy: 5,
      calm: 4,
      neutral: 3,
      anxious: 2,
      sad: 1,
      stressed: 1,
    };
    return scores[emotion] || 3;
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-lavender-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary-500" />
              <h1 className="text-2xl font-bold text-gradient">MindLink</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Welcome, <span className="font-medium">{userProfile?.name || 'User'}</span>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-primary-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Current Streak</p>
                <p className="text-3xl font-bold text-primary-600">{stats.streak} days</p>
              </div>
              <Flame className="w-12 h-12 text-orange-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Check-ins</p>
                <p className="text-3xl font-bold text-mint-600">{stats.totalCheckIns}</p>
              </div>
              <Calendar className="w-12 h-12 text-mint-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Badges Earned</p>
                <p className="text-3xl font-bold text-lavender-600">{stats.badges.length}</p>
              </div>
              <Award className="w-12 h-12 text-lavender-500" />
            </div>
          </motion.div>
        </div>

        {/* Mood Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-primary-500" />
            <h2 className="text-xl font-semibold">Your Mood Trend</h2>
          </div>
          
          {moodData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={moodData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.75rem',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#0ea5e9" 
                  strokeWidth={3}
                  dot={{ fill: '#0ea5e9', r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <Wind className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No mood data yet. Start tracking your emotions!</p>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            onClick={() => navigate('/mood-check')}
            className="card hover:shadow-xl transition-all duration-200 cursor-pointer group"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Smile className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Mood Check-in</h3>
              <p className="text-sm text-gray-600">Track your emotions</p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            onClick={() => navigate('/chat')}
            className="card hover:shadow-xl transition-all duration-200 cursor-pointer group"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-mint-100 to-mint-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-8 h-8 text-mint-600" />
              </div>
              <h3 className="font-semibold mb-2">AI Companion</h3>
              <p className="text-sm text-gray-600">Chat for support</p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            onClick={() => navigate('/resources')}
            className="card hover:shadow-xl transition-all duration-200 cursor-pointer group"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-lavender-100 to-lavender-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Book className="w-8 h-8 text-lavender-600" />
              </div>
              <h3 className="font-semibold mb-2">Resources</h3>
              <p className="text-sm text-gray-600">Wellness content</p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            onClick={() => navigate('/community')}
            className="card hover:shadow-xl transition-all duration-200 cursor-pointer group"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Community</h3>
              <p className="text-sm text-gray-600">Share positivity</p>
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
