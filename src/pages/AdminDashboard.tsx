import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Users, Shield, Clock, Star } from 'lucide-react';

const adminStats = [
  { icon: <Users className="h-5 w-5" />, label: 'Total Users', value: '12,450', change: '+12%', color: 'text-primary-600 bg-primary-50' },
  { icon: <Star className="h-5 w-5" />, label: 'Active Trips', value: '1,830', change: '+8%', color: 'text-emerald-600 bg-emerald-50' },
  { icon: <Shield className="h-5 w-5" />, label: 'Pending Reports', value: '24', change: '-3%', color: 'text-amber-600 bg-amber-50' },
  { icon: <Star className="h-5 w-5" />, label: 'Avg. Rating', value: '4.7', change: '+0.2', color: 'text-amber-500 bg-amber-100' },
];

const recentUsers = [
  { name: 'Sarah Chen', email: 'sarah@example.com', role: 'Organizer', joined: '2 days ago', status: 'Active' },
  { name: 'Marcus Villa', email: 'marcus@example.com', role: 'User', joined: '1 week ago', status: 'Active' },
  { name: 'Emma Watson', email: 'emma@example.com', role: 'User', joined: '1 week ago', status: 'Active' },
  { name: 'Liam Johnson', email: 'liam@example.com', role: 'User', joined: '2 weeks ago', status: 'Suspended' },
];

const recentTrips = [
  { title: 'Himalayan Trek', organizer: 'Sarah Chen', status: 'Published', date: '2 days ago' },
  { title: 'Santorini Getaway', organizer: 'Marcus Villa', status: 'Pending Review', date: '1 day ago' },
  { title: 'Kyoto Cherry Blossom', organizer: 'Emma Watson', status: 'Published', date: '5 hours ago' },
];

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const navigateTo = (path: string) => navigate(path);

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
          <p className="text-slate-600">Manage users, trips, and platform content</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {adminStats.map((stat) => (
            <Card key={stat.label} hoverable className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-emerald-600 font-medium mt-1">{stat.change} vs last month</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Recent Users</h2>
              <Button variant="outline" size="sm">View All Users</Button>
            </div>
            <Card>
              <CardContent className="pt-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">User</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Email</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Role</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Joined</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentUsers.map((user) => (
                        <tr key={user.email} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs">
                                {user.name.charAt(0)}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-slate-900">{user.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">{user.email}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">
                            <BadgeInline variant={user.role === 'Organizer' ? 'primary' : 'outline'}>{user.role}</BadgeInline>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">{user.joined}</td>
                          <td className="px-4 py-3 text-sm">
                            <BadgeInline variant={user.status === 'Active' ? 'success' : 'danger'}>{user.status}</BadgeInline>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-400">
                            <Button variant="ghost" size="sm" className="p-1.5">
                              <Clock className="h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Quick Actions</h3>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <Button variant="primary" className="w-full" onClick={() => navigateTo('/admin/users')}>
                  <Users className="h-4 w-4 mr-2" />
                  Manage Users
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigateTo('/admin/trips')}>
                  Review Trips
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigateTo('/admin/reports')}>
                  <Clock className="h-4 w-4 mr-2" />
                  Pending Reports
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigateTo('/admin/categories')}>
                  <Star className="h-4 w-4 mr-2" />
                  Categories
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold text-slate-900">Platform Activity</h3>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {recentTrips.map((trip) => (
                    <div key={trip.title} className="flex gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 text-xs shrink-0">
                        <span className="text-sm">✈️</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{trip.title}</p>
                        <p className="text-xs text-slate-500">by {trip.organizer}</p>
                      </div>
                      <span className="text-xs font-medium text-slate-500">{trip.date}</span>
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

function BadgeInline({ variant = 'default', children }: { variant?: string; children: React.ReactNode }) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    primary: 'bg-primary-100 text-primary-700',
    success: 'bg-emerald-100 text-emerald-700',
    danger: 'bg-rose-100 text-rose-700',
    outline: 'border border-slate-300 bg-white text-slate-600',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant as keyof typeof variants]}`}>
      {children}
    </span>
  );
}