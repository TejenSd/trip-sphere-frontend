import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { FollowButton } from '@/components/social/FollowButton';
import type { UserProfile, UserStats } from '@/types/user';

interface ProfileHeaderProps {
  profile: UserProfile;
  stats: UserStats;
  isOwnProfile: boolean;
  isFollowing: boolean;
  onFollowToggle: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, stats, isOwnProfile, isFollowing, onFollowToggle }: ProfileHeaderProps) => {
  return (
    <div className="relative">
      <div className="h-64 bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0 bg-slate-900/30" />
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469474948122-42f987856421?w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      </div>

      <div className="-mt-12 flex flex-col md:flex-row items-start gap-6 px-6">
        <div className="relative">
          <Avatar src={profile.profilePhotoUrl} alt={profile.displayName} size="xl" className="ring-4 ring-white ring-offset-2 ring-offset-slate-50 shadow-xl" />
          {!isOwnProfile && (
            <FollowButton
              isFollowing={isFollowing}
              onToggle={onFollowToggle}
              className="absolute bottom-0 right-0"
            />
          )}
        </div>

        <div className="flex-1 mt-4 md:mt-0">
          <div className="flex items-baseline gap-3 mb-2">
            <h1 className="text-3xl font-bold text-slate-900">{profile.displayName}</h1>
            <Badge variant="info" className="text-xs">{profile.preferredTravelStyle || 'Traveler'}</Badge>
          </div>
          <p className="text-slate-600 mt-2 leading-relaxed">{profile.bio || 'No bio yet. Share your travel story!'}</p>

          <div className="flex items-center gap-4 text-sm text-slate-500 mt-4">
            {profile.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span>{profile.location}</span>
              </div>
            )}
            <div className="w-px h-4 bg-slate-300 mx-1" />
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>Member since {new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
            </span>
          </div>
        </div>

        {!isOwnProfile && (
          <div className="mt-4 md:mt-0 flex flex-col gap-2">
            <button className="w-full py-2 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
              Message
            </button>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 bg-white/50 backdrop-blur">
        <div className="px-6 py-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-slate-900">{stats.createdTrips}</div>
              <div className="text-xs text-slate-500 uppercase">Trips Created</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900">{stats.joinedTrips}</div>
              <div className="text-xs text-slate-500 uppercase">Trips Joined</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900">{stats.savedTrips}</div>
              <div className="text-xs text-slate-500 uppercase">Saved Trips</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900">{stats.followersCount}</div>
              <div className="text-xs text-slate-500 uppercase">Followers</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900">{stats.followingCount}</div>
              <div className="text-xs text-slate-500 uppercase">Following</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};