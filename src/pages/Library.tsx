import { useState } from 'react';
import { Bookmark, Heart, Mic } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockPosts } from '@/data/mockData';
import AudioCard from '@/components/AudioCard';
import BottomNav from '@/components/BottomNav';

type TabType = 'liked' | 'saved' | 'my-posts';

const Library = () => {
  const [activeTab, setActiveTab] = useState<TabType>('liked');

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'liked', label: 'Liked', icon: <Heart className="w-4 h-4" /> },
    { id: 'saved', label: 'Saved', icon: <Bookmark className="w-4 h-4" /> },
    { id: 'my-posts', label: 'My Posts', icon: <Mic className="w-4 h-4" /> },
  ];

  const getFilteredPosts = () => {
    switch (activeTab) {
      case 'liked':
        return mockPosts.filter((p) => p.isLiked);
      case 'saved':
        return mockPosts.filter((p) => p.isSaved);
      case 'my-posts':
        return mockPosts.filter((p) => p.userId === '1').slice(0, 3);
      default:
        return [];
    }
  };

  const filteredPosts = getFilteredPosts();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3">
          <h1 className="text-lg font-display font-bold text-foreground mb-3">Library</h1>

          {/* Tabs */}
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'gradient-primary text-primary-foreground shadow-glow'
                    : 'bg-secondary text-secondary-foreground hover:bg-muted'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-4">
        {filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              {activeTab === 'liked' ? (
                <Heart className="w-7 h-7 text-muted-foreground" />
              ) : activeTab === 'saved' ? (
                <Bookmark className="w-7 h-7 text-muted-foreground" />
              ) : (
                <Mic className="w-7 h-7 text-muted-foreground" />
              )}
            </div>
            <p className="text-sm text-muted-foreground text-center">
              {activeTab === 'my-posts'
                ? 'You haven\'t posted anything yet.\nTap Record to share your voice!'
                : `No ${activeTab} posts yet.\nExplore the feed to find voices you love.`}
            </p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredPosts.map((post, index) => (
              <AudioCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Library;
