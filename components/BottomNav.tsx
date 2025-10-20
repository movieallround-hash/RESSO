
import React from 'react';
import type { View } from '../App';
import { HomeIcon, CompassIcon, UserIcon } from './Icons';

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const navItems: { view: View; label: string; icon: React.FC<{className?: string}> }[] = [
  { view: 'home', label: 'Home', icon: HomeIcon },
  { view: 'discover', label: 'Discover', icon: CompassIcon },
  { view: 'profile', label: 'Profile', icon: UserIcon },
];

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView }) => {
  return (
    <nav className="bg-white/70 dark:bg-black/70 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setCurrentView(item.view)}
            className={`flex flex-col items-center justify-center w-20 transition-colors duration-200 ${
              currentView === item.view ? 'text-brand-pink' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
