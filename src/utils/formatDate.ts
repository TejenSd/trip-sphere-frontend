import { format, formatDistanceToNow, parseISO } from 'date-fns';

export const formatTripDate = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM d, yyyy');
};

export const formatTripDateTime = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM d, yyyy • h:mm a');
};

export const formatRelativeDate = (dateString: string): string => {
  return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
};

export const formatDateRange = (start: string, end: string): string => {
  const startDate = parseISO(start);
  const endDate = parseISO(end);

  if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
    return `${format(startDate, 'MMM d')} - ${format(endDate, 'd, yyyy')}`;
  }

  return `${format(startDate, 'MMM d, yyyy')} - ${format(endDate, 'MMM d, yyyy')}`;
};

export const isUpcoming = (dateString: string): boolean => {
  return parseISO(dateString) > new Date();
};

export const isOngoing = (start: string, end: string): boolean => {
  const now = new Date();
  return parseISO(start) <= now && parseISO(end) >= now;
};

export const isCompleted = (dateString: string): boolean => {
  return parseISO(dateString) < new Date();
};