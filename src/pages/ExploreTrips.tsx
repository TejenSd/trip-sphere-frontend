import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { TripList } from '@/components/trips/TripList';
import { TripFilters } from '@/components/trips/TripFilters';
import { TripSort } from '@/components/trips/TripSort';
import { Button } from '@/components/common/Button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import type { TripFilters as TripFiltersType, TripSort as TripSortType } from '@/types/trip';
import { useTripStore } from '@/store/useTripStore';

export const ExploreTrips = () => {
  const [page, setPage] = useState(1);
  const { filters, sort, setFilters, setSort } = useTripStore();

  const { data } = useQuery({
    queryKey: ['trips', filters, sort, page],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return {
        data: [],
        page,
        pageSize: 12,
        totalCount: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    },
  });

  const handleFiltersChange = (newFilters: TripFiltersType) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSortChange = (newSort: TripSortType) => {
    setSort(newSort);
  };

  return (
    <div className="min-h-screen pt-16 pb-12">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 mb-10">
          <div className="flex-1 min-w-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search destinations, activities, trips..."
                className="w-full px-4 py-3 rounded-2xl pl-10 border border-slate-200 text-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
              />
            </div>
          </div>
          <div className="hidden lg:flex items-end gap-4">
            <TripSort sort={sort} onSortChange={handleSortChange} />
            <Button variant="outline" size="sm" onClick={() => {}}>
              <span className="mr-2">⚙</span> Filters
            </Button>
          </div>
        </div>

        <TripFilters filters={filters} onFiltersChange={handleFiltersChange} />

        <div className="mt-8">
          <TripList trips={data?.data || []} />
        </div>

        {data && (
          <div className="mt-12">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500">
                Showing {data.data.length} of {data.totalCount} trips
              </p>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};