import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  username: string;
  onSave: (newUsername: string) => void;
}

const EditProfileDialog = ({ open, onOpenChange, username, onSave }: EditProfileDialogProps) => {
  const [newUsername, setNewUsername] = useState(username);

  const handleSave = () => {
    if (newUsername.trim()) {
      onSave(newUsername.trim());
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-border max-w-sm mx-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">Edit Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm text-muted-foreground">
              Username
            </Label>
            <Input
              id="username"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Enter username..."
              className="bg-secondary border-border text-foreground"
              maxLength={24}
            />
            <p className="text-[10px] text-muted-foreground">
              {newUsername.length}/24 characters
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!newUsername.trim() || newUsername.trim() === username}
            className="gradient-primary text-primary-foreground"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
