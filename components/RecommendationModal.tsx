
import React, { useState } from 'react';
import { generateMusicRecommendations } from '../services/geminiService';
import type { Song } from '../types';
import { CloseIcon, WandIcon } from './Icons';

interface RecommendationModalProps {
  onClose: () => void;
}

export const RecommendationModal: React.FC<RecommendationModalProps> = ({ onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [recommendations, setRecommendations] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError(null);
    setRecommendations([]);
    try {
      const result = await generateMusicRecommendations(prompt);
      setRecommendations(result);
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <WandIcon className="w-6 h-6 text-brand-purple" />
            <h2 className="text-lg font-bold text-black dark:text-white">AI Recommendations</h2>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-black dark:hover:text-white">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>

        <div className="p-6 flex-1 overflow-y-auto">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Describe the kind of music you're in the mood for, and our AI will generate some recommendations for you.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., upbeat synthwave for coding"
              className="flex-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="bg-brand-purple text-white font-semibold px-4 py-2 rounded-lg disabled:bg-opacity-50 flex items-center justify-center"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
              ) : (
                'Generate'
              )}
            </button>
          </div>

          {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

          <div className="mt-6 space-y-3">
            {recommendations.map((song) => (
              <div key={song.id} className="flex items-center gap-4 bg-white dark:bg-gray-700/50 p-2 rounded-lg">
                <img src={song.albumArt} alt={song.title} className="w-12 h-12 rounded" />
                <div>
                  <p className="font-semibold text-black dark:text-white">{song.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{song.artist.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
