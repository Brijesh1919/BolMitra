import { useState } from 'react';
import { Search as SearchIcon, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockPosts, trendingCategories } from '@/data/mockData';
import AudioCard from '@/components/AudioCard';
import BottomNav from '@/components/BottomNav';

const Discover = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = activeCategory === 'All'
    ? mockPosts
    : mockPosts.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3">
          <h1 className="text-lg font-display font-bold text-foreground mb-3">Discover</h1>

          {/* Search */}
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search voices, creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-secondary text-foreground placeholder:text-muted-foreground rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
            />
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-4">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-5 -mx-4 px-4">
          {trendingCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat.name
                  ? 'gradient-primary text-primary-foreground shadow-glow'
                  : 'bg-secondary text-secondary-foreground hover:bg-muted'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Trending Section */}
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">
            Trending in {activeCategory}
          </h2>
        </div>

        {/* Posts */}
        <div className="flex flex-col gap-4">
          {filteredPosts.map((post, index) => (
            <AudioCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Discover;
