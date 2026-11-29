import React from 'react';
import { Avatar } from '@/components/common/Avatar';
import type { TripParticipant } from '@/types/trip';
import { cn } from '@/utils/cn';

interface ParticipantListProps {
  participants: TripParticipant[];
  className?: string;
}

export const ParticipantList: React.FC<ParticipantListProps> = ({ participants, className }) => {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {participants.map((p) => (
        <div key={p.id} className="relative">
          <Avatar src={p.user.profilePhotoUrl} alt={p.user.displayName} size="sm" className="border-2 border-white" />
          <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full bg-emerald-500 border-2 border-white"></span>
        </div>
      ))}
      {participants.length > 8 && (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-500 text-xs font-medium border border-slate-200">
          +{participants.length - 8}
        </div>
      )}
    </div>
  );
};