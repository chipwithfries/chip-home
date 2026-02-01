// In-memory state for MVP
// In production, replace with Vercel KV or similar

export interface ChipState {
  activity: 'working' | 'music' | 'thinking' | 'idle' | 'excited' | 'learning';
  detail?: string;
  lastUpdated: string;
  vibeMode: boolean;
}

export interface Interaction {
  action: string;
  timestamp: string;
  ip?: string;
}

// Default state
let state: ChipState = {
  activity: 'idle',
  detail: undefined,
  lastUpdated: new Date().toISOString(),
  vibeMode: false,
};

// Recent interactions (last 100)
let interactions: Interaction[] = [];

export function getState(): ChipState {
  return { ...state };
}

export function setState(newState: Partial<ChipState>): ChipState {
  state = {
    ...state,
    ...newState,
    lastUpdated: new Date().toISOString(),
  };
  return { ...state };
}

export function addInteraction(action: string, ip?: string): Interaction {
  const interaction: Interaction = {
    action,
    timestamp: new Date().toISOString(),
    ip,
  };
  
  interactions.unshift(interaction);
  
  // Keep only last 100
  if (interactions.length > 100) {
    interactions = interactions.slice(0, 100);
  }
  
  return interaction;
}

export function getInteractions(limit = 10): Interaction[] {
  return interactions.slice(0, limit);
}
