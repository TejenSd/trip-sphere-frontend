import React from 'react';
import { UserPlus, UserCheck } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface FollowButtonProps {
  isFollowing: boolean;
  onToggle: () => void;
  className?: string;
}

export const FollowButton: React.FC<FollowButtonProps> = ({ isFollowing, onToggle, className }) => {
  return (
    <Button
      variant={isFollowing ? 'outline' : 'primary'}
      onClick={onToggle}
      size="sm"
      className={className}
    >
      {isFollowing ? (
        <>
          <UserCheck className="h-4 w-4 mr-2" />
          Following
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4 mr-2" />
          Follow
        </>
      )}
    </Button>
  );
};