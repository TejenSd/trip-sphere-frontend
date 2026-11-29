import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { MapPin } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center py-20 text-center">
        <div className="w-24 h-24 rounded-full bg-rose-100 flex items-center justify-center mb-8 text-rose-600">
          <MapPin className="h-12 w-12" />
        </div>
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-slate-600 mb-6">Trip not found</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-10">
          The trip you're looking for doesn't exist or has been removed. Let's help you find your next adventure.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary" onClick={() => navigate('/explore')}>
            <MapPin className="h-4 w-4 mr-2" />
            Explore Trips
          </Button>
          <Button variant="outline" onClick={() => navigate('/')}>
            Back Home
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};