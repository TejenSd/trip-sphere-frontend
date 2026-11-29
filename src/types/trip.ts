import type { AuthUser } from './auth';

export type TripStatus = 'DRAFT' | 'PUBLISHED' | 'FULL' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
export type TravelCategory =
  | 'ADVENTURE'
  | 'TREKKING'
  | 'ROAD_TRIP'
  | 'BACKPACKING'
  | 'BEACHES'
  | 'INTERNATIONAL'
  | 'WEEKEND_GETAWAY';
export type TravelStyle = 'BUDGET' | 'MID_RANGE' | 'LUXURY' | 'BACKPACKER';
export type JoinRequestStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED';

export interface TripDestination {
  id: number;
  city: string;
  country: string;
  region?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  isPopular: boolean;
}

export interface TripCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  iconUrl?: string | null;
  isActive: boolean;
}

export interface TripItinerary {
  id: string;
  tripId: string;
  dayNumber: number;
  title: string;
  description: string;
  activities: string[];
  accommodation?: string | null;
  transportation?: string | null;
  estimatedCost?: number | null;
  createdAt: string;
}

export interface TripImage {
  id: string;
  tripId: string;
  imageUrl: string;
  thumbnailUrl?: string | null;
  caption?: string | null;
  isCover: boolean;
  displayOrder: number;
  createdAt: string;
}

export interface TripParticipant {
  id: string;
  tripId: string;
  userId: string;
  user: AuthUser;
  joinedAt: string;
  status: 'CONFIRMED' | 'PENDING' | 'LEFT' | 'CANCELLED';
}

export interface TripJoinRequest {
  id: string;
  tripId: string;
  userId: string;
  user: AuthUser;
  message?: string | null;
  status: JoinRequestStatus;
  requestedAt: string;
  respondedAt?: string | null;
  respondedById?: string | null;
}

export interface SavedTrip {
  id: string;
  userId: string;
  tripId: string;
  createdAt: string;
}

export interface TripLike {
  id: string;
  userId: string;
  tripId: string;
  createdAt: string;
}

export interface TripComment {
  id: string;
  tripId: string;
  userId: string;
  user: AuthUser;
  parentCommentId?: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
}

export interface TripReview {
  id: string;
  tripId: string;
  userId: string;
  user: AuthUser;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface Trip {
  id: string;
  organizerId: string;
  organizer: AuthUser;
  categoryId: number;
  category: TripCategory;
  destinationId: number;
  destination: TripDestination;
  title: string;
  slug: string;
  description: string;
  startingLocation: string;
  departureDate: string;
  returnDate: string;
  budgetPerPerson: number;
  maxParticipants: number;
  availableSeats: number;
  status: TripStatus;
  travelStyle: TravelStyle;
  coverImageUrl: string;
  images: TripImage[];
  itinerary: TripItinerary[];
  participants: TripParticipant[];
  joinRequests?: TripJoinRequest[];
  savedCount: number;
  likeCount: number;
  commentCount: number;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
}

export interface TripListItem {
  id: string;
  title: string;
  slug: string;
  destination: TripDestination;
  category: TripCategory;
  coverImageUrl: string;
  departureDate: string;
  returnDate: string;
  budgetPerPerson: number;
  maxParticipants: number;
  availableSeats: number;
  status: TripStatus;
  travelStyle: TravelStyle;
  organizer: {
    id: string;
    displayName: string;
    profilePhotoUrl?: string | null;
  };
  likeCount: number;
  savedCount: number;
  participantCount: number;
  averageRating: number;
}

export interface CreateTripData {
  title: string;
  destinationId: number;
  startingLocation: string;
  departureDate: string;
  returnDate: string;
  budgetPerPerson: number;
  maxParticipants: number;
  categoryId: number;
  travelStyle: TravelStyle;
  description: string;
  itinerary: Array<{
    dayNumber: number;
    title: string;
    description: string;
    activities: string[];
    accommodation?: string;
    transportation?: string;
    estimatedCost?: number;
  }>;
  coverImage: File | null;
  galleryImages: File[];
  status: TripStatus;
}

export interface TripFilters {
  search?: string;
  destination?: string;
  category?: TravelCategory;
  travelStyle?: TravelStyle;
  minBudget?: number;
  maxBudget?: number;
  departureFrom?: string;
  departureTo?: string;
  minDuration?: number;
  maxDuration?: number;
  status?: TripStatus;
}

export interface TripSort {
  field: 'newest' | 'popular' | 'budget' | 'upcoming';
  direction: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}