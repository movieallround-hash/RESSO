
import React, { useRef, useEffect } from 'react';
import type { Song } from '../types';

interface LyricsDisplayProps {
  lyrics: Song['lyrics'];
  currentTime: number;
}

export const LyricsDisplay: React.FC<LyricsDisplayProps> = ({ lyrics, currentTime }) => {
  const activeLineRef = useRef<HTMLParagraphElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLineIndex = lyrics.slice().reverse().findIndex(line => currentTime >= line.time);
  const currentLineIndex = activeLineIndex !== -1 ? lyrics.length - 1 - activeLineIndex : -1;

  useEffect(() => {
    if (activeLineRef.current && containerRef.current) {
      const container = containerRef.current;
      const activeLine = activeLineRef.current;
      const offset = activeLine.offsetTop - container.offsetTop - container.clientHeight / 2 + activeLine.clientHeight / 2;
      container.scrollTo({
        top: offset,
        behavior: 'smooth',
      });
    }
  }, [currentLineIndex]);

  return (
    <div ref={containerRef} className="h-full overflow-y-auto text-center font-semibold text-lg space-y-4 py-4">
      {lyrics.map((line, index) => (
        <p
          key={index}
          ref={index === currentLineIndex ? activeLineRef : null}
          className={`transition-all duration-300 ${
            index === currentLineIndex
              ? 'text-white scale-105'
              : 'text-gray-400 opacity-50'
          }`}
        >
          {line.text}
        </p>
      ))}
    </div>
  );
};
