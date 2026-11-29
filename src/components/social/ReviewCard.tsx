import React from 'react';
import { Star } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { formatRelativeDate } from '@/utils/formatDate';
import type { TripReview } from '@/types/trip';

interface ReviewCardProps {
  review: TripReview;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < review.rating);

  return (
    <div className="flex gap-3">
      <Avatar src={review.user.profilePhotoUrl} alt={review.user.displayName} size="sm" />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-slate-900">{review.user.displayName}</span>
          <div className="flex gap-0.5 text-amber-500 text-xs">
            {stars.map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-current" />
            ))}
          </div>
          <span className="text-xs text-slate-400 ml-2">{formatRelativeDate(review.createdAt)}</span>
        </div>
        <h4 className="text-sm font-medium text-slate-900 mb-1">{review.title}</h4>
        <p className="text-sm text-slate-600 leading-relaxed">{review.content}</p>
      </div>
    </div>
  );
};