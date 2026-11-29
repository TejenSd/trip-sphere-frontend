import { create } from 'zustand';
import type { TripFilters, TripSort, Trip } from '@/types/trip';

interface TripState {
  filters: TripFilters;
  sort: TripSort;
  selectedTrip: Trip | null;
  setFilters: (filters: Partial<TripFilters>) => void;
  setSort: (sort: TripSort) => void;
  resetFilters: () => void;
  setSelectedTrip: (trip: Trip | null) => void;
}

const defaultFilters: TripFilters = {};
const defaultSort: TripSort = { field: 'newest', direction: 'desc' };

export const useTripStore = create<TripState>((set) => ({
  filters: defaultFilters,
  sort: defaultSort,
  selectedTrip: null,

  setFilters: (partialFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...partialFilters },
    })),

  setSort: (sort) => set({ sort }),

  resetFilters: () => set({ filters: defaultFilters }),

  setSelectedTrip: (trip) => set({ selectedTrip: trip }),
}));