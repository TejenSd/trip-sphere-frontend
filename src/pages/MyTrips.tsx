import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { formatTripDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';

const myTrips = [
  {
    id: 't1',
    title: 'Himalayan Trek Adventure',
    destination: 'Pokhara, Nepal',
    date: '2025-01-15',
    budget: 1200,
    participants: 8,
    maxParticipants: 12,
    status: 'PUBLISHED' as const,
    image: 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=600&h=400&fit=crop',
  },
  {
    id: 't2',
    title: 'Santorini Getaway',
    destination: 'Fira, Greece',
    date: '2025-03-10',
    budget: 2500,
    participants: 6,
    maxParticipants: 8,
    status: 'DRAFT' as const,
    image: 'https://images.unsplash.com/photo-1570077188671-e3ca6bb2f152?w=600&h=400&fit=crop',
  },
  {
    id: 't3',
    title: 'Pacific Coast Road Trip',
    destination: 'California, USA',
    date: '2025-06-20',
    budget: 900,
    participants: 0,
    maxParticipants: 6,
    status: 'PUBLISHED' as const,
    image: 'https://images.unsplash.com/photo-1469854821672-60e47be7473a?w=600&h=400&fit=crop',
  },
];

const statusConfig: Record<string, { label: string; variant: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline' }> = {
  DRAFT: { label: 'Draft', variant: 'outline' },
  PUBLISHED: { label: 'Published', variant: 'success' },
  FULL: { label: 'Full', variant: 'warning' },
  ONGOING: { label: 'Ongoing', variant: 'info' },
  COMPLETED: { label: 'Completed', variant: 'default' },
  CANCELLED: { label: 'Cancelled', variant: 'danger' },
};

export const MyTrips = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">My Trips</h1>
            <p className="text-slate-600">Trips you've created and manage</p>
          </div>
          <Button onClick={() => navigate('/create-trip')} variant="primary">
            Create Trip
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myTrips.map((trip) => (
            <Card key={trip.id} hoverable className="overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src={trip.image} alt={trip.title} className="img-cover group-hover:scale-105 transition-transform duration-300" />
                <Badge
                  variant={statusConfig[trip.status].variant}
                  className="absolute top-4 left-4 text-xs uppercase tracking-wider font-semibold"
                >
                  {statusConfig[trip.status].label}
                </Badge>
              </div>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <div
                    className="flex-1 cursor-pointer group hover:text-primary-600 transition-colors"
                    onClick={() => navigate(`/trips/${trip.id}`)}
                  >
                    <h3 className="text-lg font-bold text-slate-900">{trip.title}</h3>
                  </div>
                  <div className="flex gap-2 ml-2">
                    <Button variant="outline" size="sm" onClick={() => navigate(`/edit-trip/${trip.id}`)}>
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => {}}>
                      Delete
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{trip.destination}</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">{formatTripDate(trip.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">{trip.participants}/{trip.maxParticipants}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-sm font-bold text-slate-900">{formatCurrency(trip.budget)} / person</span>
                  <Button variant="primary" size="sm" onClick={() => navigate(`/trips/${trip.id}`)}>
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {myTrips.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6 text-slate-400">
              <span className="text-4xl">✈️</span>
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">No trips yet</h3>
            <p className="text-slate-500 mb-6">Create your first trip to start sharing with the community.</p>
            <Button onClick={() => navigate('/create-trip')} variant="primary">
              Create Your First Trip
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};