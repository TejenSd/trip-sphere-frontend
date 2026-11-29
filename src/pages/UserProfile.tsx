import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardContent } from '@/components/common/Card';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Link } from 'react-router-dom';
import { Edit } from 'lucide-react';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { TripCard } from '@/components/trips/TripCard';
import type { UserProfile as UserProfileType, UserStats } from '@/types/user';

const mockProfile: UserProfileType = {
  id: 'usr_001',
  userId: 'usr_001',
  firstName: 'Alex',
  lastName: 'Rivera',
  displayName: 'Alex Rivera',
  profilePhotoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
  bio: 'Passionate traveler and outdoor enthusiast. I love trekking in the mountains, exploring hidden beaches, and meeting fellow adventurers along the way.',
  travelInterests: ['Trekking', 'Beaches', 'Photography', 'Culture'],
  preferredTravelStyle: 'Mid Range',
  location: 'Denver, Colorado, USA',
  website: 'https://alexrivera.travel',
  createdAt: '2023-06-15T00:00:00Z',
  updatedAt: '2024-01-20T00:00:00Z',
};

const mockStats: UserStats = {
  createdTrips: 5,
  joinedTrips: 12,
  savedTrips: 23,
  followersCount: 142,
  followingCount: 87,
  averageRating: 4.8,
};

export const UserProfile = () => {
  const { id } = useParams();
  const isOwnProfile = !id || id === 'me';

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <ProfileHeader
        profile={mockProfile}
        stats={mockStats}
        isOwnProfile={isOwnProfile}
        isFollowing={false}
        onFollowToggle={() => {}}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-1 border-b border-slate-200 mb-8">
          <Button
            variant="outline"
            size="sm"
            className="border-primary-600 text-primary-600 bg-primary-50 rounded-none rounded-t-xl rounded-b-none"
          >
            Created Trips ({mockStats.createdTrips})
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-transparent text-slate-500 hover:border-slate-300 hover:bg-slate-50 rounded-none rounded-t-xl rounded-b-none"
          >
            Joined Trips ({mockStats.joinedTrips})
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-transparent text-slate-500 hover:border-slate-300 hover:bg-slate-50 rounded-none rounded-t-xl rounded-b-none"
          >
            Saved Trips ({mockStats.savedTrips})
          </Button>
          {isOwnProfile && (
            <Button
              variant="outline"
              size="sm"
              asChild
              className="border-transparent text-slate-500 hover:border-slate-300 hover:bg-slate-50 rounded-none rounded-t-xl rounded-b-none"
            >
              <Link to="/profile/edit">
                <Edit className="h-4 w-4 mr-1" /> Edit Profile
              </Link>
            </Button>
          )}
        </div>

        <Card className="mb-8">
          <CardHeader>
            <h3 className="font-bold text-slate-900">Travel Interests</h3>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-3">
              {mockProfile.travelInterests.map((interest) => (
                <Badge key={interest} variant="outline" className="text-sm">
                  {interest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <h3 className="text-xl font-bold text-slate-900 mb-6">Created Trips</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <TripCard
              key={i}
              trip={{
                id: `trip_${i}`,
                title: i === 1 ? 'Himalayan Trek Adventure' : i === 2 ? 'Santorini Getaway' : 'Pacific Coast Road Trip',
                slug: `trip-${i}`,
                destination: { id: i, city: 'Pokhara', country: 'Nepal', region: 'Gandaki', isPopular: true },
                category: { id: 1, name: 'Trekking', slug: 'trekking', iconUrl: null, isActive: true },
                coverImageUrl: i === 1 ? 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=800&h=600&fit=crop' : i === 2 ? 'https://images.unsplash.com/photo-1570077188671-e3ca6bb2f152?w=800&h=600&fit=crop' : 'https://images.unsplash.com/photo-1469854821672-60e47be7473a?w=800&h=600&fit=crop',
                departureDate: new Date(Date.now() + 86400000 * 30).toISOString(),
                returnDate: new Date(Date.now() + 86400000 * 45).toISOString(),
                budgetPerPerson: 1200,
                maxParticipants: 12,
                availableSeats: i === 3 ? 6 : 4,
                status: 'PUBLISHED',
                travelStyle: 'MID_RANGE',
                organizer: {
                  id: mockProfile.id,
                  displayName: mockProfile.displayName,
                  profilePhotoUrl: mockProfile.profilePhotoUrl,
                },
                likeCount: 142,
                savedCount: 89,
                participantCount: i === 3 ? 0 : 8,
                averageRating: 4.8,
              }}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};