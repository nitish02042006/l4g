import React, { useState, useRef, useEffect } from "react";
import { SnakeGame } from "./components/SnakeGame";
import { MusicPlayer } from "./components/MusicPlayer";
import { Playlist } from "./components/Playlist";
import { motion } from "motion/react";
import { Trophy, Music, Zap, Keyboard, Info } from "lucide-react";
import { TRACKS } from "./constants";

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  // Music State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) setHighScore(newScore);
  };

  const handleGameOver = (finalScore: number) => {
    // Score logic handled by update
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#e0e0e0] font-sans selection:bg-neon-cyan selection:text-black flex flex-col p-6 space-y-6 overflow-hidden">
      <audio
        ref={audioRef}
        src={TRACKS[currentTrackIndex]?.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      {/* Header */}
      <header className="flex justify-between items-center px-4 w-full">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 neon-border-pink rounded-lg flex items-center justify-center">
            <div className="w-6 h-6 bg-neon-pink rounded-sm rotate-45 animate-pulse"></div>
          </div>
          <h1 className="text-3xl font-black tracking-tighter uppercase neon-text-pink">
            SynthSnake <span className="text-white opacity-40 font-light lowercase">v1.0</span>
          </h1>
        </div>

        <div className="flex space-x-12">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Session Data</p>
            <p className="text-3xl font-mono neon-text-cyan font-bold leading-tight">
              {score.toString().padStart(6, '0')}
            </p>
          </div>
          <div className="text-right border-l border-white/10 pl-12">
            <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Grid Record</p>
            <p className="text-3xl font-mono text-white font-bold leading-tight opacity-80">
              {highScore.toString().padStart(6, '0')}
            </p>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 min-h-0">
        {/* Left: Playlist */}
        <div className="md:col-span-3 flex flex-col h-full min-h-[400px]">
          <Playlist 
            currentTrackIndex={currentTrackIndex} 
            onTrackSelect={selectTrack} 
          />
        </div>

        {/* Center: Game */}
        <div className="md:col-span-6 flex items-center justify-center relative">
          <SnakeGame 
            onScoreUpdate={handleScoreUpdate}
            onGameOver={handleGameOver}
          />
        </div>

        {/* Right: Instructions */}
        <div className="md:col-span-3 flex flex-col space-y-6 h-full min-h-[400px]">
          <div className="glass p-6 rounded-2xl border border-white/10 flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <Keyboard className="text-white/40" size={18} />
              <h2 className="text-xs font-bold uppercase tracking-widest text-white/40">Neural Link</h2>
            </div>
            
            <ul className="space-y-6 flex-1">
              <li className="flex items-start space-x-4">
                <div className="flex flex-col gap-1 items-center">
                  <div className="w-8 h-8 rounded bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center text-xs font-black text-neon-pink">↑</div>
                  <div className="flex gap-1">
                    <div className="w-8 h-8 rounded bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center text-xs font-black text-neon-pink">←</div>
                    <div className="w-8 h-8 rounded bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center text-xs font-black text-neon-pink">↓</div>
                    <div className="w-8 h-8 rounded bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center text-xs font-black text-neon-pink">→</div>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-white uppercase tracking-tight mb-1">Directional Control</p>
                  <span className="text-[10px] text-white/30 leading-snug">Calibrate the snake's path through the neon grid.</span>
                </div>
              </li>

              <li className="flex items-start space-x-4 pt-6 border-t border-white/5">
                <div className="w-12 h-8 rounded bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-[10px] font-black text-neon-cyan tracking-tighter">SPACE</div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-white uppercase tracking-tight mb-1">System Override</p>
                  <span className="text-[10px] text-white/30 leading-snug">Toggle between active simulation and standby mode.</span>
                </div>
              </li>
            </ul>

            <div className="mt-8 p-4 bg-neon-pink/5 rounded-xl border border-neon-pink/10">
              <div className="flex items-center gap-2 mb-2">
                <Info size={12} className="text-neon-pink" />
                <p className="text-[10px] text-neon-pink uppercase font-black tracking-widest">Protocol</p>
              </div>
              <p className="text-[11px] text-white/50 italic leading-relaxed">
                Synchronization is key. The simulation accelerates as the data segments are collected.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer: Music Player */}
      <MusicPlayer 
        currentTrackIndex={currentTrackIndex}
        isPlaying={isPlaying}
        onPlayPause={togglePlay}
        onNext={nextTrack}
        onPrev={prevTrack}
        progress={progress}
      />
    </div>
  );
}
