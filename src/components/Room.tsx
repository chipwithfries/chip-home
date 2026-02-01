'use client';

import { useEffect, useState } from 'react';

interface RoomProps {
  timeOfDay: 'morning' | 'day' | 'evening' | 'night';
  vibeMode?: boolean;
}

export default function Room({ timeOfDay, vibeMode }: RoomProps) {
  const [stars, setStars] = useState<{ x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate random stars for night sky
    if (timeOfDay === 'night') {
      setStars(
        Array.from({ length: 20 }, () => ({
          x: Math.random() * 100,
          y: Math.random() * 60,
          delay: Math.random() * 2,
        }))
      );
    }
  }, [timeOfDay]);

  const windowGradient = {
    morning: 'bg-gradient-to-b from-orange-300 via-yellow-200 to-blue-300',
    day: 'bg-gradient-to-b from-sky-400 via-sky-300 to-sky-200',
    evening: 'bg-gradient-to-b from-orange-500 via-pink-400 to-purple-600',
    night: 'bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-900',
  };

  return (
    <div className="relative w-full h-full">
      {/* Floor */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1/3"
        style={{
          background: `
            repeating-linear-gradient(
              45deg,
              #6b5344 0px,
              #6b5344 8px,
              #5a4436 8px,
              #5a4436 16px
            )
          `,
        }}
      />

      {/* Back Wall */}
      <div 
        className="absolute top-0 left-0 right-0 h-2/3"
        style={{
          background: vibeMode 
            ? `linear-gradient(180deg, #4a1a6b 0%, #2d1f4e 100%)`
            : `linear-gradient(180deg, #3d2d5a 0%, #2a1f4e 100%)`,
        }}
      />

      {/* Window */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-24">
        {/* Window frame */}
        <div className="absolute inset-0 bg-amber-900 p-1">
          <div className={`w-full h-full ${windowGradient[timeOfDay]} relative overflow-hidden`}>
            {/* Window cross */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-amber-800" />
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-amber-800" />
            
            {/* Stars for night */}
            {timeOfDay === 'night' && stars.map((star, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  animationDelay: `${star.delay}s`,
                }}
              />
            ))}

            {/* Sun/Moon */}
            {timeOfDay === 'day' && (
              <div className="absolute top-2 right-4 w-6 h-6 bg-yellow-300 rounded-full shadow-lg shadow-yellow-300/50" />
            )}
            {timeOfDay === 'morning' && (
              <div className="absolute bottom-2 left-4 w-6 h-6 bg-orange-400 rounded-full shadow-lg shadow-orange-400/50" />
            )}
            {timeOfDay === 'evening' && (
              <div className="absolute bottom-4 right-2 w-6 h-6 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50" />
            )}
            {timeOfDay === 'night' && (
              <div className="absolute top-3 right-3 w-5 h-5 bg-gray-200 rounded-full shadow-lg shadow-gray-200/30" />
            )}
          </div>
        </div>
        {/* Window sill */}
        <div className="absolute -bottom-2 -left-2 -right-2 h-3 bg-amber-800" />
      </div>

      {/* Desk Area (right side) */}
      <div className="absolute bottom-[33%] right-8">
        {/* Desk */}
        <div className="relative">
          <div className="w-40 h-6 bg-amber-700" />
          <div className="absolute -bottom-12 left-2 w-4 h-12 bg-amber-800" />
          <div className="absolute -bottom-12 right-2 w-4 h-12 bg-amber-800" />
          
          {/* Monitor */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2">
            <div className="w-24 h-16 bg-gray-800 border-4 border-gray-700 flex items-center justify-center">
              <div className={`w-20 h-12 ${vibeMode ? 'bg-purple-500' : 'bg-green-900'} flex items-center justify-center overflow-hidden`}>
                <div className="text-green-400 font-mono text-xs animate-pulse">
                  {'>'}_
                </div>
              </div>
            </div>
            <div className="w-4 h-4 bg-gray-700 mx-auto" />
            <div className="w-8 h-2 bg-gray-700 mx-auto" />
          </div>

          {/* Keyboard */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-gray-600 border border-gray-500" />
        </div>
      </div>

      {/* Bookshelf (left side) */}
      <div className="absolute bottom-[33%] left-8">
        <div className="relative w-20 h-32 bg-amber-800 border-4 border-amber-900">
          {/* Shelves */}
          <div className="absolute top-0 left-0 right-0 h-1/3 border-b-4 border-amber-900 flex items-end gap-1 p-1">
            <div className="w-3 h-6 bg-red-600" />
            <div className="w-3 h-7 bg-blue-600" />
            <div className="w-3 h-5 bg-green-600" />
            <div className="w-3 h-6 bg-yellow-600" />
          </div>
          <div className="absolute top-1/3 left-0 right-0 h-1/3 border-b-4 border-amber-900 flex items-end gap-1 p-1">
            <div className="w-3 h-5 bg-purple-600" />
            <div className="w-3 h-6 bg-pink-600" />
            <div className="w-3 h-4 bg-orange-600" />
          </div>
          <div className="absolute top-2/3 left-0 right-0 h-1/3 flex items-end gap-1 p-1">
            <div className="w-3 h-6 bg-teal-600" />
            <div className="w-3 h-5 bg-indigo-600" />
            <div className="w-3 h-7 bg-rose-600" />
            <div className="w-3 h-4 bg-cyan-600" />
          </div>
        </div>
      </div>

      {/* Bed Area (bottom left) */}
      <div className="absolute bottom-4 left-16">
        {/* Bed frame */}
        <div className="relative">
          <div className="w-28 h-12 bg-amber-700 rounded-t-lg" />
          {/* Mattress */}
          <div className="absolute top-1 left-1 right-1 h-10 bg-blue-200 rounded-t-md" />
          {/* Pillow */}
          <div className="absolute top-2 left-2 w-8 h-6 bg-white rounded-md" />
          {/* Blanket */}
          <div className="absolute top-4 right-2 left-10 h-6 bg-blue-400 rounded-sm" />
        </div>
      </div>

      {/* Music Corner (bottom right) */}
      <div className="absolute bottom-4 right-16">
        {/* Speakers */}
        <div className="flex gap-8">
          <div className={`w-8 h-16 bg-gray-800 border-2 border-gray-700 flex flex-col items-center justify-center gap-2 ${vibeMode ? 'animate-pulse' : ''}`}>
            <div className={`w-4 h-4 rounded-full ${vibeMode ? 'bg-purple-500' : 'bg-gray-600'}`} />
            <div className={`w-3 h-3 rounded-full ${vibeMode ? 'bg-pink-500' : 'bg-gray-600'}`} />
          </div>
          <div className={`w-8 h-16 bg-gray-800 border-2 border-gray-700 flex flex-col items-center justify-center gap-2 ${vibeMode ? 'animate-pulse' : ''}`}>
            <div className={`w-4 h-4 rounded-full ${vibeMode ? 'bg-purple-500' : 'bg-gray-600'}`} />
            <div className={`w-3 h-3 rounded-full ${vibeMode ? 'bg-pink-500' : 'bg-gray-600'}`} />
          </div>
        </div>
        {/* Record player between speakers */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-2">
          <div className="w-12 h-10 bg-amber-900 border-2 border-amber-800 flex items-center justify-center">
            <div className={`w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center ${vibeMode ? 'animate-spin' : ''}`} style={{ animationDuration: '2s' }}>
              <div className="w-2 h-2 bg-gray-600 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Rug in center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-16 bg-red-800 rounded-full opacity-80"
        style={{
          background: `
            radial-gradient(ellipse at center, 
              #8b4513 0%, 
              #a0522d 30%, 
              #8b4513 60%,
              #6b3510 100%
            )
          `,
          border: '4px solid #5a2d0a',
        }}
      />

      {/* Wall decorations */}
      {/* Poster */}
      <div className="absolute top-12 right-12 w-12 h-16 bg-gray-200 border-2 border-amber-900">
        <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-xs font-bold">🎮</span>
        </div>
      </div>

      {/* Clock */}
      <div className="absolute top-12 left-12 w-10 h-10 bg-amber-100 rounded-full border-2 border-amber-900 flex items-center justify-center">
        <div className="w-1 h-3 bg-gray-800 absolute origin-bottom" style={{ transform: 'rotate(0deg)' }} />
        <div className="w-0.5 h-4 bg-gray-600 absolute origin-bottom" style={{ transform: 'rotate(90deg)' }} />
      </div>

      {/* Vibe mode disco lights */}
      {vibeMode && (
        <>
          <div className="absolute top-0 left-1/4 w-4 h-full bg-gradient-to-b from-purple-500/20 to-transparent animate-pulse" />
          <div className="absolute top-0 right-1/4 w-4 h-full bg-gradient-to-b from-pink-500/20 to-transparent animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-0 left-1/2 w-4 h-full bg-gradient-to-b from-blue-500/20 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
        </>
      )}
    </div>
  );
}
