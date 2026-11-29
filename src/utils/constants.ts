export const TRAVEL_CATEGORIES = [
  { value: 'ADVENTURE', label: 'Adventure', icon: 'Mountain' },
  { value: 'TREKKING', label: 'Trekking', icon: 'Hiking' },
  { value: 'ROAD_TRIP', label: 'Road Trips', icon: 'Car' },
  { value: 'BACKPACKING', label: 'Backpacking', icon: 'Backpack' },
  { value: 'BEACHES', label: 'Beaches', icon: 'Waves' },
  { value: 'INTERNATIONAL', label: 'International Travel', icon: 'Globe' },
  { value: 'WEEKEND_GETAWAY', label: 'Weekend Getaways', icon: 'Calendar' },
] as const;

export const TRAVEL_STYLES = [
  { value: 'BUDGET', label: 'Budget', description: 'Affordable travel' },
  { value: 'MID_RANGE', label: 'Mid Range', description: 'Comfortable & balanced' },
  { value: 'LUXURY', label: 'Luxury', description: 'Premium experience' },
  { value: 'BACKPACKER', label: 'Backpacker', description: 'Budget adventure' },
] as const;

export const TRIP_STATUSES = [
  { value: 'DRAFT', label: 'Draft', color: 'bg-gray-100 text-gray-700' },
  { value: 'PUBLISHED', label: 'Published', color: 'bg-emerald-100 text-emerald-700' },
  { value: 'FULL', label: 'Full', color: 'bg-amber-100 text-amber-700' },
  { value: 'ONGOING', label: 'Ongoing', color: 'bg-blue-100 text-blue-700' },
  { value: 'COMPLETED', label: 'Completed', color: 'bg-slate-100 text-slate-700' },
  { value: 'CANCELLED', label: 'Cancelled', color: 'bg-rose-100 text-rose-700' },
] as const;

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'budget', label: 'Budget Friendly' },
  { value: 'upcoming', label: 'Upcoming Soon' },
] as const;

export const NAV_LINKS = [
  { name: 'Explore', href: '/explore' },
  { name: 'Create Trip', href: '/create-trip' },
  { name: 'Dashboard', href: '/dashboard' },
];

export const DESTINATIONS = [
  'Nepal', 'Greece', 'USA', 'Indonesia', 'Switzerland', 'Japan',
  'Thailand', 'Italy', 'Peru', 'Iceland', 'Australia', 'South Africa',
] as const;