import React from 'react';
import { ChevronsUpDown } from 'lucide-react';
import { Select } from '@/components/common/Select';
import { SORT_OPTIONS } from '@/utils/constants';
import type { TripSort as TripSortType } from '@/types/trip';

interface TripSortProps {
  sort: TripSortType;
  onSortChange: (sort: TripSortType) => void;
}

export const TripSort: React.FC<TripSortProps> = ({ sort, onSortChange }: TripSortProps) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-500 font-medium">Sort by:</span>
      <Select
        options={SORT_OPTIONS.map((s) => ({ value: s.value, label: s.label }))}
        value={sort.field}
        onChange={(e) => onSortChange({ field: e.target.value as any, direction: sort.direction })}
        placeholder="Sort"
        className="w-40"
      />
    </div>
  );
};