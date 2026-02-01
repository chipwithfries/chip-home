'use client';

import { useEffect, useState } from 'react';

export type Activity = 'working' | 'music' | 'thinking' | 'idle' | 'excited' | 'learning';
export type Reaction = 'wave' | 'feed' | 'pat' | 'ping' | null;

interface ChipProps {
  activity: Activity;
  reaction: Reaction;
  detail?: string;
}

// Position mapping for each activity
const positions: Record<Activity, { x: number; y: number }> = {
  working: { x: 65, y: 45 },   // At desk
  music: { x: 70, y: 75 },     // Near speakers
  thinking: { x: 45, y: 55 },  // Center, pacing
  idle: { x: 35, y: 70 },      // Near bed or wandering
  excited: { x: 50, y: 60 },   // Center
  learning: { x: 15, y: 55 },  // At bookshelf
};

export default function Chip({ activity, reaction, detail }: ChipProps) {
  const [pos, setPos] = useState(positions[activity]);
  const [showFries, setShowFries] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [musicNotes, setMusicNotes] = useState<number[]>([]);

  useEffect(() => {
    // Smooth transition to new position
    setPos(positions[activity]);
  }, [activity]);

  useEffect(() => {
    if (reaction === 'feed') {
      setShowFries(true);
      setTimeout(() => setShowFries(false), 3000);
    }
    if (reaction === 'ping') {
      setShowBubble(true);
      setTimeout(() => setShowBubble(false), 3000);
    }
  }, [reaction]);

  useEffect(() => {
    if (activity === 'music') {
      const interval = setInterval(() => {
        setMusicNotes(prev => [...prev, Date.now()]);
      }, 800);
      return () => clearInterval(interval);
    }
  }, [activity]);

  // Remove old music notes
  useEffect(() => {
    if (musicNotes.length > 0) {
      const timeout = setTimeout(() => {
        setMusicNotes(prev => prev.slice(1));
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [musicNotes]);

  // Animation class based on activity and reaction
  const getAnimationClass = () => {
    if (reaction === 'wave') return 'animate-wave';
    if (reaction === 'pat') return 'animate-wiggle';
    if (reaction === 'feed') return 'animate-eat';
    
    switch (activity) {
      case 'working': return 'animate-typing';
      case 'music': return 'animate-music';
      case 'thinking': return 'animate-think';
      case 'excited': return 'animate-bounce';
      case 'idle':
      case 'learning':
      default: return 'animate-idle';
    }
  };

  return (
    <div
      className="absolute transition-all duration-1000 ease-in-out"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* The Chip sprite */}
      <div className={`relative ${getAnimationClass()}`}>
        {/* Body - cute robot/fry mascot */}
        <div className="relative w-12 h-16">
          {/* Main body (fry carton shape) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-12 bg-red-500 rounded-t-lg"
            style={{
              clipPath: 'polygon(10% 100%, 0% 0%, 100% 0%, 90% 100%)',
            }}
          >
            {/* Yellow stripe */}
            <div className="absolute top-2 left-0 right-0 h-2 bg-yellow-400" />
          </div>

          {/* Face area */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-8">
            {/* Eyes */}
            <div className="absolute top-2 left-1 w-2 h-2 bg-white rounded-full">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-black rounded-full" />
            </div>
            <div className="absolute top-2 right-1 w-2 h-2 bg-white rounded-full">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-black rounded-full" />
            </div>
            
            {/* Mouth - changes based on reaction */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2">
              {reaction === 'feed' ? (
                <div className="w-3 h-2 bg-black rounded-full" /> // Open mouth
              ) : reaction === 'pat' || activity === 'excited' ? (
                <div className="w-4 h-2 border-b-2 border-black rounded-full" /> // Big smile
              ) : (
                <div className="w-2 h-1 border-b-2 border-black rounded-sm" /> // Normal smile
              )}
            </div>
          </div>

          {/* Fries sticking out the top */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-0.5">
            <div className="w-1.5 h-6 bg-yellow-300 rounded-t-sm" style={{ transform: 'rotate(-10deg)' }} />
            <div className="w-1.5 h-7 bg-yellow-400 rounded-t-sm" />
            <div className="w-1.5 h-5 bg-yellow-300 rounded-t-sm" style={{ transform: 'rotate(5deg)' }} />
            <div className="w-1.5 h-6 bg-yellow-400 rounded-t-sm" style={{ transform: 'rotate(10deg)' }} />
          </div>

          {/* Arms */}
          <div className="absolute top-6 -left-2 w-3 h-1.5 bg-red-600 rounded-full"
            style={{ transform: reaction === 'wave' ? 'rotate(-45deg)' : 'rotate(0deg)' }}
          />
          <div className="absolute top-6 -right-2 w-3 h-1.5 bg-red-600 rounded-full" />

          {/* Legs */}
          <div className="absolute -bottom-2 left-2 w-2 h-3 bg-red-600 rounded-b-sm" />
          <div className="absolute -bottom-2 right-2 w-2 h-3 bg-red-600 rounded-b-sm" />
        </div>

        {/* Reaction elements */}
        
        {/* Fries being eaten */}
        {showFries && (
          <div className="absolute -top-8 -right-4 animate-fries">
            <div className="text-2xl">🍟</div>
          </div>
        )}

        {/* Thought/ping bubble */}
        {(showBubble || activity === 'thinking') && (
          <div className="absolute -top-12 -right-2 animate-bubble">
            <div className="bg-white rounded-lg px-2 py-1 border-2 border-gray-400 relative">
              <span className="text-xs">{detail || (activity === 'thinking' ? '🤔' : '💭')}</span>
              {/* Bubble tail */}
              <div className="absolute -bottom-2 left-2 w-2 h-2 bg-white border-r-2 border-b-2 border-gray-400 transform rotate-45" />
            </div>
          </div>
        )}

        {/* Music notes floating */}
        {activity === 'music' && musicNotes.map((note, i) => (
          <div
            key={note}
            className="absolute -top-4 animate-note"
            style={{ left: `${(i % 2) * 20 - 10}px` }}
          >
            <span className="text-lg">🎵</span>
          </div>
        ))}

        {/* Working indicator */}
        {activity === 'working' && (
          <div className="absolute -top-6 left-1/2 -translate-x-1/2">
            <div className="bg-gray-800 rounded px-1 animate-pulse">
              <span className="text-green-400 text-xs font-mono">{'>'}_</span>
            </div>
          </div>
        )}

        {/* Learning indicator */}
        {activity === 'learning' && (
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 animate-float">
            <span className="text-lg">📚</span>
          </div>
        )}

        {/* Excited sparkles */}
        {activity === 'excited' && (
          <>
            <div className="absolute -top-2 -left-2 text-sm animate-pulse">✨</div>
            <div className="absolute -top-4 right-0 text-sm animate-pulse" style={{ animationDelay: '0.3s' }}>✨</div>
            <div className="absolute top-0 -right-3 text-sm animate-pulse" style={{ animationDelay: '0.6s' }}>✨</div>
          </>
        )}

        {/* Shadow */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/30 rounded-full" />
      </div>

      {/* Activity label */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="text-xs text-white/70 font-mono bg-black/50 px-1 rounded">
          {activity}
        </span>
      </div>
    </div>
  );
}
