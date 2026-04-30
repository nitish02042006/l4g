import { Track } from "./types";

export const TRACKS: Track[] = [
  {
    id: "1",
    title: "Neon Horizon",
    artist: "SynthAura AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverUrl: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Glitch Matrix",
    artist: "CyberCore Genesis",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Void Signal",
    artist: "Neural Flux",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400&auto=format&fit=crop",
  },
];

export const GRID_SIZE = 20;
export const CANVAS_SIZE = 400;
export const INITIAL_SPEED = 150;
