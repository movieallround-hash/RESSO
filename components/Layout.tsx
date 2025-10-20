
import React, { useState } from 'react';
import type { View } from '../App';
import type { Song } from '../types';
import { BottomNav } from './BottomNav';
import { MusicPlayer } from './MusicPlayer';
import { FullPlayerView } from './FullPlayerView';
import { RecommendationModal } from './RecommendationModal';
import { WandIcon } from './Icons';
import { useTheme } from '../hooks/useTheme';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setCurrentView: (view: View) => void;
  currentSong: Song;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentView,
  setCurrentView,
  currentSong,
  isPlaying,
  setIsPlaying,
  onNext,
  onPrev
}) => {
  const [isPlayerExpanded, setPlayerExpanded] = useState(false);
  const [isRecoModalOpen, setRecoModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col font-sans bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
      <div className="absolute top-4 right-4 z-50 flex items-center gap-4">
        <button onClick={() => setRecoModalOpen(true)} className="p-2 rounded-full bg-black/20 dark:bg-white/20 text-white backdrop-blur-sm hover:bg-black/40 dark:hover:bg-white/40 transition">
          <WandIcon className="w-6 h-6" />
        </button>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-black/20 dark:bg-white/20 text-white backdrop-blur-sm hover:bg-black/40 dark:hover:bg-white/40 transition"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>

      <main className="flex-1 overflow-y-auto pb-32">
        {children}
      </main>

      <div className="absolute bottom-0 left-0 right-0 z-40">
        <MusicPlayer
          song={currentSong}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onExpand={() => setPlayerExpanded(true)}
        />
        <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
      </div>

      {isPlayerExpanded && (
        <FullPlayerView
          song={currentSong}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onClose={() => setPlayerExpanded(false)}
          onNext={onNext}
          onPrev={onPrev}
        />
      )}
      {isRecoModalOpen && (
        <RecommendationModal onClose={() => setRecoModalOpen(false)} />
      )}
    </div>
  );
};
