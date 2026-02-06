import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockPosts, trendingCategories } from '@/data/mockData';
import AudioCard from '@/components/AudioCard';
import BottomNav from '@/components/BottomNav';

const Home = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? mockPosts
      : mockPosts.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Sticky Header + Category Tabs */}
      <header className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="max-w-lg mx-auto">
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/BolMitra%20Logo.png"
                alt="BolMitra logo"
                className="w-12 h-12 object-cover rounded-full"
              />
              <h1 className="text-2xl font-display font-bold text-gradient">BolMitra</h1>
            </div>
            <button
              onClick={() => navigate('/notifications')}
              className="relative p-2 rounded-full hover:bg-secondary transition-colors"
            >
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full gradient-primary" />
            </button>
          </div>

          {/* Category filter tabs */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar px-4 pb-3">
            {trendingCategories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat.name
                    ? 'gradient-primary text-primary-foreground shadow-glow'
                    : 'bg-secondary text-secondary-foreground hover:bg-muted'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Feed */}
      <main className="max-w-lg mx-auto px-4 pt-4">
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, index) => (
                <AudioCard key={post.id} post={post} index={index} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 text-center"
              >
                <p className="text-sm text-muted-foreground">No posts in this category yet.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Home;
