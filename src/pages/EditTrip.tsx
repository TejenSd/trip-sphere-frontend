import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/common/Button';
import { Card, CardHeader, CardContent } from '@/components/common/Card';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { formatTripDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';
import { useTrip } from '@/hooks/useTrips';
import { toast } from 'react-hot-toast';

export const EditTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: trip, isLoading } = useTrip(id);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 pb-12 flex flex-col items-center justify-center">
        <Navbar />
        <div className="animate-pulse rounded-full h-8 w-8 bg-slate-200 mb-4" />
        <p className="text-slate-500">Loading trip...</p>
        <Footer />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen pt-16 pb-12">
        <Navbar />
        <div className="max-w-md w-full px-4 text-center py-20">
          <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-6 text-rose-600">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">Trip not found</h3>
          <p className="text-slate-500 mb-6">You don't have permission to edit this trip.</p>
          <button onClick={() => navigate('/explore')} className="px-6 py-2 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
            Back to Explore
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const handlePublish = () => {
    toast.success('Trip published successfully!');
    navigate(`/trips/${trip.id}`);
  };

  const handleCancel = () => {
    toast.success('Trip cancelled');
    navigate(`/trips/${trip.id}`);
  };

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Edit Trip</h1>
            <p className="text-slate-600">Manage your trip details and participants</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate(`/trips/${trip.id}`)}>
              View Trip
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar src={trip.coverImageUrl} alt={trip.title} size="sm" className="h-12 w-12" />
                  <div>
                    <h3 className="font-bold text-slate-900">{trip.title}</h3>
                    <Badge variant={trip.status === 'PUBLISHED' ? 'success' : 'outline'} className="text-xs">
                      {trip.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Description</label>
                  <p className="text-slate-600 leading-relaxed">{trip.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Dates</label>
                    <p className="text-sm text-slate-700">{formatTripDate(trip.departureDate)} → {formatTripDate(trip.returnDate)}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Budget</label>
                    <p className="text-sm text-slate-700">{formatCurrency(trip.budgetPerPerson)} / person</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Seats</label>
                    <p className="text-sm text-slate-700">{trip.availableSeats} / {trip.maxParticipants}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
                    <p className="text-sm text-slate-700">{trip.category.name}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <Button variant="outline" size="sm" onClick={() => navigate(`/trips/${trip.id}/edit`)}>
                    Edit Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Itinerary</h3>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {trip.itinerary.map((day) => (
                    <div key={day.id} className="border border-slate-100 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">Day {day.dayNumber}</span>
                        <span className="text-xs text-slate-400">{day.estimatedCost ? `$${day.estimatedCost}` : '-'}</span>
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-1">{day.title}</h4>
                      <p className="text-sm text-slate-600 mb-2">{day.description}</p>
                      {day.activities.length > 0 && (
                        <div className="flex gap-2">
                          {day.activities.map((a) => (
                            <span key={a} className="text-xs text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded">{a}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Trip Actions</h3>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                {trip.status === 'DRAFT' && (
                  <Button variant="primary" onClick={handlePublish} className="w-full">
                    Publish Trip
                  </Button>
                )}
                {trip.status === 'PUBLISHED' && (
                  <>
                    <Button variant="outline" onClick={handleCancel} className="w-full">
                      Cancel Trip
                    </Button>
                  </>
                )}
                <Button variant="outline" size="sm" className="w-full">
                  Manage Join Requests
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  Edit Itinerary
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  Upload Photos
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Participants</h3>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-slate-900">{trip.participants.length} joined</span>
                  <span className="text-sm text-slate-500">{trip.availableSeats} open</span>
                </div>
                <div className="space-y-3">
                  {trip.participants.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <Avatar src={p.user.profilePhotoUrl} alt={p.user.displayName} size="xs" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{p.user.displayName}</p>
                        <Badge variant="success" className="text-[10px] px-2 py-0.5">Confirmed</Badge>
                      </div>
                    </div>
                  ))}
                  {trip.participants.length === 0 && (
                    <p className="text-xs text-slate-400 text-center py-4">No participants yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};