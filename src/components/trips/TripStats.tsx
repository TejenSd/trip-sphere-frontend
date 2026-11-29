import React from 'react';

interface TripStat {
  icon: React.ElementType;
  label: string;
  value: number | string;
}

interface TripStatsProps {
  stats: TripStat[];
}

export const TripStats: React.FC<TripStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 mb-1">
            <stat.icon className="h-4 w-4" />
          </div>
          <div className="text-lg font-bold text-slate-900">{stat.value}</div>
          <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};