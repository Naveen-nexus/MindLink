import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Book, Headphones, Video, Search } from 'lucide-react';

const Resources = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Resources' },
    { id: 'stress', name: 'Stress Relief' },
    { id: 'sleep', name: 'Better Sleep' },
    { id: 'focus', name: 'Focus & Clarity' },
    { id: 'anxiety', name: 'Anxiety Management' },
  ];

  const resources = [
    {
      id: 1,
      title: '10-Minute Guided Meditation for Stress Relief',
      type: 'video',
      category: 'stress',
      duration: '10:32',
      thumbnail: 'https://img.youtube.com/vi/inpok4MKVLM/maxresdefault.jpg',
      url: 'https://www.youtube.com/embed/inpok4MKVLM',
      description: 'A calming guided meditation to help reduce stress and anxiety.'
    },
    {
      id: 2,
      title: 'Sleep Meditation: Deep Relaxation',
      type: 'video',
      category: 'sleep',
      duration: '20:15',
      thumbnail: 'https://img.youtube.com/vi/aEqlQvczMJQ/maxresdefault.jpg',
      url: 'https://www.youtube.com/embed/aEqlQvczMJQ',
      description: 'Fall asleep faster with this peaceful guided meditation.'
    },
    {
      id: 3,
      title: '5-Minute Morning Meditation',
      type: 'video',
      category: 'focus',
      duration: '5:12',
      thumbnail: 'https://img.youtube.com/vi/FjI9v-VYwZY/maxresdefault.jpg',
      url: 'https://www.youtube.com/embed/FjI9v-VYwZY',
      description: 'Start your day with clarity and positive energy.'
    },
    {
      id: 4,
      title: 'Anxiety Relief: Box Breathing Technique',
      type: 'video',
      category: 'anxiety',
      duration: '8:45',
      thumbnail: 'https://img.youtube.com/vi/tEmt1Znux58/maxresdefault.jpg',
      url: 'https://www.youtube.com/embed/tEmt1Znux58',
      description: 'Learn the powerful box breathing method to calm anxiety.'
    },
    {
      id: 5,
      title: 'Understanding Mental Health',
      type: 'article',
      category: 'all',
      description: 'A comprehensive guide to understanding and managing mental health.',
      content: 'Mental health is just as important as physical health...'
    },
    {
      id: 6,
      title: 'Mindfulness for Beginners',
      type: 'article',
      category: 'focus',
      description: 'Learn the basics of mindfulness and how to practice it daily.',
      content: 'Mindfulness is the practice of being present in the moment...'
    },
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-lavender-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <Book className="w-6 h-6 text-primary-500" />
              <h1 className="text-xl font-bold text-gradient">Wellness Resources</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources..."
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-3 pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => resource.type === 'video' && setSelectedVideo(resource)}
            >
              {resource.type === 'video' ? (
                <>
                  <div className="relative mb-4 rounded-xl overflow-hidden group">
                    <img 
                      src={resource.thumbnail} 
                      alt={resource.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {resource.duration}
                    </div>
                  </div>
                  <div className="flex items-start gap-2 mb-2">
                    <Video className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                    <h3 className="font-semibold">{resource.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-2 mb-2">
                    <Book className="w-5 h-5 text-lavender-500 flex-shrink-0 mt-1" />
                    <h3 className="font-semibold">{resource.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                  <button className="mt-4 text-primary-600 text-sm font-medium hover:underline">
                    Read Article →
                  </button>
                </>
              )}
            </motion.div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <Book className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No resources found. Try a different search or category.</p>
          </div>
        )}
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video">
              <iframe
                src={selectedVideo.url}
                title={selectedVideo.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{selectedVideo.title}</h3>
              <p className="text-gray-600">{selectedVideo.description}</p>
              <button
                onClick={() => setSelectedVideo(null)}
                className="mt-4 btn-secondary"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Resources;
