import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, MessageCircle, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockNotifications } from '@/data/mockData';
import BottomNav from '@/components/BottomNav';

const notificationIcon = {
  like: Heart,
  reply: MessageCircle,
  follow: UserPlus,
};

const notificationText = {
  like: 'liked your post',
  reply: 'replied to your post',
  follow: 'started following you',
};

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(
    mockNotifications.map((n) => ({ ...n }))
  );

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-lg font-display font-bold text-foreground">Notifications</h1>
          </div>
          <button
            onClick={markAllRead}
            className="text-xs text-primary font-medium hover:underline"
          >
            Mark all read
          </button>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-2">
        {notifications.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-sm text-muted-foreground">No notifications yet.</p>
          </div>
        ) : (
          <div className="flex flex-col">
            {notifications.map((notif, index) => {
              const Icon = notificationIcon[notif.type];
              return (
                <motion.button
                  key={notif.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => {
                    if (notif.postId) navigate('/');
                  }}
                  className={`flex items-center gap-3 px-3 py-4 rounded-xl transition-colors text-left ${
                    notif.isRead ? '' : 'bg-secondary/40'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-lg flex-shrink-0">
                    {notif.fromAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">{notif.fromUsername}</span>{' '}
                      <span className="text-muted-foreground">{notificationText[notif.type]}</span>
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {timeAgo(notif.createdAt)}
                    </p>
                  </div>
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 ${
                      notif.type === 'like'
                        ? 'text-primary'
                        : notif.type === 'reply'
                        ? 'text-accent'
                        : 'text-muted-foreground'
                    }`}
                  />
                  {!notif.isRead && (
                    <span className="w-2 h-2 rounded-full gradient-primary flex-shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Notifications;
