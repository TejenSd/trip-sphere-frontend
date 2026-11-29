import React, { useState } from 'react';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { useTripStore } from '@/store/useTripStore';
import type { TripFilters as TripFiltersType } from '@/types/trip';
import { cn } from '@/utils/cn';

interface TripFiltersProps {
  filters: TripFiltersType;
  onFiltersChange: (filters: TripFiltersType) => void;
}

export const TripFiltersComponent: React.FC<TripFiltersProps> = ({ filters, onFiltersChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { resetFilters } = useTripStore();

  const hasActiveFilters = Object.values(filters).some((v) => v !== undefined && v !== null && v !== '');

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <div className="flex-1 overflow-x-auto pb-2 no-scrollbar">
        <div className="inline-flex gap-2 px-2">
          {hasActiveFilters && Object.entries(filters).map(([key, value]) => {
            if (!value) return null;
            return (
              <span key={key} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-medium border border-primary-100">
                {key}
                <span className="text-primary-500">{value}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFiltersChange({ ...filters, [key]: undefined });
                  }}
                  className="ml-1 hover:text-primary-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}
          {hasActiveFilters && (
            <button
              onClick={() => {
                resetFilters();
                onFiltersChange({});
              }}
              className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium hover:bg-slate-200 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="flex items-end gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl border border-slate-200 bg-white text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          <SlidersHorizontal className={cn('h-4 w-4', isOpen ? 'text-primary-600' : 'text-slate-400')} />
          <span className="font-medium">Filters</span>
          {hasActiveFilters && (
            <Badge variant="danger" className="text-[10px] px-1.5 py-0.5">
              {Object.values(filters).filter(Boolean).length}
            </Badge>
          )}
          <ChevronDown className={cn('h-4 w-4 ml-1', isOpen ? 'rotate-180' : '')} />
        </button>

        <Button variant="primary" size="sm">
          Search
        </Button>
      </div>
    </div>
  );
};

export const TripFilters: React.FC<TripFiltersProps> = TripFiltersComponent as React.FC<TripFiltersProps>;