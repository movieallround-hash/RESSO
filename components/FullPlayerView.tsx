
import React, { useState, useEffect } from 'react';
import type { Song } from '../types';
import { LyricsDisplay } from './LyricsDisplay';
import { CommentSection } from './CommentSection';
import { 
  ChevronDownIcon, PrevIcon, NextIcon, PlayIcon, PauseIcon, ShuffleIcon, LoopIcon, LyricsIcon, CommentIcon 
} from './Icons';

interface FullPlayerViewProps {
  song: Song;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

type PlayerTab = 'lyrics' | 'comments';

export const FullPlayerView: React.FC<FullPlayerViewProps> = ({ song, isPlaying, setIsPlaying, onClose, onNext, onPrev }) => {
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<PlayerTab>('lyrics');

  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress(p => {
          if (p >= song.duration) {
            onNext();
            return 0;
          }
          return p + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, song.duration, onNext]);
  
  useEffect(() => {
    setProgress(0);
  }, [song]);


  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xl z-50 flex flex-col animate-slide-up">
      <div className="absolute inset-0 z-0">
        <img src={song.albumArt} alt="" className="w-full h-full object-cover opacity-30 blur-2xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 flex-1 flex flex-col p-6 text-white">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onClose}><ChevronDownIcon className="w-8 h-8" /></button>
          <div className="text-center">
            <p className="font-bold text-lg">{song.title}</p>
            <p className="text-sm text-gray-300">{song.artist.name}</p>
          </div>
          <div className="w-8"></div>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center gap-4 min-h-0">
           <div className="w-full aspect-square max-w-sm p-4">
              <img src={song.albumArt} alt={song.title} className="w-full h-full object-cover rounded-2xl shadow-2xl shadow-black/50" />
            </div>
          <div className="w-full max-w-sm mt-4">
             <div className="flex justify-center mb-4 space-x-4">
                <button 
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${activeTab === 'lyrics' ? 'bg-white/20 text-white' : 'text-gray-400'}`} 
                  onClick={() => setActiveTab('lyrics')}
                >
                  <LyricsIcon className="w-6 h-6 inline-block mr-2"/>Lyrics
                </button>
                <button 
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${activeTab === 'comments' ? 'bg-white/20 text-white' : 'text-gray-400'}`} 
                  onClick={() => setActiveTab('comments')}
                >
                  <CommentIcon className="w-6 h-6 inline-block mr-2"/>Comments
                </button>
              </div>
            <div className="h-40 overflow-y-auto rounded-lg bg-black/20 p-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {activeTab === 'lyrics' ? <LyricsDisplay lyrics={song.lyrics} currentTime={progress} /> : <CommentSection />}
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm mx-auto mt-4">
          <div className="w-full bg-white/20 rounded-full h-1.5">
            <div className="bg-brand-pink h-1.5 rounded-full" style={{ width: `${(progress / song.duration) * 100}%` }}></div>
          </div>
          <div className="flex justify-between text-xs mt-1 text-gray-300">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(song.duration)}</span>
          </div>
        </div>

        <div className="flex justify-around items-center mt-4 w-full max-w-sm mx-auto">
          <button className="text-gray-300 hover:text-white"><ShuffleIcon className="w-6 h-6" /></button>
          <button onClick={onPrev} className="text-white"><PrevIcon className="w-10 h-10" /></button>
          <button onClick={() => setIsPlaying(!isPlaying)} className="bg-brand-pink rounded-full p-4 text-white shadow-lg shadow-brand-pink/50">
            {isPlaying ? <PauseIcon className="w-10 h-10" /> : <PlayIcon className="w-10 h-10" />}
          </button>
          <button onClick={onNext} className="text-white"><NextIcon className="w-10 h-10" /></button>
          <button className="text-gray-300 hover:text-white"><LoopIcon className="w-6 h-6" /></button>
        </div>
      </div>
    </div>
  );
};
