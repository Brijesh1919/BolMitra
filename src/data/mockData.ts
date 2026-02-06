import { Post, User, Category, Notification } from '@/types';

const avatarColors = ['🎭', '🌙', '🔥', '🎵', '💫', '🦊', '🌸', '⚡', '🎪', '🌊'];

const generateAvatar = (index: number) => avatarColors[index % avatarColors.length];

export const mockUsers: User[] = [
  { id: '1', username: 'midnight_voice', avatar: '🌙', followersCount: 2340, followingCount: 156, postsCount: 47, isFollowing: false },
  { id: '2', username: 'story_weaver', avatar: '🎭', followersCount: 8900, followingCount: 234, postsCount: 123, isFollowing: true },
  { id: '3', username: 'soul_singer', avatar: '🎵', followersCount: 15200, followingCount: 89, postsCount: 67, isFollowing: false },
  { id: '4', username: 'laugh_riot', avatar: '🔥', followersCount: 5670, followingCount: 312, postsCount: 89, isFollowing: true },
  { id: '5', username: 'whisper_poet', avatar: '🌸', followersCount: 3450, followingCount: 178, postsCount: 34, isFollowing: false },
  { id: '6', username: 'anonymous_fox', avatar: '🦊', followersCount: 1230, followingCount: 445, postsCount: 56, isFollowing: false },
  { id: '7', username: 'electric_tales', avatar: '⚡', followersCount: 7890, followingCount: 201, postsCount: 78, isFollowing: true },
  { id: '8', username: 'ocean_vibes', avatar: '🌊', followersCount: 4560, followingCount: 167, postsCount: 45, isFollowing: false },
];

const categories: Category[] = ['story', 'poetry', 'song', 'funny', 'confession'];
const titles: Record<Category, string[]> = {
  story: ['The Night I Vanished', 'Stranger on the Train', 'Lost in Tokyo', 'The Letter'],
  poetry: ['Moonlit Shadows', 'Echoes of Silence', 'Burning Stars', 'Whispered Dreams'],
  song: ['Fading Light', 'Heartbeat', 'Midnight Rain', 'Golden Hour'],
  funny: ['Why I Got Fired', 'My Cat is a Spy', 'Dating Disasters', 'The Great Escape'],
  confession: ['I Never Told Anyone', 'The Secret', 'My Double Life', 'What I Regret'],
};

export const mockPosts: Post[] = Array.from({ length: 20 }, (_, i) => {
  const user = mockUsers[i % mockUsers.length];
  const category = categories[i % categories.length];
  const categoryTitles = titles[category];
  return {
    id: `post-${i + 1}`,
    userId: user.id,
    username: user.username,
    avatar: user.avatar,
    category,
    audioUrl: '',
    duration: Math.floor(Math.random() * 45) + 15,
    likesCount: Math.floor(Math.random() * 5000) + 100,
    repliesCount: Math.floor(Math.random() * 200) + 5,
    isLiked: Math.random() > 0.6,
    isSaved: Math.random() > 0.8,
    createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    title: categoryTitles[i % categoryTitles.length],
  };
});

export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'like', fromUsername: 'midnight_voice', fromAvatar: '🌙', postId: 'post-1', createdAt: new Date(Date.now() - 3600000).toISOString(), isRead: false },
  { id: 'n2', type: 'reply', fromUsername: 'soul_singer', fromAvatar: '🎵', postId: 'post-3', createdAt: new Date(Date.now() - 7200000).toISOString(), isRead: false },
  { id: 'n3', type: 'follow', fromUsername: 'laugh_riot', fromAvatar: '🔥', createdAt: new Date(Date.now() - 86400000).toISOString(), isRead: true },
  { id: 'n4', type: 'like', fromUsername: 'whisper_poet', fromAvatar: '🌸', postId: 'post-5', createdAt: new Date(Date.now() - 172800000).toISOString(), isRead: true },
];

export const trendingCategories = [
  { name: 'All', count: 1250 },
  { name: 'Story', count: 456 },
  { name: 'Poetry', count: 312 },
  { name: 'Song', count: 678 },
  { name: 'Funny', count: 234 },
  { name: 'Confession', count: 189 },
];
