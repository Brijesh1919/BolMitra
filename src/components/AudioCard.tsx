import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Bookmark, Share2, MoreHorizontal, Flag, Ban } from 'lucide-react';
import { motion } from 'framer-motion';
import { Post } from '@/types';
import AudioPlayer from './AudioPlayer';
import CategoryBadge from './CategoryBadge';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface AudioCardProps {
  post: Post;
  index: number;
}

const AudioCard = ({ post, index }: AudioCardProps) => {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likesCount, setLikesCount] = useState(post.likesCount);

  const toggleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const formatCount = (count: number) => {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return count.toString();
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const handleShare = async () => {
    const shareData = {
      title: post.title || `${post.username}'s voice post`,
      text: `Listen to ${post.username} on BolMitra`,
      url: window.location.origin,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled share
      }
    } else {
      await navigator.clipboard.writeText(shareData.url);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleReport = () => {
    toast.success("Post reported. We'll review it shortly.");
  };

  const handleBlock = () => {
    toast.success(`${post.username} has been blocked.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card rounded-2xl p-4 shadow-card"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => navigate(`/creator/${post.userId}`)}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-lg">
            {post.avatar}
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">{post.username}</p>
            <p className="text-[10px] text-muted-foreground">{timeAgo(post.createdAt)}</p>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <CategoryBadge category={post.category} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-full hover:bg-secondary transition-colors">
                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-card border-border min-w-[160px]">
              <DropdownMenuItem onClick={handleReport} className="text-foreground focus:text-foreground">
                <Flag className="w-4 h-4 mr-2 text-muted-foreground" />
                Report Post
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleBlock} className="text-destructive focus:text-destructive">
                <Ban className="w-4 h-4 mr-2" />
                Block User
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Title */}
      {post.title && (
        <p className="text-sm font-medium text-foreground mb-3">{post.title}</p>
      )}

      {/* Audio Player */}
      <div className="mb-3">
        <AudioPlayer duration={post.duration} audioUrl={post.audioUrl} />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-4">
          <button onClick={toggleLike} className="flex items-center gap-1.5 group">
            <motion.div whileTap={{ scale: 1.3 }}>
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isLiked ? 'text-primary fill-primary' : 'text-muted-foreground group-hover:text-foreground'
                }`}
              />
            </motion.div>
            <span className={`text-xs ${isLiked ? 'text-primary' : 'text-muted-foreground'}`}>
              {formatCount(likesCount)}
            </span>
          </button>

          <button className="flex items-center gap-1.5 group">
            <MessageCircle className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            <span className="text-xs text-muted-foreground">{formatCount(post.repliesCount)}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setIsSaved(!isSaved)}>
            <motion.div whileTap={{ scale: 1.2 }}>
              <Bookmark
                className={`w-5 h-5 transition-colors ${
                  isSaved ? 'text-accent fill-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              />
            </motion.div>
          </button>
          <button onClick={handleShare}>
            <Share2 className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AudioCard;
