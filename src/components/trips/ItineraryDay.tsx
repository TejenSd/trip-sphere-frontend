import React from 'react';
import type { TripItinerary } from '@/types/trip';

interface ItineraryDayProps {
  day: TripItinerary;
}

export const ItineraryDay: React.FC<ItineraryDayProps> = ({ day }) => {
  return (
    <div className="border border-slate-100 rounded-2xl overflow-hidden transition-all hover:shadow-sm">
      <div className="flex items-center gap-4 p-4 bg-slate-50 border-b border-slate-100">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50 text-primary-600 font-bold text-lg">
          Day {day.dayNumber}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-slate-900">{day.title}</h4>
          <p className="text-sm text-slate-500 mt-1">{day.description}</p>
        </div>
      </div>
      <div className="p-4">
        {day.activities.length > 0 && (
          <div className="flex gap-2 mb-3">
            {day.activities.map((activity, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-white text-xs text-slate-600 border border-slate-200 shadow-sm">
                {activity}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between text-xs text-slate-500">
          {day.accommodation && (
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              <span>Stay: {day.accommodation}</span>
            </div>
          )}
          {day.transportation && (
            <span className="ml-4">
              ✈️ {day.transportation}
            </span>
          )}
          {day.estimatedCost && (
            <span>$${day.estimatedCost}</span>
          )}
        </div>
      </div>
    </div>
  );
};