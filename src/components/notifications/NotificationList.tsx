import React from 'react';
import { Bell, Clock, UserPlus, CheckCircle2, MessageSquare, Star } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { formatRelativeDate } from '@/utils/formatDate';
import type { Notification } from '@/types/notification';
import { cn } from '@/utils/cn';

const typeIcons: Record<string, React.ElementType> = {
  JOIN_REQUEST: UserPlus,
  JOIN_ACCEPTED: CheckCircle2,
  JOIN_REJECTED: Clock,
  TRIP_UPDATE: Bell,
  FOLLOW: UserPlus,
  COMMENT: MessageSquare,
  REVIEW: Star,
};

const typeColors: Record<string, string> = {
  JOIN_REQUEST: 'text-primary-600 bg-primary-50',
  JOIN_ACCEPTED: 'text-emerald-600 bg-emerald-50',
  JOIN_REJECTED: 'text-rose-600 bg-rose-50',
  TRIP_UPDATE: 'text-amber-600 bg-amber-50',
  FOLLOW: 'text-indigo-600 bg-indigo-50',
  COMMENT: 'text-purple-600 bg-purple-50',
  REVIEW: 'text-amber-600 bg-amber-50',
};

interface NotificationListProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
}

export const NotificationList: React.FC<NotificationListProps> = ({ notifications, onMarkRead }) => {
  if (notifications.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
          <Bell className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-medium text-slate-900">No notifications</h3>
        <p className="text-slate-500 text-sm">You're all caught up!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => {
        const Icon = typeIcons[notification.type] || Bell;
        return (
          <div
            key={notification.id}
            onClick={() => onMarkRead(notification.id)}
            className={cn(
              'flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer hover:bg-slate-50',
              !notification.isRead ? 'border-primary-200 bg-primary-50/50' : 'border-transparent bg-white',
              'group'
            )}
          >
            <div className={cn('p-2 rounded-lg', typeColors[notification.type])}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-semibold text-slate-900">{notification.title}</h4>
                <span className="text-xs text-slate-400">{formatRelativeDate(notification.createdAt)}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{notification.content}</p>
              {!notification.isRead && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse" />
                  <span className="text-xs font-medium text-primary-600">Unread</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};