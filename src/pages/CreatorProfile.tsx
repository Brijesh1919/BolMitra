import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, UserPlus, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockUsers, mockPosts } from '@/data/mockData';
import AudioCard from '@/components/AudioCard';

const CreatorProfile = () => {
  const navigate = useNavigate();
  const { userId } = useParams<{ userId: string }>();
  const user = mockUsers.find((u) => u.id === userId) || mockUsers[0];
  const [isFollowing, setIsFollowing] = useState(user.isFollowing);
  const [followersCount, setFollowersCount] = useState(user.followersCount);

  const userPosts = mockPosts.filter((p) => p.userId === user.id);

  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowersCount((prev) => (isFollowing ? prev - 1 : prev + 1));
  };

  const formatCount = (count: number) => {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return count.toString();
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3 max-w-lg mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-display font-bold text-foreground">{user.username}</h1>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 shadow-card mb-6"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-4xl">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-display font-bold text-foreground mb-1">{user.username}</h2>
              <p className="text-xs text-muted-foreground mb-3">Anonymous Voice Creator</p>
              <button
                onClick={toggleFollow}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all active:scale-95 flex items-center gap-1.5 ${
                  isFollowing
                    ? 'bg-secondary text-secondary-foreground'
                    : 'gradient-primary text-primary-foreground shadow-glow'
                }`}
              >
                {isFollowing ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" />
                    Following
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    Follow
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Posts', value: formatCount(user.postsCount) },
              { label: 'Followers', value: formatCount(followersCount) },
              { label: 'Following', value: formatCount(user.followingCount) },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-display font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Posts */}
        <h3 className="text-sm font-display font-semibold text-foreground mb-3">
          Posts ({userPosts.length})
        </h3>
        <div className="flex flex-col gap-4">
          {userPosts.length > 0 ? (
            userPosts.map((post, index) => (
              <AudioCard key={post.id} post={post} index={index} />
            ))
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm text-muted-foreground">No posts yet from this creator.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CreatorProfile;
