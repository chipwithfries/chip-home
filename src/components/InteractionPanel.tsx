'use client';

import { useState } from 'react';

interface InteractionPanelProps {
  onInteract: (action: string) => void;
  disabled?: boolean;
}

const interactions = [
  { action: 'wave', emoji: '👋', label: 'Wave' },
  { action: 'feed', emoji: '🍟', label: 'Feed' },
  { action: 'pat', emoji: '✋', label: 'Pat' },
  { action: 'ping', emoji: '💬', label: 'Ping' },
  { action: 'music', emoji: '🎵', label: 'Music' },
];

export default function InteractionPanel({ onInteract, disabled }: InteractionPanelProps) {
  const [cooldown, setCooldown] = useState<string | null>(null);

  const handleClick = async (action: string) => {
    if (cooldown) return;
    
    setCooldown(action);
    onInteract(action);
    
    // 2 second cooldown per action
    setTimeout(() => setCooldown(null), 2000);
  };

  return (
    <div className="flex flex-wrap gap-2 justify-center p-4 bg-black/40 rounded-lg backdrop-blur-sm border-2 border-purple-900/50">
      <div className="w-full text-center mb-2">
        <span className="text-purple-300 text-sm font-mono">~ Interact with Chip ~</span>
      </div>
      {interactions.map(({ action, emoji, label }) => (
        <button
          key={action}
          onClick={() => handleClick(action)}
          disabled={disabled || cooldown === action}
          className={`
            pixel-btn flex items-center gap-2 
            ${cooldown === action ? 'opacity-50 cursor-not-allowed' : ''}
            ${action === 'music' ? 'bg-purple-600 hover:bg-purple-500' : ''}
          `}
        >
          <span className="text-lg">{emoji}</span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
