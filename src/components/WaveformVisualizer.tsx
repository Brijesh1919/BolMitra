import { motion } from 'framer-motion';

interface WaveformVisualizerProps {
  isActive: boolean;
  barCount?: number;
  className?: string;
}

const WaveformVisualizer = ({ isActive, barCount = 40, className = '' }: WaveformVisualizerProps) => {
  return (
    <div className={`flex items-center justify-center gap-[2px] h-16 ${className}`}>
      {Array.from({ length: barCount }).map((_, i) => {
        const baseHeight = Math.sin((i / barCount) * Math.PI) * 60 + 20;
        return (
          <motion.div
            key={i}
            className="w-1 rounded-full gradient-primary"
            animate={
              isActive
                ? {
                    height: [`${baseHeight}%`, `${Math.random() * 80 + 20}%`, `${baseHeight}%`],
                  }
                : { height: `${baseHeight * 0.3}%` }
            }
            transition={
              isActive
                ? {
                    duration: 0.4 + Math.random() * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.02,
                  }
                : { duration: 0.3 }
            }
          />
        );
      })}
    </div>
  );
};

export default WaveformVisualizer;
