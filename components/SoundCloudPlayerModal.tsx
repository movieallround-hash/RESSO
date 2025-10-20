
import React, { useState } from 'react';
import type { SoundCloudTrack } from '../types';
import { CloseIcon, PlayIcon, PauseIcon, SoundCloudIcon } from './Icons';

interface SoundCloudPlayerModalProps {
  track: SoundCloudTrack;
  onClose: () => void;
}

export const SoundCloudPlayerModal: React.FC<SoundCloudPlayerModalProps> = ({ track, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-sm flex flex-col overflow-hidden text-black dark:text-white">
        <header className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
            <SoundCloudIcon className="w-7 h-7 text-orange-500"/>
            <p className="text-xs text-gray-500 dark:text-gray-400">Now Streaming from SoundCloud</p>
            <button onClick={onClose} className="text-gray-500 hover:text-black dark:hover:text-white">
                <CloseIcon className="w-6 h-6" />
            </button>
        </header>
        
        <div className="p-6 flex flex-col items-center">
            <img src={track.artworkUrl} alt={track.title} className="w-48 h-48 rounded-lg shadow-lg" />
            <h2 className="text-xl font-bold mt-4">{track.title}</h2>
            <p className="text-md text-gray-600 dark:text-gray-400">{track.artist.name}</p>

            <div className="w-full mt-6">
                <div className="flex items-center gap-3">
                    <button onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? <PauseIcon className="w-8 h-8 text-orange-500" /> : <PlayIcon className="w-8 h-8 text-orange-500" />}
                    </button>
                    <div className="flex-1 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full">
                        <div 
                            className="h-full bg-orange-500 rounded-full" 
                            style={{ width: isPlaying ? '35%' : '0%', transition: 'width 0.3s linear' }}
                        ></div>
                    </div>
                </div>
            </div>

            <a 
                href={track.streamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 bg-orange-500 text-white font-semibold px-6 py-2 rounded-full text-sm hover:bg-orange-600 transition"
            >
                View on SoundCloud
            </a>
        </div>
      </div>
    </div>
  );
};