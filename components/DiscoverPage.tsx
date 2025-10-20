
import React, { useState, useEffect } from 'react';
import { MOCK_PLAYLISTS, MOCK_SONGS, MOCK_SOUNDCLOUD_TRACKS } from '../constants';
import type { Playlist, Song, SoundCloudTrack } from '../types';
import { SearchIcon, SoundCloudIcon } from './Icons';
import { SoundCloudPlayerModal } from './SoundCloudPlayerModal';

interface DiscoverPageProps {
  setCurrentSong: (song: Song) => void;
  setIsPlaying: (playing: boolean) => void;
}

const PlaylistCard: React.FC<{ playlist: Playlist }> = ({ playlist }) => (
  <div className="rounded-lg overflow-hidden relative group cursor-pointer">
    <img src={playlist.coverArt} alt={playlist.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
    <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-3">
      <h3 className="text-white font-bold text-lg">{playlist.name}</h3>
      <p className="text-gray-300 text-sm">{playlist.songCount} songs</p>
    </div>
  </div>
);

const SoundCloudTrackCard: React.FC<{ track: SoundCloudTrack; onClick: () => void; }> = ({ track, onClick }) => (
    <div className="flex items-center gap-3 cursor-pointer group" onClick={onClick}>
        <img src={track.artworkUrl} alt={track.title} className="w-20 h-20 rounded-lg" />
        <div className="overflow-hidden">
            <p className="font-semibold truncate text-black dark:text-white group-hover:text-brand-pink">{track.title}</p>
            <p className="text-sm truncate text-gray-600 dark:text-gray-400">{track.artist.name}</p>
        </div>
    </div>
);

export const DiscoverPage: React.FC<DiscoverPageProps> = ({ setCurrentSong, setIsPlaying }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [selectedSoundCloudTrack, setSelectedSoundCloudTrack] = useState<SoundCloudTrack | null>(null);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredSongs([]);
      return;
    }

    const lowercasedQuery = searchQuery.toLowerCase();
    const results = MOCK_SONGS.filter(song =>
      song.title.toLowerCase().includes(lowercasedQuery) ||
      song.artist.name.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredSongs(results);
  }, [searchQuery]);

  const handleSongClick = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  return (
    <div className="p-4 animate-fade-in">
      <h1 className="text-3xl font-bold mb-4 text-black dark:text-white">Discover</h1>

      <div className="relative mb-6">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for songs, artists..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-200 dark:bg-gray-800 border-transparent rounded-full py-2 pl-10 pr-4 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-pink"
        />
      </div>

      {searchQuery.trim() !== '' ? (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">Search Results</h2>
          {filteredSongs.length > 0 ? (
            <div className="space-y-3">
              {filteredSongs.map(song => (
                <div 
                  key={song.id} 
                  className="flex items-center gap-4 bg-gray-200 dark:bg-gray-800 p-2 rounded-lg cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-700"
                  onClick={() => handleSongClick(song)}
                >
                  <img src={song.albumArt} alt={song.title} className="w-12 h-12 rounded" />
                  <div>
                    <p className="font-semibold">{song.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{song.artist.name}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-center mt-8">No results found for "{searchQuery}"</p>
          )}
        </div>
      ) : (
        <>
          <section>
            <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">Made for You</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {MOCK_PLAYLISTS.map(playlist => <PlaylistCard key={playlist.id} playlist={playlist} />)}
            </div>
          </section>

          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <SoundCloudIcon className="w-8 h-8 text-orange-500" />
              <h2 className="text-xl font-semibold text-black dark:text-white">Trending on SoundCloud</h2>
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {MOCK_SOUNDCLOUD_TRACKS.map(track => (
                    <SoundCloudTrackCard key={track.id} track={track} onClick={() => setSelectedSoundCloudTrack(track)} />
                ))}
             </div>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">Trending Playlists</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[...MOCK_PLAYLISTS].reverse().map(playlist => <PlaylistCard key={playlist.id} playlist={playlist} />)}
            </div>
          </section>
        </>
      )}

      {selectedSoundCloudTrack && (
        <SoundCloudPlayerModal 
            track={selectedSoundCloudTrack}
            onClose={() => setSelectedSoundCloudTrack(null)}
        />
      )}
    </div>
  );
};