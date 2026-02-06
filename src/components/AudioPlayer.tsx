import { useState, useRef, useCallback, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  duration: number;
  audioUrl?: string;
  compact?: boolean;
  autoPlay?: boolean;
}

const AudioPlayer = ({ duration, audioUrl, compact = false, autoPlay = false }: AudioPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.1;
          if (next >= duration) {
            setIsPlaying(false);
            return 0;
          }
          setProgress((next / duration) * 100);
          return next;
        });
      }, 100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, duration]);

  const waveformBars = compact ? 20 : 32;

  return (
    <div className={`flex items-center gap-3 ${compact ? '' : 'w-full'}`}>
      <button
        onClick={togglePlay}
        className={`flex-shrink-0 rounded-full gradient-primary flex items-center justify-center shadow-glow transition-transform active:scale-95 ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        }`}
      >
        {isPlaying ? (
          <Pause className={`text-primary-foreground ${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} />
        ) : (
          <Play className={`text-primary-foreground ml-0.5 ${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} />
        )}
      </button>

      <div className="flex-1 flex flex-col gap-1.5">
        <div className="flex items-end gap-[2px] h-6 overflow-hidden">
          {Array.from({ length: waveformBars }).map((_, i) => {
            const barProgress = (i / waveformBars) * 100;
            const isActive = barProgress <= progress;
            const height = Math.random() * 60 + 40;

            return (
              <motion.div
                key={i}
                className={`flex-1 rounded-full transition-colors duration-150 ${
                  isActive ? 'gradient-primary' : 'bg-secondary'
                }`}
                style={{ height: `${height}%` }}
                animate={isPlaying && isActive ? { scaleY: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.05 }}
              />
            );
          })}
        </div>

        <div className="flex justify-between">
          <span className="text-[10px] text-muted-foreground">{formatTime(currentTime)}</span>
          <span className="text-[10px] text-muted-foreground">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
