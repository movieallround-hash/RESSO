import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { SocialFeed } from './components/SocialFeed';
import { DiscoverPage } from './components/DiscoverPage';
import { ProfilePage } from './components/ProfilePage';
import { MOCK_SONGS, MOCK_USER } from './constants';
import type { Song, User } from './types';

export type View = 'home' | 'discover' | 'profile';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [currentSong, setCurrentSong] = useState<Song>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [user] = useState<User>(MOCK_USER);

  useEffect(() => {
    // Preload album art images
    MOCK_SONGS.forEach(song => {
      const img = new Image();
      img.src = song.albumArt;
    });
  }, []);

  const handleNextSong = () => {
    const currentIndex = MOCK_SONGS.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % MOCK_SONGS.length;
    setCurrentSong(MOCK_SONGS[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrevSong = () => {
    const currentIndex = MOCK_SONGS.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + MOCK_SONGS.length) % MOCK_SONGS.length;
    setCurrentSong(MOCK_SONGS[prevIndex]);
    setIsPlaying(true);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <SocialFeed songs={MOCK_SONGS} setCurrentSong={setCurrentSong} setIsPlaying={setIsPlaying} />;
      case 'discover':
        return <DiscoverPage setCurrentSong={setCurrentSong} setIsPlaying={setIsPlaying} />;
      case 'profile':
        return <ProfilePage user={user} />;
      default:
        return <SocialFeed songs={MOCK_SONGS} setCurrentSong={setCurrentSong} setIsPlaying={setIsPlaying} />;
    }
  };

  return (
    <Layout
      currentView={currentView}
      setCurrentView={setCurrentView}
      currentSong={currentSong}
      isPlaying={isPlaying}
      setIsPlaying={setIsPlaying}
      onNext={handleNextSong}
      onPrev={handlePrevSong}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;