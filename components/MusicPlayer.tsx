
import React from 'react';
import type { Song } from '../types';
import { PlayIcon, PauseIcon } from './Icons';

interface MusicPlayerProps {
  song: Song;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onExpand: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ song, isPlaying, setIsPlaying, onExpand }) => {
  return (
    <div
      className="bg-gray-200/80 dark:bg-gray-800/80 backdrop-blur-lg p-2 flex items-center gap-4 cursor-pointer"
      onClick={onExpand}
    >
      <img src={song.albumArt} alt={song.title} className="w-12 h-12 rounded-md" />
      <div className="flex-1 overflow-hidden">
        <p className="font-bold text-sm truncate text-black dark:text-white">{song.title}</p>
        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{song.artist.name}</p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsPlaying(!isPlaying);
        }}
        className="text-black dark:text-white p-2"
      >
        {isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
      </button>
    </div>
  );
};
