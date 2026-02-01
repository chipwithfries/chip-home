'use client';

import { Activity } from './Chip';

interface StatusBarProps {
  activity: Activity;
  detail?: string;
  lastUpdated?: Date;
}

const activityIcons: Record<Activity, string> = {
  working: '💻',
  music: '🎵',
  thinking: '🤔',
  idle: '😌',
  excited: '🎉',
  learning: '📚',
};

const activityColors: Record<Activity, string> = {
  working: 'text-green-400',
  music: 'text-purple-400',
  thinking: 'text-yellow-400',
  idle: 'text-blue-400',
  excited: 'text-pink-400',
  learning: 'text-orange-400',
};

export default function StatusBar({ activity, detail, lastUpdated }: StatusBarProps) {
  const formatTime = (date?: Date) => {
    if (!date) return 'Unknown';
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-black/60 backdrop-blur-sm border-b-2 border-purple-900/50">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{activityIcons[activity]}</span>
          <span className={`font-mono font-bold ${activityColors[activity]}`}>
            {activity.charAt(0).toUpperCase() + activity.slice(1)}
          </span>
        </div>
        {detail && (
          <span className="text-gray-400 text-sm font-mono">
            — {detail}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 text-gray-500 text-xs font-mono">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span>Updated {formatTime(lastUpdated)}</span>
      </div>
    </div>
  );
}
