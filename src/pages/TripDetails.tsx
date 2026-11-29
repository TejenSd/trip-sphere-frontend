import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {
  Share2, MapPin, Calendar, Users, Star, MessageCircle, Heart, Bookmark, ChevronRight
} from 'lucide-react';
import { useTrip } from '@/hooks/useTrips';
import { LikeButton } from '@/components/social/LikeButton';
import { SaveButton } from '@/components/social/SaveButton';
import { JoinButton } from '@/components/trips/JoinButton';
import { ParticipantList } from '@/components/trips/ParticipantList';
import { ItineraryDay } from '@/components/trips/ItineraryDay';
import { TripStats } from '@/components/trips/TripStats';
import { CommentList } from '@/components/social/CommentList';
import { CommentForm } from '@/components/social/CommentForm';
import { ReviewCard } from '@/components/social/ReviewCard';
import { Card, CardHeader, CardContent } from '@/components/common/Card';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { formatTripDate, formatDateRange, isUpcoming, isOngoing } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const TripDetails = () => {
  const { id } = useParams();
  const { data: trip, isLoading } = useTrip(id);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 pb-12">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 flex flex-col items-center justify-center">
          <div className="animate-pulse rounded-full h-8 w-8 bg-slate-200 mb-4" />
          <p className="text-slate-500">Loading trip details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen pt-16 pb-12">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <MapPin className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-medium text-slate-900">Trip not found</h3>
          <p className="text-slate-500 mt-1">The trip you're looking for doesn't exist.</p>
          <Button variant="primary" onClick={() => { window.location.href = '/explore'; }}>
            Back to Explore
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const isTripUpcoming = isUpcoming(trip.departureDate);
  const isTripOngoing = isOngoing(trip.departureDate, trip.returnDate);

  return (
    <div className="min-h-screen pt-16 pb-12">
      <Navbar />

      <div className="relative">
        <div className="h-[500px] lg:h-[600px] relative overflow-hidden">
          <img src={trip.coverImageUrl} alt={trip.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
            <Badge variant="outline" className="absolute top-6 left-6 text-xs uppercase tracking-wider font-semibold">
              {trip.status}
            </Badge>
            <div className="flex flex-col lg:flex-row lg:items-end gap-4">
              <div>
                <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider mb-1 block">{trip.category.name}</span>
                <h1 className="text-4xl lg:text-5xl font-bold text-white text-shadow leading-tight">{trip.title}</h1>
              </div>
              <div className="flex flex-col items-end lg:items-start gap-2">
                <div className="flex items-center gap-1 text-primary-400 font-bold text-lg">
                  {formatCurrency(trip.budgetPerPerson)} <span className="text-sm text-slate-400 font-normal">/ person</span>
                </div>
                <p className="text-sm text-slate-300 max-w-md">
                  {formatDateRange(trip.departureDate, trip.returnDate)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <Card>
                <CardHeader className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Trip Overview</h2>
                    <p className="text-sm text-slate-500 mt-1">{trip.description}</p>
                  </div>
                  <div className="flex gap-3">
                    <LikeButton tripId={trip.id} isLiked={false} likeCount={trip.likeCount} />
                    <SaveButton tripId={trip.id} isSaved={false} />
                    <button className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors" aria-label="Share">
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-400 uppercase">Destination</span>
                      <p className="text-lg font-medium text-slate-900 mt-1">{trip.destination.city}, {trip.destination.country}</p>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-400 uppercase">Starts From</span>
                      <p className="text-lg font-medium text-slate-900 mt-1">{trip.startingLocation}</p>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-400 uppercase">Travel Style</span>
                      <span className="text-lg font-medium text-slate-900 mt-1 capitalize">{trip.travelStyle}</span>
                    </div>
                  </div>
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <Calendar className="h-5 w-5 text-primary-600" />
                      <div>
                        <span className="text-xs font-semibold text-slate-500 uppercase block">Departure</span>
                        <span className="text-sm font-medium text-slate-900">{formatTripDate(trip.departureDate)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <Calendar className="h-5 w-5 text-primary-600" />
                      <div>
                        <span className="text-xs font-semibold text-slate-500 uppercase block">Return</span>
                        <span className="text-sm font-medium text-slate-900">{formatTripDate(trip.returnDate)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <Users className="h-5 w-5 text-primary-600" />
                      <div>
                        <span className="text-xs font-semibold text-slate-500 uppercase block">Available Seats</span>
                        <span className="text-sm font-medium text-slate-900">{trip.availableSeats} / {trip.maxParticipants}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-slate-900">Trip Gallery</h2>
                </CardHeader>
                <CardContent className="pt-0 p-0">
                  <div className="grid grid-cols-3 gap-3">
                    {trip.images.map((img) => (
                      <img key={img.id} src={img.imageUrl} alt={img.caption || 'Trip photo'} className="h-48 w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300" />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">Day-wise Itinerary</h2>
                  <span className="text-sm text-slate-500">{trip.itinerary.length} days</span>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {trip.itinerary.map((day) => (
                      <ItineraryDay key={day.id} day={day} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar src={trip.organizer.profilePhotoUrl} alt={trip.organizer.displayName} size="lg" className="border-2 border-primary-100" />
                    <div>
                      <h3 className="font-bold text-slate-900">{trip.organizer.displayName}</h3>
                      <p className="text-xs text-slate-500">Trip Organizer</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-500 fill-current" />
                    <span className="font-semibold text-slate-900 text-sm">4.8</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-4 pt-4">
                    <div className="flex-1">
                      <p className="text-sm text-slate-600">{trip.organizer.displayName} is an experienced traveler who has organized {Math.floor(Math.random() * 10) + 5} trips on TripSphere.</p>
                    </div>
                    <Button variant="outline" size="sm" asChild onClick={() => {}}>
                      <Link to={`/profile/${trip.organizerId}`}>
                        View Profile <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {trip.reviewCount > 0 && (
                <Card>
                  <CardHeader className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">Traveler Reviews ({trip.reviewCount})</h2>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-6">
                      <ReviewCard
                        review={{
                          id: 'rev_1',
                          tripId: trip.id,
                          userId: 'u1',
                          user: {
                            id: 'u1',
                            email: 'emma@example.com',
                            firstName: 'Emma',
                            lastName: 'Watson',
                            displayName: 'Emma Watson',
                            role: 'USER',
                            profilePhotoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
                            isEmailVerified: true,
                            createdAt: '2024-01-10T00:00:00Z',
                          },
                          rating: 5,
                          title: 'Incredible experience!',
                          content: 'The Himalayan trek was life-changing. Sarah was an amazing organizer and everything was perfectly planned.',
                          createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
                          updatedAt: new Date(Date.now() - 86400000 * 15).toISOString(),
                        }}
                      />
                      <ReviewCard
                        review={{
                          id: 'rev_2',
                          tripId: trip.id,
                          userId: 'u2',
                          user: {
                            id: 'u2',
                            email: 'liam@example.com',
                            firstName: 'Liam',
                            lastName: 'Johnson',
                            displayName: 'Liam Johnson',
                            role: 'USER',
                            profilePhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
                            isEmailVerified: true,
                            createdAt: '2024-01-10T00:00:00Z',
                          },
                          rating: 4,
                          title: 'Well organized trip',
                          content: 'Great itinerary and good communication. Would recommend to fellow travelers.',
                          createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
                          updatedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
                        }}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-slate-500" />
                    <h2 className="text-xl font-bold text-slate-900">Comments ({trip.commentCount})</h2>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <CommentList comments={[]} />
                  <div className="pt-6 border-t border-slate-100">
                    <CommentForm tripId={trip.id} onSubmit={() => {}} />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-6">
                <Card>
                  <CardContent className="pt-6 pb-8 px-6">
                    <div className="space-y-4 mb-6">
                      <TripStats
                        stats={[
                          { icon: Users, label: 'Joined', value: trip.participants.length },
                          { icon: Heart, label: 'Likes', value: trip.likeCount },
                          { icon: Bookmark, label: 'Saved', value: trip.savedCount },
                          { icon: Star, label: 'Rating', value: trip.averageRating },
                        ]}
                      />
                    </div>
                    <div className="space-y-3">
                      <JoinButton
                        tripId={trip.id}
                        availableSeats={trip.availableSeats}
                        status={trip.status}
                        className="w-full"
                      />
                      {isTripUpcoming && (
                        <Button variant="outline" className="w-full" onClick={() => {}}>
                          <Calendar className="h-4 w-4 mr-2" />
                          Add to Calendar
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900">Travelers ({trip.participants.length})</h3>
                      <span className="text-xs text-slate-400">{trip.availableSeats} seats left</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ParticipantList participants={trip.participants} />
                  </CardContent>
                </Card>

                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-sm font-medium text-slate-700">
                    {isTripUpcoming ? 'Upcoming' : isTripOngoing ? 'Ongoing' : 'Completed'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};