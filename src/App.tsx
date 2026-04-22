/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import NeonBackground from './components/NeonBackground';
import { TRACKS } from './constants';

export default function App() {
  const [score, setScore] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicProgress, setMusicProgress] = useState(0);

  const currentTrack = TRACKS[currentTrackIndex];

  // Dummy music progress logic
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setMusicProgress((prev) => {
          if (prev >= 1) {
            handleNext();
            return 0;
          }
          return prev + 0.005; // Simulate progress
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setMusicProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setMusicProgress(0);
  };

  return (
    <div className="min-h-screen text-white font-sans selection:bg-white/20">
      <NeonBackground />
      
      <main className="container mx-auto px-4 py-8 lg:py-16 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 relative z-10 min-h-screen">
        
        {/* Left column: Music Player */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-auto"
        >
          <div className="mb-8">
            <h1 className="text-4xl lg:text-6xl font-black tracking-tighter text-white mb-2 leading-none uppercase">
              Retro<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Surge</span>
            </h1>
            <p className="text-zinc-500 text-xs font-mono tracking-[0.3em] uppercase">Vibrations from the future</p>
          </div>

          <MusicPlayer 
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onNext={handleNext}
            onPrev={handlePrev}
            progress={musicProgress}
          />
        </motion.div>

        {/* Center: Snake Game */}
        <motion.div
           initial={{ scale: 0.9, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="relative"
        >
          {/* Score Display */}
          <div className="absolute -top-16 left-0 right-0 flex justify-between items-end px-2">
            <div>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Status</p>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="text-xs font-bold uppercase tracking-tighter">{isPlaying ? 'LIVE' : 'STANDBY'}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mb-1">Score</p>
              <AnimatePresence mode="popLayout">
                <motion.span 
                  key={score}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="text-4xl font-black tracking-tighter block leading-none"
                  id="score-counter"
                >
                  {score.toString().padStart(3, '0')}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <SnakeGame 
            onScoreChange={setScore} 
            accentColor={currentTrack.color}
          />

          {/* Game Instructions */}
          <div className="mt-8 grid grid-cols-2 gap-4">
             <div className="bg-white/5 border border-white/5 rounded-lg p-3">
                <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest mb-2">Navigator</p>
                <div className="flex gap-1">
                  {['↑', '←', '↓', '→'].map(key => (
                    <span key={key} className="w-6 h-6 flex items-center justify-center border border-white/20 rounded text-[10px]">{key}</span>
                  ))}
                </div>
             </div>
             <div className="bg-white/5 border border-white/5 rounded-lg p-3">
                <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest mb-2">System</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 border border-white/20 rounded text-[10px]">SPACE</span>
                  <span className="text-[10px] text-zinc-400">PAUSE</span>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Right decoration (hidden on mobile) */}
        <div className="hidden xl:block fixed right-10 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none select-none">
          <p className="writing-vertical-rl text-[120px] font-black uppercase tracking-[-0.1em] text-white">
            SESSION_01
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-8 text-[10px] text-zinc-600 font-mono uppercase tracking-[0.4em] z-20">
        <span>EST. 2026</span>
        <div className="w-1 h-1 bg-zinc-800 rounded-full" />
        <span>NEONVIBE_OS v4.2</span>
      </footer>
    </div>
  );
}
