import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Send, Sparkles, ThumbsUp } from 'lucide-react';
import { collection, addDoc, query, orderBy, getDocs, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../services/firebase';

const Community = () => {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const postsRef = collection(db, 'communityPosts');
      const q = query(postsRef, orderBy('timestamp', 'desc'));
      const snapshot = await getDocs(q);
      
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postsData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading posts:', error);
      setLoading(false);
    }
  };

  const handlePost = async () => {
    if (!newPost.trim() || posting) return;

    // Simple content moderation
    const toxicWords = ['hate', 'kill', 'violent', 'stupid', 'idiot'];
    const lowerPost = newPost.toLowerCase();
    const hasToxicContent = toxicWords.some(word => lowerPost.includes(word));

    if (hasToxicContent) {
      alert('Please keep your message positive and supportive. We detected potentially negative content.');
      return;
    }

    setPosting(true);
    try {
      const postData = {
        content: newPost,
        authorName: userProfile?.name || 'Anonymous',
        userId: currentUser.uid,
        timestamp: new Date().toISOString(),
        likes: [],
        likeCount: 0,
      };

      await addDoc(collection(db, 'communityPosts'), postData);
      
      setNewPost('');
      await loadPosts();

      // Update user badge
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, {
        badges: arrayUnion('community-contributor'),
      });

    } catch (error) {
      console.error('Error posting:', error);
      alert('Failed to post. Please try again.');
    } finally {
      setPosting(false);
    }
  };

  const handleLike = async (postId, currentLikes) => {
    try {
      const hasLiked = currentLikes.includes(currentUser.uid);
      const postRef = doc(db, 'communityPosts', postId);

      if (hasLiked) {
        // Unlike
        const updatedLikes = currentLikes.filter(id => id !== currentUser.uid);
        await updateDoc(postRef, {
          likes: updatedLikes,
          likeCount: updatedLikes.length,
        });
      } else {
        // Like
        await updateDoc(postRef, {
          likes: arrayUnion(currentUser.uid),
          likeCount: (currentLikes.length || 0) + 1,
        });
      }

      await loadPosts();
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const getRandomColor = (index) => {
    const colors = [
      'from-pink-400 to-rose-400',
      'from-purple-400 to-indigo-400',
      'from-blue-400 to-cyan-400',
      'from-green-400 to-emerald-400',
      'from-yellow-400 to-orange-400',
    ];
    return colors[index % colors.length];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading community...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-lavender-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary-500" />
              <h1 className="text-xl font-bold text-gradient">Positivity Feed</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create Post Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-3">Share something positive! ✨</h3>
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share a gratitude note, motivational quote, or positive thought..."
                className="input-field min-h-[100px] resize-none mb-3"
                rows={4}
              />
              <button
                onClick={handlePost}
                disabled={!newPost.trim() || posting}
                className="btn-primary disabled:opacity-50 flex items-center gap-2"
              >
                {posting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Posting...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Post to Community
                  </>
                )}
              </button>
              <p className="text-xs text-gray-500 mt-2">
                💡 All posts are anonymous to others. Keep it positive and supportive!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex gap-4">
                <div className={`w-10 h-10 bg-gradient-to-br ${getRandomColor(index)} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold">
                    {post.authorName ? post.authorName[0].toUpperCase() : 'A'}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">
                      {post.userId === currentUser.uid ? post.authorName : 'Anonymous'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(post.timestamp).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-3 leading-relaxed">{post.content}</p>
                  <button
                    onClick={() => handleLike(post.id, post.likes || [])}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      post.likes?.includes(currentUser.uid)
                        ? 'bg-primary-100 text-primary-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-sm font-medium">{post.likeCount || 0}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {posts.length === 0 && (
            <div className="card text-center py-12">
              <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No posts yet. Be the first to share something positive!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Community;
