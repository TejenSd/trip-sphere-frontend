export interface UserProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  profilePhotoUrl?: string | null;
  bio?: string | null;
  travelInterests: string[];
  preferredTravelStyle?: string | null;
  location?: string | null;
  website?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  createdTrips: number;
  joinedTrips: number;
  savedTrips: number;
  followersCount: number;
  followingCount: number;
  averageRating: number;
}

export interface UserFollow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
}

export interface NotificationType {
  type: 'JOIN_REQUEST' | 'JOIN_ACCEPTED' | 'JOIN_REJECTED' | 'TRIP_UPDATE' | 'FOLLOW' | 'COMMENT' | 'REVIEW';
}