/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

interface MusicPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  progress: number;
}

export default function MusicPlayer({
  currentTrack,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  progress,
}: MusicPlayerProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center gap-4 mb-6">
        <div 
          className="w-16 h-16 rounded-xl flex items-center justify-center relative overflow-hidden group shadow-lg"
          style={{ backgroundColor: currentTrack.color }}
          id="album-art"
        >
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
          <Music className="w-8 h-8 text-white relative z-10" />
          {isPlaying && (
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-white/20"
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="font-bold text-white truncate text-lg tracking-tight" id="track-title">
                {currentTrack.title}
              </h3>
              <p className="text-zinc-400 text-sm truncate uppercase tracking-widest font-medium" id="track-artist">
                {currentTrack.artist}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-[10px] text-zinc-500 mb-1 font-mono uppercase tracking-widest">
          <span>{formatTime(currentTrack.duration * progress)}</span>
          <span>{formatTime(currentTrack.duration)}</span>
        </div>
        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={onPrev}
            className="text-zinc-400 hover:text-white transition-colors"
            aria-label="Previous board"
            id="prev-btn"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          <button 
            onClick={onPlayPause}
            className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            aria-label={isPlaying ? "Pause" : "Play"}
            id="play-pause-btn"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button 
            onClick={onNext}
            className="text-zinc-400 hover:text-white transition-colors"
            aria-label="Next track"
            id="next-btn"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
        <button 
          className="text-zinc-500 hover:text-white transition-colors"
          aria-label="Volume"
          id="volume-btn"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Track List Hint */}
      <div className="mt-8 pt-6 border-t border-white/5 space-y-2">
        <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-[0.2em] mb-3">Up Next</p>
        <div className="opacity-40 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-zinc-400">Digital Horizon</span>
            <span className="text-zinc-600 font-mono">03:32</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-zinc-400">Midnight Grid</span>
            <span className="text-zinc-600 font-mono">02:36</span>
          </div>
        </div>
      </div>
    </div>
  );
}
