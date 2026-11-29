import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { NotificationList } from '@/components/notifications/NotificationList';
import type { Notification } from '@/types/notification';

const mockNotifications: Notification[] = [
  {
    id: 'n1',
    userId: 'u1',
    type: 'JOIN_REQUEST',
    title: 'Sarah Chen wants to join your trip',
    content: 'Sarah has requested to join your "Himalayan Trek Adventure" trip.',
    relatedEntityId: 'trip_001',
    relatedEntityType: 'trip',
    isRead: false,
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(),
    actor: {
      id: 'u2',
      email: 'sarah@example.com',
      firstName: 'Sarah',
      lastName: 'Chen',
      displayName: 'Sarah Chen',
      role: 'USER',
      profilePhotoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      isEmailVerified: true,
      createdAt: '2024-01-15T00:00:00Z',
    },
  },
  {
    id: 'n2',
    userId: 'u1',
    type: 'JOIN_ACCEPTED',
    title: 'Your join request was accepted',
    content: 'Marcus accepted your request to join "Santorini Sunset Getaway".',
    relatedEntityId: 'trip_002',
    relatedEntityType: 'trip',
    isRead: false,
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    actor: {
      id: 'u3',
      email: 'marcus@example.com',
      firstName: 'Marcus',
      lastName: 'Villa',
      displayName: 'Marcus Villa',
      role: 'ORGANIZER',
      profilePhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      isEmailVerified: true,
      createdAt: '2024-01-10T00:00:00Z',
    },
  },
  {
    id: 'n3',
    userId: 'u1',
    type: 'FOLLOW',
    title: 'Emma Watson started following you',
    content: 'Emma is now following your travel profile.',
    relatedEntityId: 'u4',
    relatedEntityType: 'user',
    isRead: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    actor: {
      id: 'u4',
      email: 'emma@example.com',
      firstName: 'Emma',
      lastName: 'Watson',
      displayName: 'Emma Watson',
      role: 'USER',
      profilePhotoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
      isEmailVerified: true,
      createdAt: '2024-01-12T00:00:00Z',
    },
  },
  {
    id: 'n4',
    userId: 'u1',
    type: 'COMMENT',
    title: 'New comment on your trip',
    content: 'Liam commented on your "Pacific Coast Highway Road Trip".',
    relatedEntityId: 'trip_003',
    relatedEntityType: 'trip',
    isRead: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    actor: {
      id: 'u5',
      email: 'liam@example.com',
      firstName: 'Liam',
      lastName: 'Johnson',
      displayName: 'Liam Johnson',
      role: 'USER',
      profilePhotoUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&h=200&fit=crop',
      isEmailVerified: true,
      createdAt: '2024-01-08T00:00:00Z',
    },
  },
];

export const Notifications = () => {
  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;

  const handleMarkRead = () => {
    // Would call API to mark as read
  };

  return (
    <div className="min-h-screen pt-16 pb-12 bg-slate-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Notifications</h1>
            <p className="text-slate-600">Stay updated on your trip activity</p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={handleMarkRead}>
              <span className="h-4 w-4 mr-1">✓</span>
              Mark all as read
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Activity</h3>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${unreadCount > 0 ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'}`}>
                {unreadCount} unread
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <NotificationList notifications={mockNotifications} onMarkRead={handleMarkRead} />
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};