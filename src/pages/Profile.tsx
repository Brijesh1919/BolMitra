import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, LogOut, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockPosts } from '@/data/mockData';
import AudioCard from '@/components/AudioCard';
import BottomNav from '@/components/BottomNav';
import EditProfileDialog from '@/components/EditProfileDialog';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Profile = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('anonymous_user');
  const [editOpen, setEditOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const myPosts = mockPosts.filter((p) => p.userId === '1').slice(0, 5);

  const handleSaveUsername = (newUsername: string) => {
    setUsername(newUsername);
    toast.success('Username updated!');
  };

  const handleLogout = () => {
    setLogoutOpen(false);
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <h1 className="text-lg font-display font-bold text-foreground">My Profile</h1>
          <button
            onClick={() => toast.info('Settings coming soon!')}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
          >
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 shadow-card mb-6"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-3xl shadow-glow">
              🎭
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-display font-bold text-foreground">{username}</h2>
                <button
                  onClick={() => setEditOpen(true)}
                  className="p-1 rounded-full hover:bg-secondary transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground">Anonymous Voice Creator</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Posts', value: '12' },
              { label: 'Followers', value: '2.3k' },
              { label: 'Following', value: '156' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-display font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => setEditOpen(true)}
            className="glass-card rounded-xl p-3 flex items-center gap-2 transition-transform active:scale-[0.98]"
          >
            <Edit2 className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground font-medium">Edit Profile</span>
          </button>
          <button
            onClick={() => setLogoutOpen(true)}
            className="glass-card rounded-xl p-3 flex items-center gap-2 transition-transform active:scale-[0.98]"
          >
            <LogOut className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground font-medium">Log Out</span>
          </button>
        </div>

        {/* My Posts */}
        <h3 className="text-sm font-display font-semibold text-foreground mb-3">My Posts</h3>
        <div className="flex flex-col gap-4">
          {myPosts.length > 0 ? (
            myPosts.map((post, index) => (
              <AudioCard key={post.id} post={post} index={index} />
            ))
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm text-muted-foreground">No posts yet. Start recording!</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />

      {/* Edit Profile Dialog */}
      <EditProfileDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        username={username}
        onSave={handleSaveUsername}
      />

      {/* Logout Confirmation */}
      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent className="glass-card border-border max-w-sm">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">Log Out?</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              You'll be logged out of your anonymous session. Your posts will remain visible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-secondary text-secondary-foreground border-border">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              className="bg-destructive text-destructive-foreground"
            >
              Log Out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Profile;
