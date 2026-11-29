import { Link } from 'react-router-dom';
import { Waves, Mountain, Backpack, MapPin, Users, Calendar, Star, Route, Shield, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ImageCarousel } from '@/components/common/ImageCarousel';
import { Button } from '@/components/common/Button';
import { TRAVEL_CATEGORIES } from '@/utils/constants';
import { Card } from '@/components/common/Card';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ElementType;
  color: string;
}

interface Testimonial {
  name: string;
  role: string;
  rating: number;
  content: string;
  image: string;
  trip: string;
}

const Globe = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 019-9m0 0a9 9 0 00-9-9m0 0H3m18 18a9 9 0 01-9-9m9 9a9 9 0 009-9m0 0v-9m-18 18v-9" />
  </svg>
);

const features: Feature[] = [
  {
    icon: MapPin,
    title: 'Expert Guides',
    description: 'Certified local guides with years of experience leading treks and expeditions.',
    color: 'text-primary-600 bg-primary-50',
  },
  {
    icon: Users,
    title: 'Small Groups',
    description: 'Intimate group sizes of 4-12 travelers for personalized attention and safety.',
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Comprehensive safety protocols, emergency response, and travel insurance included.',
    color: 'text-indigo-600 bg-indigo-50',
  },
  {
    icon: Sparkles,
    title: 'Curated Experiences',
    description: 'Hand-picked itineraries that showcase the best of each destination.',
    color: 'text-amber-600 bg-amber-50',
  },
];

const stats: Stat[] = [
  { value: '10k+', label: 'Trips Listed', icon: Route, color: 'text-primary-600 bg-primary-50' },
  { value: '50k+', label: 'Travelers', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
  { value: '100+', label: 'Countries', icon: Globe, color: 'text-indigo-600 bg-indigo-50' },
  { value: '4.9★', label: 'Avg. Rating', icon: Star, color: 'text-amber-600 bg-amber-50' },
];

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Adventure Traveler',
    rating: 5,
    content: 'The Himalayan trek was life-changing. Every detail was perfectly planned, and our guide was exceptional.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    trip: 'Himalayan Trek Adventure',
  },
  {
    name: 'Marcus Villa',
    role: 'Solo Explorer',
    rating: 5,
    content: 'Joined a group trek to the Swiss Alps and made lifelong friends. Best decision I made this year!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    trip: 'Swiss Alps Weekend Escape',
  },
  {
    name: 'Emma Watson',
    role: 'Nature Lover',
    rating: 4,
    content: 'Breathtaking scenery and well-organized logistics. The coastal trail exceeded my expectations.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    trip: 'Pacific Coast Road Trip',
  },
];

const carouselImages = [
  {
    src: 'https://images.unsplash.com/photo-1506905925364-51e6d1e71132?w=1920&q=80',
    alt: 'Himalayan Trek',
    title: 'Himalayan Adventures',
    subtitle: 'Trek Through the Roof of the World',
    link: '/explore',
  },
  {
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80',
    alt: 'Mountain Sunrise',
    title: 'Mountain Sunrise',
    subtitle: 'Wake Up to Breathtaking Peaks',
    link: '/explore',
  },
  {
    src: 'https://images.unsplash.com/photo-1469473471069-a900572491cb?w=1920&q=80',
    alt: 'Mountain Village',
    title: 'Remote Villages',
    subtitle: 'Experience Local Himalayan Culture',
    link: '/explore',
  },
  {
    src: 'https://images.unsplash.com/photo-1469854821672-60e47be7473a?w=1920&q=80',
    alt: 'Coastal Trail',
    title: 'Coastal Adventures',
    subtitle: 'Hike Along Rugged Shorelines',
    link: '/explore',
  },
];

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* Hero Carousel */}
      <ImageCarousel images={carouselImages} height="h-[600px] lg:h-[700px]" />

      {/* Stats Section */}
      <section className="relative px-4 pt-16 pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469854821672-60e47be7473a?w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08 }} />
        </div>
        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center animate-fade-in-up" style={{ animationDelay: `${stats.indexOf(stat) * 0.1}s` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-4 flex-shrink-0" style={{ backgroundColor: stat.color === 'text-primary-600 bg-primary-50' ? 'rgba(14, 165, 233, 0.1)' : stat.color === 'text-emerald-600 bg-emerald-50' ? 'rgba(16, 185, 129, 0.1)' : stat.color === 'text-indigo-600 bg-indigo-50' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(245, 158, 11, 0.1)' }}>
                  <stat.icon className="w-5 h-5" style={{ color: stat.color === 'text-primary-600 bg-primary-50' ? '#0284c7' : stat.color === 'text-emerald-600 bg-emerald-50' ? '#059669' : stat.color === 'text-indigo-600 bg-indigo-50' ? '#4338ca' : '#d97706' }} />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="section-header">
            <h2 className="section-title">Why Choose TripSphere?</h2>
            <p className="section-subtitle">
              We're more than just a booking platform. We're a community of passionate travelers
              dedicated to creating unforgettable adventures together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} hoverable className="p-8 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 flex-shrink-0 ${feature.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="px-4 py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-12">
            <div>
              <h2 className="section-title">Explore by Category</h2>
              <p className="text-slate-600">Discover trips that match your travel style</p>
            </div>
            <Link to="/explore" className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
              View All Categories
              <ChevronRightIcon />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {TRAVEL_CATEGORIES.map((cat) => (
              <Link
                key={cat.value}
                to="/explore"
                className="group relative aspect-square rounded-3xl overflow-hidden bg-white border border-slate-100 hover:border-primary-300 hover:shadow-soft transition-all cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-semibold text-sm">{cat.label}</span>
                </div>
                <div className="absolute inset-0" style={{ backgroundImage: `url("https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=600&q=80")`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.6 }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-primary-600 shadow-lg transform group-hover:scale-110 transition-transform border border-white/50">
                    {cat.icon === 'Mountain' && <Mountain className="h-6 w-6" />}
                    {cat.icon === 'Waves' && <Waves className="h-6 w-6" />}
                    {cat.icon === 'Car' && <span className="text-2xl">🚗</span>}
                    {cat.icon === 'Backpack' && <Backpack className="h-6 w-6" />}
                    {cat.icon === 'Globe' && <Globe />}
                    {cat.icon === 'Calendar' && <Calendar className="h-6 w-6" />}
                    {cat.icon === 'Hiking' && <Mountain className="h-6 w-6" />}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-20 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header">
            <h2 className="section-title">Traveler Stories</h2>
            <p className="section-subtitle">
              Hear from our community about their incredible journeys with TripSphere.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.name} hoverable className="p-8 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center gap-4 mb-6">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary-100" />
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-4 w-4 ${star <= testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-sm mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <span>Trip: {testimonial.trip}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 lg:p-16 text-white shadow-xl shadow-primary-300/30">
            <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready for Your Next Adventure?</h2>
              <p className="text-primary-100 mb-10 max-w-lg mx-auto leading-relaxed">
                Join thousands of travelers discovering amazing trips together. Create your first trip
                or join an existing one today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gradient" size="lg" asChild className="px-8 py-4">
                  <Link to="/create-trip">
                    <Route className="h-5 w-5 mr-2" />
                    Create a Trip
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="px-8 py-4 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm" asChild>
                  <Link to="/explore">
                    <MapPin className="h-5 w-5 mr-2" />
                    Browse Trips
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const ChevronRightIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
  </svg>
);