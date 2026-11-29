import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Star, ChevronRight } from 'lucide-react';
import { Avatar } from '@/components/common/Avatar';
import { Badge } from '@/components/common/Badge';
import { formatTripDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';
import type { TripListItem } from '@/types/trip';

const categoryIcons: Record<string, React.ElementType> = {
  ADVENTURE: MountainIcon,
  TREKKING: MountainIcon,
  ROAD_TRIP: CarIcon,
  BACKPACKING: BackpackIcon,
  BEACHES: WavesIcon,
  INTERNATIONAL: GlobeIcon,
  WEEKEND_GETAWAY: CalendarIcon,
};

interface TripCardProps {
  trip: TripListItem;
}

export const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  const CategoryIcon = categoryIcons[trip.category.name.toUpperCase()] || MapPinIcon;

  return (
    <Card hoverable className="group overflow-hidden">
      <div className="relative h-64 overflow-hidden">
        <img
          src={trip.coverImageUrl}
          alt={trip.title}
          className="img-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <div className="flex items-center gap-2 mb-2">
            <CategoryIcon className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">{trip.category.name}</span>
          </div>
          <Link to={`/trips/${trip.id}`} className="mt-auto block">
            <h3 className="text-xl font-bold text-white text-shadow mb-1">{trip.title}</h3>
            <p className="text-sm text-slate-200 line-clamp-1">{trip.destination.city}, {trip.destination.country}</p>
          </Link>
        </div>
        <Badge variant="outline" className="absolute top-4 left-4 text-xs uppercase tracking-wider font-semibold">
          {trip.status}
        </Badge>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <Link to={`/trips/${trip.id}`} className="flex-1">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-snug">
              {trip.title}
            </h3>
          </Link>
          <div className="flex items-center gap-1 ml-2">
            <Star className="h-4 w-4 fill-current text-amber-500" />
            <span className="text-warning font-bold text-sm"> {trip.averageRating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs">
            <Calendar className="h-3 w-3" />
            <span className="font-medium text-slate-600">
              {formatTripDate(trip.departureDate)} - {formatTripDate(trip.returnDate)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <Users className="h-3 w-3" />
            <span className="font-medium text-slate-600">{trip.availableSeats}/{trip.maxParticipants}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-bold text-slate-900">
            {formatCurrency(trip.budgetPerPerson)} / person
          </div>
          <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded">
            {trip.travelStyle}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div className="flex items-center gap-1.5 text-sm">
            <Avatar src={trip.organizer.profilePhotoUrl} alt="Organizer" size="xs" className="border border-slate-200" />
            <span className="font-medium text-slate-700">{trip.organizer.displayName}</span>
          </div>
          <Link to={`/trips/${trip.id}`} className="px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 transition-colors shadow-sm shadow-primary-200 flex items-center gap-1">
            View Trip <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </Card>
  );
};

import { Card } from '@/components/common/Card';
function MountainIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 19a2 2 0 012-2h7a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6zM13 3a2 2 0 012 2v3m0 0a2 2 0 012 2v3m0 0a2 2 0 01-2 2h-2m-2-2a2 2 0 00-2-2V7m-2-3a2 2 0 00-2-2H7a2 2 0 00-2 2v3m0 0a2 2 0 002 2h2m-2-4a2 2 0 012-2h2a2 2 0 012 2v3m0 0a2 2 0 01-2 2h-2m-2 2a2 2 0 00-2-2v-3m0 0a2 2 0 002-2h2a2 2 0 012 2z" /></svg>;
}
function CarIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
}
function BackpackIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-8h.01M17 12h.01M17 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
}
function WavesIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l1.585-3.17a3 3 0 014.744-.62l3.17 1.585a4 4 0 006.608-3.306l-1.585-3.17a2 2 0 011.162-2.824l3.17-1.585A4 4 0 0018.37 4.27l-3.17 1.585a3 3 0 01-4.744.62l-1.585 3.17a2 2 0 01-2.824 1.162l-3.17-1.585a2 2 0 01-1.162-2.824l1.585-3.17A3 3 0 004.27 12.27l-1.585 3.17A2 2 0 012.824 16.12l-3.17 1.585c-.274.137-.522.32-.744.538" /></svg>;
}
function GlobeIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 019-9m0 0a9 9 0 00-9-9m0 0H3m18 18a9 9 0 01-9-9m9 9a9 9 0 009-9m0 0v-9m-18 18v-9" /></svg>;
}
function CalendarIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
}
function MapPinIcon() {
  return <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2zm0 0v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3m0 0l3-3m-3 3l3 3" /></svg>;
}