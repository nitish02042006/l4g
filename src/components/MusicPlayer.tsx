import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { TRACKS } from "../constants";
import { motion, AnimatePresence } from "motion/react";

interface MusicPlayerProps {
  currentTrackIndex: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  progress: number;
  onProgressChange?: (p: number) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentTrackIndex,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  progress
}) => {
  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <footer className="h-24 glass rounded-2xl neon-border-cyan flex items-center px-8 space-x-8 w-full">
      {/* Current Track Info */}
      <div className="flex items-center space-x-4 w-72">
        <div className="w-12 h-12 bg-gradient-to-br from-neon-pink to-neon-cyan rounded-lg shadow-lg flex-shrink-0 animate-pulse overflow-hidden">
          <img src={currentTrack.coverUrl} alt="" className="w-full h-full object-cover opacity-50" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-black truncate text-white uppercase tracking-tight">{currentTrack.title}</p>
          <p className="text-[10px] text-white/40 uppercase tracking-widest truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Controls and Progress */}
      <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto">
        <div className="flex items-center justify-center space-x-8 mb-2">
          <button 
            onClick={onPrev}
            className="w-10 h-10 flex items-center justify-center opacity-60 hover:opacity-100 hover:neon-text-cyan transition-all"
          >
            <SkipBack size={24} />
          </button>
          
          <button
            onClick={onPlayPause}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play className="ml-1" size={24} fill="currentColor" />}
          </button>

          <button
            onClick={onNext}
            className="w-10 h-10 flex items-center justify-center opacity-60 hover:opacity-100 hover:neon-text-cyan transition-all"
          >
            <SkipForward size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full relative">
          <motion.div
            className="absolute left-0 top-0 h-full bg-neon-cyan rounded-full shadow-[0_0_8px_#00f3ff]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Volume / Extra */}
      <div className="w-72 flex items-center justify-end space-x-4">
        <div className="flex items-center space-x-3 text-white/40">
          <Volume2 size={16} />
          <div className="w-24 h-1 bg-white/10 rounded-full relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-2/3 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
};
