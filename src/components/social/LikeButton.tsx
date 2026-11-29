import React from 'react';
import { Heart } from 'lucide-react';
import { useLikeTrip } from '@/hooks/useTrips';
import { toast } from 'react-hot-toast';
import { cn } from '@/utils/cn';

interface LikeButtonProps {
  tripId: string;
  isLiked: boolean;
  likeCount: number;
  className?: string;
}

export const LikeButton: React.FC<LikeButtonProps> = ({ tripId, isLiked, likeCount, className }) => {
  const { mutate: likeTrip } = useLikeTrip();

  const handleLike = () => {
    likeTrip(tripId, {
      onSuccess: () => toast.success(isLiked ? 'Removed from favorites' : 'Added to favorites'),
    });
  };

  return (
    <button
      onClick={handleLike}
      className={cn(
        'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200',
        isLiked
          ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900',
        className
      )}
    >
      <Heart className={cn('h-4 w-4', isLiked ? 'fill-current' : '')} />
      <span>{isLiked ? 'Liked' : 'Like'} <span className="font-bold ml-0.5">{likeCount}</span></span>
    </button>
  );
};