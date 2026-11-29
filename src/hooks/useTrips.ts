import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Trip, TripListItem, TripFilters, TripSort, CreateTripData, PaginatedResponse } from '@/types/trip';

export const useTrips = (filters: TripFilters, sort: TripSort, page: number = 1, pageSize: number = 12) => {
  return useQuery({
    queryKey: ['trips', filters, sort, page, pageSize],
    queryFn: async () => {
      // Mock data - replace with real API call
      await new Promise((resolve) => setTimeout(resolve, 600));

      const mockTrips: TripListItem[] = [
        {
          id: 'trip_001',
          title: 'Himalayan Trek Adventure',
          slug: 'himalayan-trek-adventure',
          destination: { id: 1, city: 'Pokhara', country: 'Nepal', region: 'Gandaki', isPopular: true },
          category: { id: 1, name: 'Trekking', slug: 'trekking', iconUrl: null, isActive: true },
          coverImageUrl: 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=800&h=600&fit=crop',
          departureDate: new Date(Date.now() + 86400000 * 30).toISOString(),
          returnDate: new Date(Date.now() + 86400000 * 45).toISOString(),
          budgetPerPerson: 1200,
          maxParticipants: 12,
          availableSeats: 4,
          status: 'PUBLISHED',
          travelStyle: 'MID_RANGE',
          organizer: {
            id: 'org_001',
            displayName: 'Sarah Chen',
            profilePhotoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
          },
          likeCount: 142,
          savedCount: 89,
          participantCount: 8,
          averageRating: 4.8,
        },
        {
          id: 'trip_002',
          title: 'Santorini Sunset Getaway',
          slug: 'santorini-sunset-getaway',
          destination: { id: 2, city: 'Fira', country: 'Greece', region: 'South Aegean', isPopular: true },
          category: { id: 2, name: 'Beaches', slug: 'beaches', iconUrl: null, isActive: true },
          coverImageUrl: 'https://images.unsplash.com/photo-1570077188671-e3ca6bb2f152?w=800&h=600&fit=crop',
          departureDate: new Date(Date.now() + 86400000 * 15).toISOString(),
          returnDate: new Date(Date.now() + 86400000 * 22).toISOString(),
          budgetPerPerson: 2500,
          maxParticipants: 8,
          availableSeats: 2,
          status: 'PUBLISHED',
          travelStyle: 'LUXURY',
          organizer: {
            id: 'org_002',
            displayName: 'Marcus Villa',
            profilePhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
          },
          likeCount: 234,
          savedCount: 156,
          participantCount: 6,
          averageRating: 4.9,
        },
        {
          id: 'trip_003',
          title: 'Pacific Coast Highway Road Trip',
          slug: 'pacific-coast-highway-road-trip',
          destination: { id: 3, city: 'San Francisco', country: 'USA', region: 'California', isPopular: true },
          category: { id: 3, name: 'Road Trips', slug: 'road-trips', iconUrl: null, isActive: true },
          coverImageUrl: 'https://images.unsplash.com/photo-1469854821672-60e47be7473a?w=800&h=600&fit=crop',
          departureDate: new Date(Date.now() + 86400000 * 60).toISOString(),
          returnDate: new Date(Date.now() + 86400000 * 75).toISOString(),
          budgetPerPerson: 900,
          maxParticipants: 6,
          availableSeats: 6,
          status: 'PUBLISHED',
          travelStyle: 'BUDGET',
          organizer: {
            id: 'org_003',
            displayName: 'Jordan Lee',
            profilePhotoUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&h=200&fit=crop',
          },
          likeCount: 187,
          savedCount: 112,
          participantCount: 0,
          averageRating: 4.6,
        },
        {
          id: 'trip_004',
          title: 'Bali Backpacking Explorer',
          slug: 'bali-backpacking-explorer',
          destination: { id: 4, city: 'Ubud', country: 'Indonesia', region: 'Bali', isPopular: true },
          category: { id: 4, name: 'Backpacking', slug: 'backpacking', iconUrl: null, isActive: true },
          coverImageUrl: 'https://images.unsplash.com/photo-1537906514271-f9131a9869dc?w=800&h=600&fit=crop',
          departureDate: new Date(Date.now() + 86400000 * 90).toISOString(),
          returnDate: new Date(Date.now() + 86400000 * 110).toISOString(),
          budgetPerPerson: 650,
          maxParticipants: 15,
          availableSeats: 12,
          status: 'PUBLISHED',
          travelStyle: 'BACKPACKER',
          organizer: {
            id: 'org_004',
            displayName: 'Maya Singh',
            profilePhotoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
          },
          likeCount: 312,
          savedCount: 201,
          participantCount: 3,
          averageRating: 4.7,
        },
        {
          id: 'trip_005',
          title: 'Swiss Alps Weekend Escape',
          slug: 'swiss-alps-weekend-escape',
          destination: { id: 5, city: 'Interlaken', country: 'Switzerland', region: 'Bernese Oberland', isPopular: false },
          category: { id: 5, name: 'Weekend Getaways', slug: 'weekend-getaways', iconUrl: null, isActive: true },
          coverImageUrl: 'https://images.unsplash.com/photo-1506938260620-ce922265d40e?w=800&h=600&fit=crop',
          departureDate: new Date(Date.now() + 86400000 * 10).toISOString(),
          returnDate: new Date(Date.now() + 86400000 * 13).toISOString(),
          budgetPerPerson: 800,
          maxParticipants: 10,
          availableSeats: 8,
          status: 'PUBLISHED',
          travelStyle: 'MID_RANGE',
          organizer: {
            id: 'org_005',
            displayName: 'Lukas Weber',
            profilePhotoUrl: 'https://images.unsplash.com/photo-1544005313-94ddfba28697?w=200&h=200&fit=crop',
          },
          likeCount: 98,
          savedCount: 67,
          participantCount: 2,
          averageRating: 4.5,
        },
        {
          id: 'trip_006',
          title: 'Kyoto Cherry Blossom Journey',
          slug: 'kyoto-cherry-blossom-journey',
          destination: { id: 6, city: 'Kyoto', country: 'Japan', region: 'Kansai', isPopular: true },
          category: { id: 1, name: 'Adventure', slug: 'adventure', iconUrl: null, isActive: true },
          coverImageUrl: 'https://images.unsplash.com/photo-1493976040374-85c877970a82?w=800&h=600&fit=crop',
          departureDate: new Date(Date.now() + 86400000 * 120).toISOString(),
          returnDate: new Date(Date.now() + 86400000 * 135).toISOString(),
          budgetPerPerson: 1800,
          maxParticipants: 10,
          availableSeats: 5,
          status: 'PUBLISHED',
          travelStyle: 'MID_RANGE',
          organizer: {
            id: 'org_001',
            displayName: 'Sarah Chen',
            profilePhotoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
          },
          likeCount: 276,
          savedCount: 189,
          participantCount: 5,
          averageRating: 4.9,
        },
      ];

      return {
        data: mockTrips,
        page,
        pageSize,
        totalCount: mockTrips.length,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      } as PaginatedResponse<TripListItem>;
    },
  });
};

export const useTrip = (id: string | undefined) => {
  return useQuery({
    queryKey: ['trip', id],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const mockTrip: Trip = {
        id: 'trip_001',
        organizerId: 'org_001',
        organizer: {
          id: 'org_001',
          email: 'sarah@example.com',
          firstName: 'Sarah',
          lastName: 'Chen',
          displayName: 'Sarah Chen',
          role: 'ORGANIZER',
          profilePhotoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
          isEmailVerified: true,
          createdAt: '2024-01-15T08:30:00Z',
        },
        categoryId: 1,
        category: { id: 1, name: 'Trekking', slug: 'trekking', description: 'Mountain trekking expeditions', iconUrl: null, isActive: true },
        destinationId: 1,
        destination: { id: 1, city: 'Pokhara', country: 'Nepal', region: 'Gandaki', latitude: 28.2096, longitude: 83.9856, isPopular: true },
        title: 'Himalayan Trek Adventure',
        slug: 'himalayan-trek-adventure',
        description: 'Embark on a breathtaking 15-day trek through the Annapurna region. Experience stunning mountain vistas, traditional Nepalese villages, and the warm hospitality of local teahouses. Perfect for adventure seekers looking to challenge themselves while immersing in Himalayan culture.',
        startingLocation: 'Kathmandu, Nepal',
        departureDate: new Date(Date.now() + 86400000 * 30).toISOString(),
        returnDate: new Date(Date.now() + 86400000 * 45).toISOString(),
        budgetPerPerson: 1200,
        maxParticipants: 12,
        availableSeats: 4,
        status: 'PUBLISHED',
        travelStyle: 'MID_RANGE',
        coverImageUrl: 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=1200&h=800&fit=crop',
        images: [
          { id: 'img_1', tripId: 'trip_001', imageUrl: 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=800&h=600&fit=crop', thumbnailUrl: null, caption: 'Annapurna Base Camp', isCover: true, displayOrder: 1, createdAt: '2024-01-20T10:00:00Z' },
          { id: 'img_2', tripId: 'trip_001', imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop', thumbnailUrl: null, caption: 'Mountain sunrise', isCover: false, displayOrder: 2, createdAt: '2024-01-20T10:05:00Z' },
          { id: 'img_3', tripId: 'trip_001', imageUrl: 'https://images.unsplash.com/photo-1469473471069-a900572491cb?w=800&h=600&fit=crop', thumbnailUrl: null, caption: 'Local teahouse', isCover: false, displayOrder: 3, createdAt: '2024-01-20T10:10:00Z' },
        ],
        itinerary: [
          { id: 'it_1', tripId: 'trip_001', dayNumber: 1, title: 'Arrival in Kathmandu', description: 'Arrive at Tribhuvan International Airport and transfer to your hotel in Thamel.', activities: ['Airport pickup', 'Hotel check-in', 'Briefing session'], accommodation: 'Hotel Holy Himalaya', transportation: 'Private transfer', estimatedCost: 50, createdAt: '2024-01-20T10:00:00Z' },
          { id: 'it_2', tripId: 'trip_001', dayNumber: 2, title: 'Drive to Pokhara', description: 'Scenic 7-hour drive through Trishuli River valley to the lakeside city of Pokhara.', activities: ['Scenic drive', 'Lakeside walk', 'Dinner by the lake'], accommodation: 'Lake View Resort', transportation: 'Tourist bus', estimatedCost: 80, createdAt: '2024-01-20T10:00:00Z' },
          { id: 'it_3', tripId: 'trip_001', dayNumber: 3, title: 'Trek to Tikhedhunga', description: 'Begin your trek from Nayapul, hiking through rhododendron forests to Tikhedhunga village.', activities: ['Trekking', 'Village visit', 'Sunset views'], accommodation: 'Local teahouse', transportation: 'Jeep to trailhead', estimatedCost: 30, createdAt: '2024-01-20T10:00:00Z' },
        ],
        participants: [],
        savedCount: 89,
        likeCount: 142,
        commentCount: 24,
        averageRating: 4.8,
        reviewCount: 18,
        createdAt: '2024-01-20T10:00:00Z',
        updatedAt: '2024-01-20T10:00:00Z',
        publishedAt: '2024-01-21T09:00:00Z',
      };

      return mockTrip;
    },
    enabled: !!id,
  });
};

export const useCreateTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateTripData) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { id: 'trip_new_' + Date.now(), ...data };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};

export const useUpdateTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<CreateTripData> }) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { id, ...data };
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      queryClient.invalidateQueries({ queryKey: ['trip', id] });
    },
  });
};

export const useJoinTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { tripId, status: 'PENDING' as const };
    },
    onSuccess: (_, tripId) => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
    },
  });
};

export const useSaveTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { tripId, saved: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};

export const useLikeTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return { tripId, liked: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};