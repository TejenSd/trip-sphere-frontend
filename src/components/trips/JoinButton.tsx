import React from 'react';
import { Button } from '@/components/common/Button';
import { UserPlus, Loader2, Users } from 'lucide-react';
import { useJoinTrip } from '@/hooks/useTrips';
import { toast } from 'react-hot-toast';

interface JoinButtonProps {
  tripId: string;
  availableSeats: number;
  status: string;
  className?: string;
}

export const JoinButton: React.FC<JoinButtonProps> = ({ tripId, availableSeats, status, className }) => {
  const { mutate: joinTrip, isPending } = useJoinTrip();

  const handleJoin = () => {
    if (availableSeats <= 0) {
      toast.error('This trip is full');
      return;
    }
    joinTrip(tripId, {
      onSuccess: () => toast.success('Join request sent!'),
      onError: () => toast.error('Failed to send join request'),
    });
  };

  if (status === 'FULL' || availableSeats <= 0) {
    return (
      <Button variant="outline" disabled className={className}>
        <Users className="h-4 w-4 mr-2" />
        Trip Full
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      onClick={handleJoin}
      isLoading={isPending}
      className={className}
    >
      {isPending ? <Loader2 className="h-4 w-4 mr-2" /> : <UserPlus className="h-4 w-4 mr-2" />}
      Join Trip
    </Button>
  );
};