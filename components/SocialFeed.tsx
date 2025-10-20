
import React from 'react';
import type { Song } from '../types';
import { PlayIcon, CommentIcon } from './Icons';

interface SocialFeedProps {
  songs: Song[];
  setCurrentSong: (song: Song) => void;
  setIsPlaying: (playing: boolean) => void;
}

const SocialFeedCard: React.FC<{ song: Song, onPlay: () => void }> = ({ song, onPlay }) => {
  return (
    <div className="h-full w-full relative flex flex-col justify-end snap-start text-white p-4">
      <div className="absolute inset-0 z-0">
        <img src={song.albumArt} alt={song.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>
      <div className="relative z-10 flex items-end">
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{song.title}</h2>
          <p className="text-lg">{song.artist.name}</p>
          <p className="text-sm mt-2 bg-black/30 backdrop-blur-sm p-2 rounded-lg max-w-xs">
            Shared by @alexdoe: "Can't get enough of this track!"
          </p>
        </div>
        <div className="flex flex-col items-center space-y-4">
          <button onClick={onPlay} className="bg-white/30 backdrop-blur-lg p-4 rounded-full">
            <PlayIcon className="w-8 h-8"/>
          </button>
          <button className="flex flex-col items-center">
            <div className="bg-white/30 backdrop-blur-lg p-3 rounded-full">
              <CommentIcon className="w-6 h-6"/>
            </div>
            <span className="text-xs mt-1">1.2k</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const SocialFeed: React.FC<SocialFeedProps> = ({ songs, setCurrentSong, setIsPlaying }) => {
  return (
    <div className="h-full w-full overflow-y-auto snap-y snap-mandatory">
      {songs.map((song) => (
        <SocialFeedCard 
          key={song.id} 
          song={song}
          onPlay={() => {
            setCurrentSong(song);
            setIsPlaying(true);
          }}
        />
      ))}
    </div>
  );
};
