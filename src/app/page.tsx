'use client';

import { useEffect, useState, useCallback } from 'react';
import Room from '@/components/Room';
import Chip, { Activity, Reaction } from '@/components/Chip';
import InteractionPanel from '@/components/InteractionPanel';
import StatusBar from '@/components/StatusBar';

interface ChipState {
  activity: Activity;
  detail?: string;
  lastUpdated: string;
  vibeMode: boolean;
}

function getTimeOfDay(): 'morning' | 'day' | 'evening' | 'night' {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'day';
  if (hour >= 18 && hour < 21) return 'evening';
  return 'night';
}

export default function Home() {
  const [state, setState] = useState<ChipState>({
    activity: 'idle',
    detail: undefined,
    lastUpdated: new Date().toISOString(),
    vibeMode: false,
  });
  const [reaction, setReaction] = useState<Reaction>(null);
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'day' | 'evening' | 'night'>('day');
  const [loading, setLoading] = useState(false);

  // Fetch current state
  const fetchState = useCallback(async () => {
    try {
      const res = await fetch('/api/status');
      const data = await res.json();
      if (data.success) {
        setState(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch state:', error);
    }
  }, []);

  // Initial fetch and polling
  useEffect(() => {
    fetchState();
    setTimeOfDay(getTimeOfDay());

    // Poll for updates every 10 seconds
    const pollInterval = setInterval(fetchState, 10000);

    // Update time of day every minute
    const timeInterval = setInterval(() => {
      setTimeOfDay(getTimeOfDay());
    }, 60000);

    return () => {
      clearInterval(pollInterval);
      clearInterval(timeInterval);
    };
  }, [fetchState]);

  // Handle interactions
  const handleInteract = async (action: string) => {
    setLoading(true);
    
    // Set immediate visual reaction
    setReaction(action as Reaction);
    
    try {
      const res = await fetch('/api/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      
      const data = await res.json();
      
      if (data.success) {
        // Refresh state after interaction
        await fetchState();
      }
    } catch (error) {
      console.error('Interaction failed:', error);
    } finally {
      setLoading(false);
      
      // Clear reaction after 2 seconds
      setTimeout(() => setReaction(null), 2000);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Status Bar */}
      <StatusBar 
        activity={state.activity} 
        detail={state.detail}
        lastUpdated={new Date(state.lastUpdated)}
      />

      {/* Main Room */}
      <div className="flex-1 relative overflow-hidden scanlines">
        {/* Room background */}
        <Room timeOfDay={timeOfDay} vibeMode={state.vibeMode} />
        
        {/* Chip sprite */}
        <Chip 
          activity={state.activity} 
          reaction={reaction}
          detail={state.detail}
        />

        {/* Title */}
        <div className="absolute top-4 left-4">
          <h1 className="text-2xl font-bold text-white/90 font-mono drop-shadow-lg">
            🍟 Chip&apos;s Home
          </h1>
          <p className="text-sm text-white/60 font-mono">
            A cozy pixel retreat
          </p>
        </div>

        {/* Time indicator */}
        <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded-lg">
          <span className="text-white/80 text-sm font-mono">
            {timeOfDay === 'morning' && '🌅 Morning'}
            {timeOfDay === 'day' && '☀️ Day'}
            {timeOfDay === 'evening' && '🌆 Evening'}
            {timeOfDay === 'night' && '🌙 Night'}
          </span>
        </div>
      </div>

      {/* Interaction Panel */}
      <div className="p-4 bg-gradient-to-t from-black/80 to-transparent">
        <InteractionPanel 
          onInteract={handleInteract}
          disabled={loading}
        />
      </div>

      {/* Footer */}
      <footer className="text-center py-2 bg-black/60 text-gray-500 text-xs font-mono">
        Made with 💜 for Chip • {new Date().getFullYear()}
      </footer>
    </main>
  );
}
