import type { AuthUser } from './auth';

export interface Notification {
  id: string;
  userId: string;
  type: 'JOIN_REQUEST' | 'JOIN_ACCEPTED' | 'JOIN_REJECTED' | 'TRIP_UPDATE' | 'FOLLOW' | 'COMMENT' | 'REVIEW';
  title: string;
  content: string;
  relatedEntityId?: string | null;
  relatedEntityType?: string | null;
  isRead: boolean;
  createdAt: string;
  readAt?: string | null;
  actor?: AuthUser | null;
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
}