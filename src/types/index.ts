export type Category = 'story' | 'poetry' | 'song' | 'funny' | 'confession';

export interface User {
  id: string;
  username: string;
  avatar: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing: boolean;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  category: Category;
  audioUrl: string;
  duration: number;
  likesCount: number;
  repliesCount: number;
  isLiked: boolean;
  isSaved: boolean;
  createdAt: string;
  title?: string;
}

export interface Reply {
  id: string;
  postId: string;
  userId: string;
  username: string;
  avatar: string;
  audioUrl: string;
  duration: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'like' | 'reply' | 'follow';
  fromUsername: string;
  fromAvatar: string;
  postId?: string;
  createdAt: string;
  isRead: boolean;
}
