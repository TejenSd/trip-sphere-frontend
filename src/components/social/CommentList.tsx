import React from 'react';
import { Avatar } from '@/components/common/Avatar';
import { formatRelativeDate } from '@/utils/formatDate';
import type { TripComment } from '@/types/trip';

interface CommentListProps {
  comments: TripComment[];
}

export const CommentList: React.FC<CommentListProps> = ({ comments }) => {
  if (comments.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 text-sm">
        No comments yet. Be the first to share your thoughts!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-3">
          <Avatar src={comment.user.profilePhotoUrl} alt={comment.user.displayName} size="sm" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-slate-900">{comment.user.displayName}</span>
              <span className="text-xs text-slate-400">{formatRelativeDate(comment.createdAt)}</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
};