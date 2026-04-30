import React from "react";
import { TRACKS } from "../constants";
import { Music } from "lucide-react";

interface PlaylistProps {
  currentTrackIndex: number;
  onTrackSelect: (index: number) => void;
}

export const Playlist: React.FC<PlaylistProps> = ({ currentTrackIndex, onTrackSelect }) => {
  return (
    <div className="glass p-6 rounded-2xl neon-border-cyan flex-1 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <Music className="text-cyan-400" size={18} />
        <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Atmospheric Data</h2>
      </div>
      
      <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {TRACKS.map((track, index) => (
          <button
            key={track.id}
            onClick={() => onTrackSelect(index)}
            className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 group ${
              currentTrackIndex === index 
                ? "bg-white/10 border-l-4 border-neon-pink" 
                : "hover:bg-white/5 border-l-4 border-transparent"
            }`}
          >
            <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-mono ${
              currentTrackIndex === index ? "bg-neon-pink text-white" : "bg-white/5 text-white/40"
            }`}>
              {(index + 1).toString().padStart(2, '0')}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-bold truncate ${currentTrackIndex === index ? "text-white" : "text-white/70"}`}>
                {track.title}
              </p>
              <p className="text-[10px] text-white/40 uppercase tracking-tighter">
                {track.artist}
              </p>
            </div>
            {currentTrackIndex === index && (
              <div className="flex gap-0.5 items-end h-4">
                <div className="w-1 bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1 bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1 bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase text-white/30 font-bold tracking-widest">System Status</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#00f3ff]" />
            <span className="text-[10px] text-cyan-500 font-bold">READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
