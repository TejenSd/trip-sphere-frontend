import React from 'react';
import { Bookmark, Bookmark as BookmarkFill } from 'lucide-react';
import { useSaveTrip } from '@/hooks/useTrips';
import { toast } from 'react-hot-toast';
import { cn } from '@/utils/cn';

interface SaveButtonProps {
  tripId: string;
  isSaved: boolean;
  className?: string;
}

export const SaveButton: React.FC<SaveButtonProps> = ({ tripId, isSaved, className }) => {
  const { mutate: saveTrip } = useSaveTrip();

  const handleSave = () => {
    saveTrip(tripId, {
      onSuccess: () => toast.success(isSaved ? 'Removed from wishlist' : 'Saved to wishlist'),
    });
  };

  return (
    <button
      onClick={handleSave}
      className={cn(
        'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200',
        isSaved
          ? 'bg-amber-500 text-white shadow-md shadow-amber-200'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900',
        className
      )}
    >
      {isSaved ? <BookmarkFill className="h-4 w-4 fill-current" /> : <Bookmark className="h-4 w-4" />}
      <span>{isSaved ? 'Saved' : 'Save'}</span>
    </button>
  );
};