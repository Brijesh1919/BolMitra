import { Category } from '@/types';

const categoryConfig: Record<Category, { label: string; emoji: string; className: string }> = {
  story: { label: 'Story', emoji: '📖', className: 'bg-secondary text-secondary-foreground' },
  poetry: { label: 'Poetry', emoji: '✨', className: 'bg-secondary text-secondary-foreground' },
  song: { label: 'Song', emoji: '🎵', className: 'bg-secondary text-secondary-foreground' },
  funny: { label: 'Funny', emoji: '😂', className: 'bg-secondary text-secondary-foreground' },
  confession: { label: 'Confession', emoji: '🤫', className: 'bg-secondary text-secondary-foreground' },
};

interface CategoryBadgeProps {
  category: Category;
  size?: 'sm' | 'md';
}

const CategoryBadge = ({ category, size = 'sm' }: CategoryBadgeProps) => {
  const config = categoryConfig[category];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${config.className} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
      }`}
    >
      <span>{config.emoji}</span>
      {config.label}
    </span>
  );
};

export default CategoryBadge;
