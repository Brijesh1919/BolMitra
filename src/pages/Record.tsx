import { useState } from 'react';
import { ArrowLeft, Mic, Square, Pause, Play, RotateCcw, Send, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useAudioRecorder from '@/hooks/useAudioRecorder';
import WaveformVisualizer from '@/components/WaveformVisualizer';
import { Category } from '@/types';
import { toast } from 'sonner';

const categories: { value: Category; label: string; emoji: string }[] = [
  { value: 'story', label: 'Story', emoji: '📖' },
  { value: 'poetry', label: 'Poetry', emoji: '✨' },
  { value: 'song', label: 'Song', emoji: '🎵' },
  { value: 'funny', label: 'Funny', emoji: '😂' },
  { value: 'confession', label: 'Confession', emoji: '🤫' },
];

const Record = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<Category>('story');
  const [step, setStep] = useState<'category' | 'record' | 'preview'>('category');
  const {
    isRecording,
    isPaused,
    duration,
    audioBlob,
    audioUrl,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    resetRecording,
    error,
  } = useAudioRecorder(60);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePost = () => {
    toast.success('Your voice has been shared! 🎙️');
    resetRecording();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-border">
        <button
          onClick={() => {
            if (step === 'record') setStep('category');
            else if (step === 'preview') {
              resetRecording();
              setStep('record');
            } else navigate(-1);
          }}
          className="p-2 rounded-full hover:bg-secondary transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-base font-display font-bold text-foreground">
          {step === 'category' ? 'Choose Category' : step === 'record' ? 'Record' : 'Preview'}
        </h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Category Selection */}
          {step === 'category' && (
            <motion.div
              key="category"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-sm"
            >
              <p className="text-center text-muted-foreground text-sm mb-6">
                What kind of voice post is this?
              </p>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left ${
                      selectedCategory === cat.value
                        ? 'border-primary bg-primary/10 shadow-glow'
                        : 'border-border bg-card hover:border-muted-foreground/30'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{cat.emoji}</span>
                    <span className="text-sm font-semibold text-foreground">{cat.label}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep('record')}
                className="w-full mt-6 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm shadow-glow transition-transform active:scale-[0.98]"
              >
                Continue
              </button>
            </motion.div>
          )}

          {/* Step 2: Recording */}
          {step === 'record' && (
            <motion.div
              key="record"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-sm flex flex-col items-center"
            >
              {error && (
                <div className="mb-4 p-3 rounded-xl bg-destructive/10 text-destructive text-xs text-center">
                  {error}
                </div>
              )}

              <div className="mb-2 text-muted-foreground text-xs uppercase tracking-wider">
                {selectedCategory}
              </div>

              {/* Timer */}
              <div className="mb-6">
                <span className="text-5xl font-display font-bold text-foreground tabular-nums">
                  {formatTime(duration)}
                </span>
                <div className="text-center text-xs text-muted-foreground mt-1">
                  / {formatTime(60)}
                </div>
              </div>

              {/* Progress Ring */}
              <div className="relative mb-8">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--secondary))" strokeWidth="4" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${(duration / 60) * 326.73} 326.73`}
                    className="transition-all duration-100"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(18, 90%, 55%)" />
                      <stop offset="100%" stopColor="hsl(32, 95%, 55%)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Waveform */}
                <div className="absolute inset-0 flex items-center justify-center px-6">
                  <WaveformVisualizer isActive={isRecording && !isPaused} barCount={20} />
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6">
                {!isRecording ? (
                  <button
                    onClick={async () => {
                      await startRecording();
                    }}
                    className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center shadow-glow transition-transform active:scale-95 relative"
                  >
                    <Mic className="w-8 h-8 text-primary-foreground" />
                    {/* Pulse rings */}
                    <div className="absolute inset-0 rounded-full gradient-primary opacity-30 animate-pulse-ring" />
                  </button>
                ) : (
                  <>
                    <button
                      onClick={isPaused ? resumeRecording : pauseRecording}
                      className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center transition-transform active:scale-95"
                    >
                      {isPaused ? (
                        <Play className="w-5 h-5 text-foreground ml-0.5" />
                      ) : (
                        <Pause className="w-5 h-5 text-foreground" />
                      )}
                    </button>

                    <button
                      onClick={() => {
                        stopRecording();
                        setStep('preview');
                      }}
                      className="w-20 h-20 rounded-full bg-destructive flex items-center justify-center transition-transform active:scale-95"
                    >
                      <Square className="w-8 h-8 text-destructive-foreground fill-current" />
                    </button>

                    <button
                      onClick={resetRecording}
                      className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center transition-transform active:scale-95"
                    >
                      <RotateCcw className="w-5 h-5 text-foreground" />
                    </button>
                  </>
                )}
              </div>

              <p className="text-xs text-muted-foreground mt-6 text-center">
                {isRecording
                  ? isPaused ? 'Paused. Tap play to resume.' : 'Recording... Tap stop when done.'
                  : 'Tap to start recording (max 60s)'}
              </p>
            </motion.div>
          )}

          {/* Step 3: Preview */}
          {step === 'preview' && audioUrl && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-sm flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-lg font-display font-bold text-foreground mb-1">Sounds great!</h2>
              <p className="text-sm text-muted-foreground mb-6">
                {formatTime(duration)} · {selectedCategory}
              </p>

              {/* Audio Preview */}
              <div className="w-full glass-card rounded-2xl p-4 mb-6">
                <audio controls src={audioUrl} className="w-full h-10" />
              </div>

              <div className="w-full flex gap-3">
                <button
                  onClick={() => {
                    resetRecording();
                    setStep('record');
                  }}
                  className="flex-1 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Re-record
                </button>
                <button
                  onClick={handlePost}
                  className="flex-1 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm shadow-glow transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Post
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Record;
