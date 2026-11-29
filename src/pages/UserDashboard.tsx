import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardContent } from '@/components/common/Card';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Calendar, Users, MapPin } from 'lucide-react';
import { formatTripDate } from '@/utils/formatDate';

export const UserDashboard = () => {
  const navigate = useNavigate();

  const quickStats = [
    { icon: '✈️', label: 'Trips Created', value: '3', color: 'text-primary-600 bg-primary-50' },
    { icon: '👥', label: 'Trips Joined', value: '7', color: 'text-emerald-600 bg-emerald-50' },
    { icon: '🔖', label: 'Saved Trips', value: '12', color: 'text-amber-600 bg-amber-50' },
    { icon: '★', label: 'Avg. Rating', value: '4.8', color: 'text-amber-500 bg-amber-100' },
  ];

  const upcomingTrips = [
    {
      id: 't1',
      title: 'Himalayan Trek Adventure',
      destination: 'Pokhara, Nepal',
      date: new Date(Date.now() + 86400000 * 30).toISOString(),
      image: 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=600&h=400&fit=crop',
      status: 'PUBLISHED',
      seats: 4,
    },
    {
      id: 't2',
      title: 'Santorini Sunset Getaway',
      destination: 'Fira, Greece',
      date: new Date(Date.now() + 86400000 * 15).toISOString(),
      image: 'https://images.unsplash.com/photo-1570077188671-e3ca6bb2f152?w=600&h=400&fit=crop',
      status: 'FULL',
      seats: 0,
    },
  ];

  const recentActivity = [
    { action: 'Joined', target: 'Swiss Alps Weekend Escape', time: '2 hours ago', icon: '👥' },
    { action: 'Created', target: 'Pacific Coast Road Trip', time: '1 day ago', icon: '✈️' },
    { action: 'Saved', target: 'Bali Backpacking Explorer', time: '3 days ago', icon: '🔖' },
    { action: 'Rated', target: 'Kyoto Cherry Blossom Journey', time: '1 week ago', icon: '★' },
  ];

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <Avatar src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop" alt="User" className="ring-4 ring-primary-100" />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex</h1>
              <p className="text-slate-500">Here's what's happening with your trips</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickStats.map((stat) => (
              <Card key={stat.label} hoverable className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Your Upcoming Trips</h2>
              <button onClick={() => navigate('/my-trips')} className="text-sm font-medium text-primary-600 hover:text-primary-700">
                View all →
              </button>
            </div>

            <div className="space-y-4">
              {upcomingTrips.map((trip) => (
                <Card key={trip.id} hoverable className="p-5">
                  <div className="flex gap-4">
                    <img src={trip.image} alt={trip.title} className="w-24 h-24 object-cover rounded-xl" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-900">{trip.title}</h3>
                        <Badge variant={trip.status === 'FULL' ? 'danger' : 'success'} className="text-[10px]">
                          {trip.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">{trip.destination}</p>
                      <div className="mt-3 flex items-center gap-3 text-sm text-slate-500">
                        <Calendar className="h-4 w-4" />
                        <span>{formatTripDate(trip.date)}</span>
                        <div className="w-px h-3 bg-slate-300 mx-2" />
                        <Users className="h-4 w-4" />
                        <span>{trip.seats} seats left</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Quick Actions</h3>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <Button variant="primary" onClick={() => navigate('/create-trip')} className="w-full">
                  <span className="mr-2">✈️</span> Create New Trip
                </Button>
                <Button variant="outline" onClick={() => navigate('/explore')} className="w-full">
                  <MapPin className="h-4 w-4 mr-2" /> Browse Trips
                </Button>
                <Button variant="outline" onClick={() => navigate('/saved-trips')} className="w-full">
                  <span className="mr-2">🔖</span> Saved Trips
                </Button>
                <Button variant="outline" onClick={() => navigate('/notifications')} className="w-full">
                  <span className="mr-2">🔔</span> Notifications
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Recent Activity</h3>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {recentActivity.map((activity, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                        <span className="text-lg">{activity.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-700">
                          <span className="font-medium">{activity.action}</span> <span className="text-slate-500">{activity.target}</span>
                        </p>
                        <p className="text-xs text-slate-400">{activity.time}</p>
                      </div>
                    </div>
                  ))}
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