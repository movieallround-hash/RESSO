
import React from 'react';
import type { User } from '../types';
import { MOCK_PLAYLISTS } from '../constants';

interface ProfilePageProps {
  user: User;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user }) => {
  return (
    <div className="animate-fade-in text-black dark:text-white">
      <div className="h-40 bg-gradient-to-r from-brand-purple to-brand-pink"></div>
      <div className="p-4 -mt-16">
        <div className="flex flex-col items-center">
          <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full border-4 border-gray-100 dark:border-gray-900 shadow-lg" />
          <h1 className="text-2xl font-bold mt-4">{user.name}</h1>
          <div className="flex gap-6 mt-4 text-center">
            <div>
              <p className="font-bold text-lg">{user.followers.toLocaleString()}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Followers</p>
            </div>
            <div>
              <p className="font-bold text-lg">{user.following.toLocaleString()}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Following</p>
            </div>
          </div>
          <button className="mt-6 bg-brand-pink text-white font-semibold px-8 py-2 rounded-full">Follow</button>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">My Playlists</h2>
          <div className="space-y-3">
            {MOCK_PLAYLISTS.slice(0, 2).map(playlist => (
              <div key={playlist.id} className="flex items-center gap-4 bg-gray-200 dark:bg-gray-800 p-2 rounded-lg">
                <img src={playlist.coverArt} alt={playlist.name} className="w-12 h-12 rounded" />
                <div>
                  <p className="font-semibold">{playlist.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{playlist.songCount} songs</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
