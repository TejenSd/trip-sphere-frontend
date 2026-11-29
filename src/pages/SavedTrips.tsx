import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Bookmark, Users, Calendar } from 'lucide-react';
import { formatTripDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';

const savedTrips = [
  {
    id: 's1',
    title: 'Kyoto Cherry Blossom Journey',
    destination: 'Kyoto, Japan',
    date: '2025-04-10',
    budget: 1800,
    participants: 5,
    maxParticipants: 10,
    image: 'https://images.unsplash.com/photo-1493976040374-85c877970a82?w=600&h=400&fit=crop',
    rating: 4.9,
  },
  {
    id: 's2',
    title: 'Bali Backpacking Explorer',
    destination: 'Ubud, Indonesia',
    date: '2025-05-20',
    budget: 650,
    participants: 3,
    maxParticipants: 15,
    image: 'https://images.unsplash.com/photo-1537906514271-f9131a9869dc?w=600&h=400&fit=crop',
    rating: 4.7,
  },
  {
    id: 's3',
    title: 'Swiss Alps Weekend Escape',
    destination: 'Interlaken, Switzerland',
    date: '2025-02-15',
    budget: 800,
    participants: 2,
    maxParticipants: 10,
    image: 'https://images.unsplash.com/photo-1506938260620-ce922265d40e?w=600&h=400&fit=crop',
    rating: 4.5,
  },
];

export const SavedTrips = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Saved Trips</h1>
            <p className="text-slate-600">Trips you've saved to your wishlist</p>
          </div>
          <span className="text-sm font-medium text-slate-500 bg-slate-200 px-3 py-1 rounded-full">{savedTrips.length} saved</span>
        </div>

        {savedTrips.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6 text-slate-400">
              <Bookmark className="h-10 w-10" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">No saved trips yet</h3>
            <p className="text-slate-500 mb-6">Save trips you love to easily find them later.</p>
            <Button onClick={() => navigate('/explore')} variant="primary">
              Start Exploring
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedTrips.map((trip) => (
              <Card key={trip.id} hoverable className="overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img src={trip.image} alt={trip.title} className="img-cover group-hover:scale-105 transition-transform duration-300" />
                  <button
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-xl text-rose-500 hover:text-rose-600 transition-colors shadow-sm"
                    aria-label="Remove from saved"
                  >
                    <Bookmark className="h-5 w-5 fill-current" />
                  </button>
                </div>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div
                      className="flex-1 cursor-pointer group hover:text-primary-600 transition-colors"
                      onClick={() => navigate(`/trips/${trip.id}`)}
                    >
                      <h3 className="text-lg font-bold text-slate-900">{trip.title}</h3>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500">
                      <span className="h-4 w-4 fill-current text-amber-500">★</span>
                      <span className="text-sm font-bold">{trip.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{trip.destination}</p>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-slate-400" />
                      <span className="text-xs text-slate-600">{formatTripDate(trip.date)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3 w-3 text-slate-400" />
                      <span className="text-xs text-slate-600">{trip.participants}/{trip.maxParticipants}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-3 w-3 text-slate-400">$</span>
                      <span className="text-xs text-slate-600">{formatCurrency(trip.budget)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => navigate(`/trips/${trip.id}`)} className="flex-1">
                      View Details
                    </Button>
                    <Button variant="primary" size="sm" onClick={() => navigate(`/trips/${trip.id}`)}>
                      Join
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};